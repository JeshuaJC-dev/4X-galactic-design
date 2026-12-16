/* ---------- UI helpers ---------- */
const ICON={mkt:'<path d="M2.5 6h11l-1.2 7.5H3.7z"/><path d="M5.5 6V4.5a2.5 2.5 0 0 1 5 0V6"/>',fis:'<ellipse cx="8" cy="8" rx="6.5" ry="2.5"/><ellipse cx="8" cy="8" rx="6.5" ry="2.5" transform="rotate(60 8 8)"/><circle cx="8" cy="8" r="1.6"/>',ing:'<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6L5 5M11 11l1.4 1.4M12.4 3.6L11 5M5 11l-1.4 1.4"/>',bio:'<path d="M3 13C3 7 7 3 13 3c0 6-4 10-10 10z"/><path d="M3 13l6-6"/>',cry:'<path d="M8 1.6l4 4.4-4 8.4L4 6z"/><path d="M4 6h8"/>',play:'<path d="M5 3.2v9.6L12.6 8z"/>',pause:'<path d="M5.5 3.5v9M10.5 3.5v9"/>',tune:'<path d="M2.5 5h11M2.5 11h11"/><circle cx="6" cy="5" r="1.8" fill="#0c1222"/><circle cx="10.5" cy="11" r="1.8" fill="#0c1222"/>',volOn:'<path d="M2.5 6.2H5l3.3-3v9.6L5 9.8H2.5z"/><path d="M11 5.4a3.8 3.8 0 0 1 0 5.2M12.8 3.6a6.4 6.4 0 0 1 0 8.8"/>',volOff:'<path d="M2.5 6.2H5l3.3-3v9.6L5 9.8H2.5z"/><path d="M11 6l3.2 4M14.2 6L11 10"/>',mus:'<path d="M6 12.2V4.5l7-1.5v7.7"/><circle cx="4.5" cy="12.2" r="1.7"/><circle cx="11.5" cy="10.7" r="1.7"/>',doc:'<path d="M3 4.5h10M3 8h10M3 11.5h6M11 10l1.5 1.5L15 9"/>',cr:'<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.4"/>',sci:'<ellipse cx="8" cy="8" rx="7" ry="2.6"/><ellipse cx="8" cy="8" rx="7" ry="2.6" transform="rotate(60 8 8)"/><ellipse cx="8" cy="8" rx="7" ry="2.6" transform="rotate(-60 8 8)"/>',pop:'<circle cx="8" cy="5" r="2.6"/><path d="M3 14c0-3 2.2-5 5-5s5 2 5 5"/>',ore:'<path d="M8 1.5l5.5 3.2v6.6L8 14.5l-5.5-3.2V4.7z"/>',fuel:'<path d="M8 1.8C5.5 5.5 4 7.7 4 10a4 4 0 0 0 8 0c0-2.3-1.5-4.5-4-8.2z"/>',pl:'<circle cx="8" cy="8" r="4.3"/><ellipse cx="8" cy="8" rx="7.3" ry="2.3" transform="rotate(-20 8 8)"/>',ship:'<path d="M14 8L3 13l2.5-5L3 3z"/>',warn:'<path d="M8 2l6.5 11.5h-13zM8 6.5v3.2M8 11.6v.3"/>',flag:'<path d="M4 14V2M4 3h8l-2 3 2 3H4"/>',star:'<path d="M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/>',gate:'<circle cx="8" cy="8" r="5.8"/><circle cx="8" cy="8" r="2.6"/>',turn:'<path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.8h-2.8"/>',find:'<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>'};
const RESART={cr:'recurso-creditos',sci:'recurso-ciencia',pop:'recurso-poblacion',ore:'recurso-mineral',fuel:'recurso-combustible'};
const SHIPART={exp:'nave-explorador',col:'nave-colonizador',car:'nave-carguero',tro:'nave-transporte',fra:'nave-fragata',cru:'nave-crucero',des:'nave-destructor',aco:'nave-acorazado',vil:'nave-viltrumita',cyb:'nave-ciberpunk',tit:'nave-titan',sai:'nave-saiyajin',kyb:'nave-kyber',halo:'nave-centinela'};
const RACEART=['especie-humanos','especie-kessari','especie-vey','especie-solanos','especie-lumini','especie-tharn','especie-jesuitas','especie-ondari','especie-grakk','especie-syllar','especie-varuun','especie-myrr'];
const EVART={ruinas:'evento-ruinas',pecio:'evento-pecio',veta:'evento-veta-colosal',deuterio:'evento-oceano-deuterio',biosfera:'evento-biosfera',baliza:'evento-baliza',cristales:'evento-cristales',criatura:'evento-criatura',colonia:'evento-colonia',jardin:'evento-jardin',socorro:'evento-socorro',ch_prec_1:'evento-baliza',ch_prec_2:'evento-ruinas',ch_prec_3:'evento-ruinas',ch_eco_1:'evento-biosfera',ch_eco_2:'evento-biosfera',ch_eco_3:'evento-jardin',piratas:'evento-pecio',crisis:'evento-cristales',arrakis:'evento-arrakis',vegeta:'evento-vegeta',cadia:'evento-cadia',pandora:'evento-pandora',ciudadela:'evento-ciudadela',ch_viltrum_1:'evento-viltrum',ch_viltrum_2:'evento-viltrum',ch_viltrum_3:'evento-viltrum',ch_cyber_1:'evento-cyberpunk',ch_cyber_2:'evento-cyberpunk',ch_cyber_3:'evento-cyberpunk',ch_aot_1:'evento-paradis',ch_aot_2:'evento-paradis',ch_aot_3:'evento-paradis',ch_kyber_1:'evento-kyber',ch_kyber_2:'evento-kyber',ch_kyber_3:'evento-kyber',ch_halo_1:'evento-halo',ch_halo_2:'evento-halo',ch_halo_3:'evento-halo'};
const SHIPSZ={exp:25,col:29,car:29,tro:29,fra:27,cru:33,des:37,aco:43,vil:35,cyb:33,tit:41,sai:31,kyb:48,halo:37};
const IMG={},SHIPC={};
if(typeof ART!=='undefined')for(const [k,u] of Object.entries(ART)){const im=new Image();im.onload=()=>{for(const ck in SHIPC)delete SHIPC[ck];if(G)draw()};im.src=u;IMG[k]=im}
const hasArt=k=>typeof ART!=='undefined'&&!!ART[k];
const sico=k=>`<svg class="i" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const ico=k=>RESART[k]&&hasArt(RESART[k])?`<img class="i ri" src="${ART[RESART[k]]}" alt="" aria-hidden="true">`:sico(k);
// coste con icono: «ok===false» lo pinta en rojo (no te llega)
const rc=(k,n,ok)=>`<span class="rcost rcost-${k}${ok===false?' bad':''}">${ico(k)}${n}</span>`;
function costH(c,p,o=0){const f=G&&G.f[o];return [c.cr?rc('cr',fmt(c.cr),f?f.cr>=c.cr:undefined):'',c.ore?rc('ore',fmt(c.ore),p?p.ore>=c.ore:undefined):'',c.cry?rc('cry',c.cry,f?(f.cry||0)>=c.cry:undefined):''].filter(Boolean).join('')}
function portrait(i,sz=64,cls=''){const ak=RACEART[i],c=(RACES[i]&&RACES[i].col)||'#56607a';
 if(ak&&hasArt(ak))return `<div class="port${cls?' '+cls:''}" style="width:${sz}px;height:${sz}px;--c:${c}"><img src="${ART[ak]}" alt=""><span class="pemb">${emblem(i,Math.max(14,Math.min(20,Math.round(sz*.26))))}</span></div>`;
 return `<div class="port${cls?' '+cls:''}" style="width:${sz}px;height:${sz}px;--c:${c};display:grid;place-items:center">${emblem(i,Math.round(sz*.78))}</div>`}
const SHIP={exp:'M10 0L-6 4-3 0-6-4Z',col:'M9 0C9 5-5 6-8 3L-6 0-8-3C-5-6 9-5 9 0Z',car:'M10 0L7 5H-8V-5H7Z',tro:'M9 0L6 4H-3L-5 6H-9V-6H-5L-3-4H6Z',est:'M8 0L4 7H-4L-8 0-4-7H4Z',fra:'M10 0L-7 6-4 0-7-6Z',cru:'M11 0L2 3-2 8H-8L-6 0-8-8H-2L2-3Z',des:'M12 0L4 2 0 7H-9L-6 2-10 0-6-2-9-7H0L4-2Z',aco:'M12-3V3L5 5 2 10H-10L-8 4-12 0-8-4-10-10H2L5-5Z',vil:'M12 0L-2 4-10 9-5 0-10-9-2-4Z',cyb:'M11 0L5 6H-4L-10 4-7 0-10-4-4-6H5Z',tit:'M11-5V5L4 9H-8L-11 4V-4L-8-9H4Z',sai:'M9 0C9 6 2 8-5 6L-9 0-5-6C2-8 9-6 9 0Z',kyb:'M0-11A11 11 0 1 0 0 11A11 11 0 1 0 0-11ZM4-3A3 3 0 1 0 4 3A3 3 0 1 0 4-3Z',halo:'M0-11A11 11 0 1 0 0 11A11 11 0 1 0 0-11ZM0-6A6 6 0 1 1 0 6A6 6 0 1 1 0-6Z',pir:'M11 0L-4 8-1 2-9 5-5 0-9-5-1-2-4-8Z',pbase:'M10 0L6 4 8 9 2 7 0 11-2 7-8 9-6 4-10 0-6-4-8-9-2-7 0-11 2-7 8-9 6-4Z',mon:'M11 0C8 5 2 6-1 3L-10 8-6 2-11 0-6-2-10-8-1-3C2-6 8-5 11 0Z',cri_s:'M12 0L2 5-3 9-6 3-11 0-6-3-3-9 2-5Z',cri_q:'M0-12L3-4 11-6 5 0 11 6 3 4 0 12-3 4-11 6-5 0-11-6-3-4Z'};
function shipSvg(t,c,s=30){const ak=SHIPART[t];
 if(ak&&hasArt(ak)){const lock=c==='#56607a',sz=Math.round(s*1.25),fl=lock?'grayscale(1) brightness(.5) opacity(.75)':`drop-shadow(0 0 ${s>28?4:2}px ${c})`;
  return `<span class="shipi" style="width:${sz}px;height:${sz}px"><img src="${ART[ak]}" alt="" aria-hidden="true" style="filter:${fl}"></span>`}
 return `<svg width="${s}" height="${s}" viewBox="-13 -13 26 26" aria-hidden="true" style="flex:none"><path d="${SHIP[t]}" fill="${c}" stroke="#04060e" stroke-width="1"/></svg>`}
function tintedShip(type,c){const ak=SHIPART[type],im=ak&&IMG[ak];if(!im||!im.complete||!im.naturalWidth)return null;
 const key=type+'|'+c;if(SHIPC[key])return SHIPC[key];
 const cv_=document.createElement('canvas');cv_.width=im.naturalWidth;cv_.height=im.naturalHeight;
 const g=cv_.getContext('2d');g.drawImage(im,0,0);
 g.globalCompositeOperation='source-atop';g.fillStyle=rgba(c,.34);g.fillRect(0,0,cv_.width,cv_.height);
 g.globalCompositeOperation='source-over';
 return SHIPC[key]=cv_}
function planetSvg(p,s){const k=G.known[p.id];
 if(p.owner!==0&&!k)return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true" style="flex:none"><defs><radialGradient id="pgu" cx=".35" cy=".35"><stop offset="0" stop-color="#2b3754"/><stop offset="1" stop-color="#0b1020"/></radialGradient></defs><circle cx="32" cy="32" r="24" fill="url(#pgu)" stroke="rgba(145,168,215,.5)" stroke-width="2" stroke-dasharray="4 4"/><text x="32" y="39" text-anchor="middle" fill="#8fa3cc" font-family="Oxanium,sans-serif" font-weight="700" font-size="22">?</text></svg>`;
 const hue=215-p.temp*1.9,o=p.owner===0?0:k?k.o:-1,pt=PTYPES[p.ptype],ak=pt&&pt.art,rings=(p.feats||[]).includes('anillos');
 const body=ak&&hasArt(ak)?`<image href="${ART[ak]}" x="4.2" y="4.2" width="55.6" height="55.6"/>`:`<defs><radialGradient id="pg${p.id}" cx=".35" cy=".35"><stop offset="0" stop-color="hsl(${hue} 70% 76%)"/><stop offset="1" stop-color="hsl(${hue} 45% 20%)"/></radialGradient></defs><circle cx="32" cy="32" r="25" fill="url(#pg${p.id})"/>`;
 const rBack=rings?'<path d="M2 32a30 8.5 0 0 1 60 0" fill="none" stroke="rgba(215,225,245,.38)" stroke-width="2.5" transform="rotate(-18 32 32)"/>':'';
 const rFront=rings?'<path d="M2 32a30 8.5 0 0 0 60 0" fill="none" stroke="rgba(215,225,245,.55)" stroke-width="2.5" transform="rotate(-18 32 32)"/>':'';
 return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true" style="flex:none">${rBack}${body}${rFront}${o>=0?`<circle cx="32" cy="32" r="29.5" fill="none" stroke="${col(o)}" stroke-width="3"/>`:''}</svg>`}
const dot=o=>`<span class="dot" style="background:${o!==-1?col(o):'#56607a'}"></span>`;
const myP=()=>G.planets.filter(p=>p.owner===0),myS=()=>G.ships.filter(s=>s.owner===0&&!isSta(s));
const home=()=>myP()[0]||G.planets[0];
const selIds=()=>!sel?[]:sel.k==='s'?[sel.id]:sel.k==='g'?sel.ids:[];
const selShips=()=>selIds().map(id=>G.ships.find(s=>s.id===id)).filter(s=>s&&visS.has(s.id));
const movers=()=>selShips().filter(s=>s.owner===0&&!isSta(s));
function pruneSel(){if(sel&&sel.k!=='p'){const ids=selShips().map(s=>s.id);if(!ids.length){sel=null;if(view==='sel')view=null}else sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids}}}
// las naves de guerra que esperan en un planeta propio están de guardia y no cuentan como «sin órdenes»
const onGuard=s=>s.hold||(T[s.type].atk>0&&s.dest==null&&s.at!=null&&(P(s.at).owner===0||s.post==='ase'));
const idleList=()=>myS().filter(s=>s.dest==null&&!onGuard(s)&&!s.auto);
const groupCap=ss=>ss.length>1?Math.min(...ss.map(s=>shSt(s).spd)):1e9;
function trip(ss,p){if(!canEnter(0,p))return{n:0,ok:false,border:true};const cap=ss.length>1?groupCap(ss):null;let n=0,ok=true;
 for(const s of ss){if(s.at===p.id)continue;const r=routeOf(s,p.id,cap);if(!r.ok){ok=false;continue}n=Math.max(n,r.n)}
 return{n,ok,border:false}}
// trayecto simulado (se guarda mientras no cambien la nave, su destino ni el turno)
let rMemo=new Map(),rTurn=-1;
function routeOf(s,pid,cap){if(pid===undefined)pid=s.dest;const c=cap===undefined?s.cap:cap,k=[s.id,pid,s.x.toFixed(2),s.y.toFixed(2),c,s.at,s.sys,s.hop,OWNV].join('|');
 if(rTurn!==G.turn){rMemo.clear();rTurn=G.turn}let r=rMemo.get(k);if(!r){if(rMemo.size>500)rMemo.clear();r=simTrip(s,pid,c);rMemo.set(k,r)}return r}
// texto del viaje para avisos y menús
const tripTxt=tr=>tr.border?'frontera cerrada':`${tr.n} turno${tr.n>1?'s':''}${!tr.ok?' · sin ruta':''}`;
const etaS=s=>s.dest==null?0:Math.max(1,routeOf(s).n);
function orderMove(ss,pid){const cap=ss.length>1?groupCap(ss):null,tp=P(pid);
 if(!canEnter(0,tp)){const so=sysOwner(tp);log(`Frontera cerrada: no puedes entrar en ${tp.name} (${empA(so)}) sin alianza o guerra.`,'r',pid);return}
 let moved=0;const gid=G.gid=(G.gid||0)+1;
 for(const s of ss){s.hold=false;s.auto=false;s.grp=gid;
  if(s.at===pid){s.dest=null;s.goal=null;s.cap=null;moved++;continue}
  if(canReach(s,pid)){s.dest=pid;s.goal=pid;s.cap=cap;moved++}}
 if(!moved&&ss.length)log(`Sin ruta accesible hacia ${tp.name}: el paso está bloqueado por fronteras cerradas.`,'r',pid);
 save()}
// centra un planeta o nave; dentro de un sistema abre el sistema donde está
const center=o=>{if(SYSM!=null){const sid=o.sys!==undefined&&o.orb!==undefined?o.sys:shSys(o);if(sid!=null){if(sid!==SYSM)openSys(sid,true);return}SYSM=null;cam.z=ZGAL}cam.x=o.x;cam.y=o.y};
// dos mapas: la galaxia (estrellas y rutas) y el mapa propio de un sistema (SYSM = id de la estrella abierta)
let SYSM=null,sysZ=1,lastSys=null;
const ZSYS=2.6,ZGAL=2.4,sysV=()=>SYSM!=null;
const sysFit=()=>Math.max(2,Math.min(cw*(cw<760?1:.84),ch*.8/tlt())/(2*(RJ+12)));
let flyA=0;
function flyTo(x,y,z,cb){cancelAnimationFrame(flyA);if(matchMedia('(prefers-reduced-motion: reduce)').matches){cam.x=x;cam.y=y;cam.z=z;closeCtx();if(cb)cb();draw();drawMini();return}
 const a={x:cam.x,y:cam.y,z:cam.z},t0=performance.now(),D=430;closeCtx();
 const st=()=>{const u=Math.min(1,(performance.now()-t0)/D),e=u*u*(3-2*u);cam.x=a.x+(x-a.x)*e;cam.y=a.y+(y-a.y)*e;cam.z=Math.exp(Math.log(a.z)+(Math.log(z)-Math.log(a.z))*e);if(u>=1&&cb)cb();draw();drawMini();if(u<1)flyA=requestAnimationFrame(st)};flyA=requestAnimationFrame(st)}
const camSys=()=>SYSM!=null?SY(SYSM):null;
// abre el mapa de un sistema (now: sin animación de acercamiento)
function openSys(sid,now){const S=SY(sid);if(!S)return;cancelAnimationFrame(flyA);closeCtx();hov=null;$('#tip').hidden=true;
 const go=()=>{SYSM=sid;sysZ=1;cam.x=S.x;cam.y=S.y;cam.z=sysFit();if(typeof render==='function'&&!now)render();else{draw();drawMini()}};
 if(now||SYSM!=null)go();else flyTo(S.x,S.y,ZGAL,go)}
function leaveSys(){if(SYSM==null)return;const S=SY(SYSM);lastSys=SYSM;SYSM=null;closeCtx();hov=null;$('#tip').hidden=true;cam.x=S.x;cam.y=S.y;cam.z=ZGAL;if(typeof render==='function')render();flyTo(S.x,S.y,1.1)}
function startCam(p){SYSM=null;openSys(p.sys,true)}
const primaryBody=sid=>{const ps=SY(sid).pl.map(P);return (ps.filter(p=>p.owner===0).sort((a,b)=>b.pop-a.pop)[0]||ps.find(p=>!isGas(p))||ps[0]).id};
const mobile=()=>innerWidth<=760;
let outl=!mobile(),alIdx={};
const fold={mis:false,pl:false,fl:false};

/* ---------- opciones y controles reasignables ---------- */
const OPTKEY2='imperios-vacio-opciones',KEYKEY='imperios-vacio-teclas';
const UOPT=Object.assign({anim:'normal',fx:'alta',incl:false,labels:'todas',sfxV:.8,musV:.7,edge:false},(()=>{try{return JSON.parse(localStorage.getItem(OPTKEY2))||{}}catch(e){return{}}})());
const saveOpts=()=>{try{localStorage.setItem(OPTKEY2,JSON.stringify(UOPT))}catch(e){}};
const ANIMT={rapida:550,normal:1100,lenta:1800,off:0};
const KACT=[['g','Turno y mapa'],['end','Fin del turno',' '],['auto','Avance automático','enter'],['map','Abrir o cerrar el mapa galáctico','m'],['idle','Siguiente nave sin órdenes','tab'],['home','Ir al mundo natal','h'],['hold','Mantener posición','g'],['find','Buscar planeta o flota','/'],
 ['g','Paneles'],['emp','Imperio y colonias','i'],['sci','Ciencia','c'],['doc','Doctrinas y edictos','t'],['dip','Diplomacia y consejo','p'],['mkt','Mercado','k'],['dsg','Diseñador de naves','b'],['log','Diario','l'],['vic','Victoria y gráficas','v'],['opt','Opciones','o'],
 ['g','Cámara'],['up','Mover hacia arriba','w'],['down','Mover hacia abajo','s'],['left','Mover a la izquierda','a'],['right','Mover a la derecha','d'],['zin','Acercar','+'],['zout','Alejar','-'],
 ['g','Vistas del mapa'],['l1','Vista política','1'],['l2','Vista de clima','2'],['l3','Vista de recursos','3'],['l4','Vista diplomática','4'],['l5','Vista de rasgos','5'],['l6','Vista de comercio','6']];
const KDEF={};for(const [a,,k] of KACT)if(k!==undefined)KDEF[a]=k;
let KEYS=Object.assign({},KDEF,(()=>{try{return JSON.parse(localStorage.getItem(KEYKEY))||{}}catch(e){return{}}})());
const saveKeys=()=>{try{localStorage.setItem(KEYKEY,JSON.stringify(KEYS))}catch(e){}};
const KNAMES={' ':'Espacio',enter:'Intro',tab:'Tab',escape:'Esc',arrowup:'↑',arrowdown:'↓',arrowleft:'←',arrowright:'→',backspace:'Retroceso',delete:'Supr',home:'Inicio',end:'Fin',pageup:'RePág',pagedown:'AvPág',insert:'Insert'};
const keyLabel=k=>k==null||k===''?'—':KNAMES[k]||(k.length===1?k.toUpperCase():k[0].toUpperCase()+k.slice(1));
const kn=a=>keyLabel(KEYS[a]);
const keyAct=k=>{for(const a in KEYS)if(KEYS[a]===k)return a;return null};
let keyCap=null;

const SFXKEY='imperios-vacio-sfx';
let sfxOn=(()=>{try{const d=JSON.parse(localStorage.getItem(SFXKEY));return d&&typeof d.on==='boolean'?d.on:true}catch(e){return true}})();
let actx=null;
function playSfx(k){if(!sfxOn)return;try{
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!actx)actx=new AC();if(actx.state==='suspended')actx.resume().catch(()=>{});
 const t=actx.currentTime;
 const tone=(f1,f2,dur,type='triangle',vol=.09,delay=0)=>{
  const o=actx.createOscillator(),g=actx.createGain();
  o.type=type;o.frequency.setValueAtTime(f1,t+delay);
  if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+delay+dur);
  vol*=UOPT.sfxV;g.gain.setValueAtTime(0.0001,t+delay);g.gain.linearRampToValueAtTime(vol,t+delay+.012);
  g.gain.exponentialRampToValueAtTime(0.0001,t+delay+dur);
  o.connect(g);g.connect(actx.destination);o.start(t+delay);o.stop(t+delay+dur+.02)};
 if(k==='click')tone(520,660,.04,'sine',.05);
 else if(k==='turn'){tone(330,392,.14,'triangle',.07,0);tone(495,587,.16,'sine',.05,.04)}
 else if(k==='build'){tone(440,520,.055,'triangle',.07,0);tone(660,740,.07,'triangle',.06,.055)}
 else if(k==='col'){tone(440,440,.11,'triangle',.08,0);tone(554,554,.11,'triangle',.08,.075);tone(659,680,.18,'sine',.09,.15)}
 else if(k==='bat'){tone(170,48,.22,'sawtooth',.08,0);tone(780,260,.11,'triangle',.05,.04)}
 else if(k==='alert'){tone(740,740,.08,'sine',.07,0);tone(587,587,.11,'sine',.07,.09)}
}catch(e){}}
function renderSfx(){const b=$('#bsfx');if(!b)return;b.innerHTML=ico(sfxOn?'volOn':'volOff');b.setAttribute('aria-pressed',sfxOn);b.title=sfxOn?'Silenciar sonidos':'Activar sonidos'}
$('#bsfx').onclick=()=>{sfxOn=!sfxOn;try{localStorage.setItem(SFXKEY,JSON.stringify({on:sfxOn}))}catch(e){}renderSfx();if(sfxOn)playSfx('click')};
renderSfx();
let musOn=false,musNodes=null,musTimer=0;
function stopMusic(){clearInterval(musTimer);musTimer=0;if(musNodes){try{const t=actx.currentTime;musNodes.g.gain.cancelScheduledValues(t);musNodes.g.gain.linearRampToValueAtTime(.0001,t+.5);const n=musNodes;setTimeout(()=>{try{n.o1.stop();n.o2.stop();n.lfo.stop()}catch(e){}},600)}catch(e){}musNodes=null}}
function startMusic(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!actx)actx=new AC();if(actx.state==='suspended')actx.resume().catch(()=>{});stopMusic();
 const t=actx.currentTime,g=actx.createGain(),flt=actx.createBiquadFilter(),o1=actx.createOscillator(),o2=actx.createOscillator(),lfo=actx.createOscillator(),lg=actx.createGain();
 flt.type='lowpass';flt.frequency.setValueAtTime(340,t);lfo.frequency.setValueAtTime(.07,t);lg.gain.setValueAtTime(140,t);lfo.connect(lg);lg.connect(flt.frequency);
 o1.type='sine';o1.frequency.setValueAtTime(65.41,t);o2.type='triangle';o2.frequency.setValueAtTime(98.0,t);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.045*UOPT.musV+.0001,t+1.4);
 o1.connect(flt);o2.connect(flt);flt.connect(g);g.connect(actx.destination);o1.start(t);o2.start(t);lfo.start(t);
 musNodes={o1,o2,lfo,g};
 const notes=[261.63,293.66,329.63,392,440,523.25];
 musTimer=setInterval(()=>{if(!musOn||!actx||document.hidden)return;try{const nt=actx.currentTime,o=actx.createOscillator(),ng=actx.createGain(),f=notes[Math.random()*notes.length|0];
  o.type='sine';o.frequency.setValueAtTime(f,nt);ng.gain.setValueAtTime(.0001,nt);ng.gain.linearRampToValueAtTime(.022*UOPT.musV+.0001,nt+.6);ng.gain.exponentialRampToValueAtTime(.0001,nt+3.6);
  o.connect(ng);ng.connect(actx.destination);o.start(nt);o.stop(nt+3.7)}catch(e){}},4800)}catch(e){}}
function renderMus(){const b=$('#bmus');if(!b)return;b.innerHTML=ico('mus');b.setAttribute('aria-pressed',musOn);b.title=musOn?'Pausar música ambiental':'Activar música ambiental espacial'}
$('#bmus').onclick=()=>{musOn=!musOn;renderMus();if(musOn)startMusic();else stopMusic()};
renderMus();

/* ---------- render ---------- */
function render(){
 document.documentElement.style.setProperty('--ac',col(0));
 renderTop();renderRail();renderOutl();renderSide();renderAlerts();renderLens();draw();drawMini();
 renderAuto();tutoTick();checkAch();$('#endb').disabled=!!G.over;$('#endt2').textContent='Turno '+G.turn+(G.over?' · partida terminada':'');
}
function renderRail(){const r=$('#rail');if(!r)return;
 const f=G.f[0],noRes=!f.res&&Object.keys(TECH).some(k=>f.tech[k]<MAXL);
 const docOk=canUnlockDoc(0)||canAscend(0);
 const wars=G.dip.filter(d=>d&&d.state==='war').length,cv=G.council&&G.council.vote&&G.council.vote.votes[0]==null;
 const cri=G.crisis&&G.crisis.active,bat=(G.battles||[]).some(b=>b.t>=G.turn-1&&!b.seen);
 const items=[
  ['emp','pl','Imperio y colonias (tecla '+kn('emp')+')',''],
  ['sci','sci','Ciencia y doctrina táctica (tecla '+kn('sci')+')',noRes?'r':''],
  ['doc','doc','Doctrinas, Edictos y Reliquias (tecla '+kn('doc')+')',docOk?'c':''],
  ['dip','flag','Diplomacia y Consejo Galáctico (tecla '+kn('dip')+')',wars?'r':cv?'w':''],
  ['mkt','mkt','Mercado galáctico y comercio (tecla '+kn('mkt')+')',G.market&&G.market.offer?'w':''],
  ['dsg','ship','Diseñador de naves: plantillas de naves de guerra (tecla '+kn('dsg')+')',''],
  ['log','turn','Diario de situaciones y registro (tecla '+kn('log')+')',cri?'r':bat?'w':''],
  ['vic','star','Victoria y gráficas (tecla '+kn('vic')+')','']
 ];
 r.innerHTML=items.map(([k,ic,ti,dt])=>`<button data-nav="${k}" class="${view===k?'on':''}" title="${ti}" aria-label="${ti}">${sico(ic)}${dt?`<span class="rdot${dt==='c'?'':' '+dt}"></span>`:''}</button>`).join('')+
  `<span class="rsep"></span><button data-a="find" title="Buscador galáctico (Ctrl+F)" aria-label="Buscador galáctico">${sico('find')}</button>`;
}
function renderTop(){const f=G.f[0],mp=myP(),rp=rpOf(0),sum=k=>mp.reduce((a,p)=>a+p[k],0);
 const tc=$('#tcrest');if(tc){tc.innerHTML=emblem(f.race,20);tc.style.borderColor=col(0);tc.title=RC(0).emp+' · Imperio (tecla '+kn('emp')+')'}
 const ot=$('#oturn');if(ot)ot.textContent='T'+G.turn;
 const inc=mp.reduce((a,p)=>a+income(p),0)+tradeNet(0).tot,upk=upkeep(0),net=inc-upk,oreR=mp.reduce((a,p)=>a+oreProd(p),0);
 const rs=f.res?`<span style="color:${TC[f.res]};display:inline-flex;align-items:center;gap:4px">${sico(f.res)}${TECH[f.res].n} ${f.tech[f.res]+1}</span>${rp>0?' · '+Math.max(1,Math.ceil((tcost(f.tech[f.res])-f.rp)/rp))+' t':''}`:'<span class="bad">elige investigación</span>';
 $('#res').innerHTML=
 `<button class="chip${view==='emp'?' on':''}" data-v="emp" data-tt="cr">${ico('cr')}<b>${fmt(f.cr)}</b><em${net<0?' class="bad"':''}>${net<0?'−':'+'}${fmt(Math.abs(net))}</em></button>`+
 `<button class="chip${view==='sci'?' on':''}" data-v="sci" data-tt="sci">${ico('sci')}<b>+${fmt(rp)}</b><span>${rs}</span></button>`+
 (()=>{const r=ranking(),i=r.findIndex(x=>x.o===0);return `<button class="chip${view==='vic'?' on':''}" data-v="vic" data-tt="score">${ico('star')}<b>${fmt(i>=0?r[i].s:0)}</b><span>${i+1}.º/${r.length}</span></button>`})()+
 `<button class="chip" data-v="emp" data-tt="pop">${ico('pop')}<b>${fmt(sum('pop'))}k</b></button>`+
 `<button class="chip" data-v="emp" data-tt="ore">${ico('ore')}<b>${fmt(sum('ore'))}</b><em>+${fmt(oreR)}</em></button>`+
 `<button class="chip" data-v="emp" data-tt="cry">${ico('cry')}<b>${fmt(f.cry||0)}</b><em>+${fmt(cryRate(0))}</em></button>`+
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
  const bdg=(st_<40?'<span class="bad" title="Estabilidad baja">!</span>':'')+(p.exc||p.mega?'<span style="color:#f4c14e" title="Proyecto en curso">★</span>':'')+(p.terra?'<span class="good" title="Terraformando">✦</span>':'')+(upg?'<span class="good" title="Naves listas para modernizar">↑</span>':'')+(p.yard&&(p.queue&&p.queue.length)?`<span style="color:var(--ac)" title="En cola: ${p.queue.length}">Q${p.queue.length}</span>`:canBuildHere(p)?'<em title="Astillero libre">'+ico('ship')+'</em>':'');
  return `<button class="ol${sel&&sel.k==='p'&&sel.id===p.id?' on':''}" data-sp="${p.id}"><span class="nm">${dot(0)}${p.name}${p.spec?`<span class="sdot" style="background:${SPECS[p.spec].col}" title="Enfoque: ${SPECS[p.spec].n}"></span>`:''}</span><span class="mt">${bdg}${fmt(p.pop)}k</span></button>`};
 const sr=s=>`<button class="ol${ids.includes(s.id)?' on':''}" data-ss="${s.id}"><span class="nm">${shipSvg(s.type,col(0),18)}${ctag(s.type)}${s.name}</span><span class="mt">${s.dest!=null?(s.auto?'<span style="color:var(--ac)">auto</span> · ':'')+'→ '+P(s.dest).name+' · '+etaS(s)+'t':s.auto?'<span style="color:var(--ac)">explorando</span>':onGuard(s)?'en guardia':'<em>sin órdenes</em>'}</span></button>`;
 // Civiles en filas individuales; naves de guerra agrupadas por órbita o destino
 const civ=ss.filter(s=>!T[s.type].atk).sort((a,b)=>(a.dest==null&&!onGuard(a)&&!a.auto?0:1)-(b.dest==null&&!onGuard(b)&&!b.auto?0:1));
 const wMap=new Map();
 for(const s of ss.filter(x=>T[x.type].atk)){const k=s.at!=null?'p'+s.at+'|'+(s.dest??''):'d'+(s.dest??'x');if(!wMap.has(k))wMap.set(k,[]);wMap.get(k).push(s)}
 const warRows=[...wMap.values()].sort((a,b)=>(a.some(s=>s.dest==null&&!onGuard(s))?0:1)-(b.some(s=>s.dest==null&&!onGuard(s))?0:1)||b.length-a.length).map(arr=>{
  if(arr.length===1)return sr(arr[0]);
  const best=arr.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0],gids=arr.map(s=>s.id),on=ids.length===gids.length&&gids.every(i=>ids.includes(i));
  const s0=arr[0],idN=arr.filter(s=>s.dest==null&&!onGuard(s)).length,dsh=arr.find(s=>s.dest!=null);
  const stTxt=dsh?'→ '+P(dsh.dest).name+' · '+etaS(dsh)+'t':idN?`<em>${idN} sin órd.</em>`:'en guardia';
  const loc=s0.at!=null?' · '+P(s0.at).name:'';
  return `<button class="ol${on?' on':''}" data-sg="${gids.join(',')}"><span class="nm">${shipSvg(best.type,col(0),18)}Flota (${arr.length})${compTags(arr,2)}<small style="color:var(--dim)">${loc}</small></span><span class="mt">${stTxt}</span></button>`});
 const misBody=fold.mis?'':G.missions.map(m=>{const M=MIS[m.k],v=Math.max(0,Math.min(m.n,M.m()-m.base));return `<div class="mis"><span>${M.t(m.n)}</span><small>${v}/${m.n} · ${rTxt(m.r)}</small><div class="meter"><i style="width:${v/m.n*100}%"></i></div></div>`}).join('');
 const plBody=fold.pl?'':ps.map(pr_).join('');
 const flBody=fold.fl?'':(civ.map(sr).join('')+warRows.join('')||'<p class="note" style="padding:0 8px">Sin naves.</p>');
 $('#ol').innerHTML=`<button class="ofind" data-a="find"><span>Buscar planeta o flota…</span><kbd>Ctrl+F</kbd></button>`+oh('mis','Objetivos',(G.stats.mis||0)+' cumplidos')+misBody+oh('pl','Planetas',ps.length)+plBody+oh('fl','Flotas y naves',ss.length)+flBody}
const viewKey=()=>view+(view==='sel'&&sel?sel.k+(sel.k==='g'?sel.ids.join():sel.id)+(sel.k==='p'?plTab:''):'');
function renderSide(){let h='';
 if(view==='sel'){if(sel&&sel.k==='o'){const S=SY(Math.floor(sel.id/10));h=S&&S.ob&&S.ob[sel.id%10]?obHTML(S,sel.id%10):''}else if(sel&&sel.k==='p')h=planetHTML(P(sel.id));else{const ss=selShips();h=ss.length===1?shipHTML(ss[0]):ss.length?groupHTML(ss):''}if(!h)view=null}
 else if(view==='emp')h=empHTML();else if(view==='sci')h=sciHTML();else if(view==='doc')h=docHTML();else if(view==='log')h=logHTML();else if(view==='dip')h=dipHTML();else if(view==='mkt')h=marketHTML();else if(view==='dsg')h=dsgHTML();else if(view==='vic')h=vicHTML();
 $('#side').hidden=!view;if(!view)return;
 const pane=$('#pane'),k=viewKey(),keep=pane.dataset.k===k?pane.scrollTop:0;pane.innerHTML=h;pane.scrollTop=keep;pane.dataset.k=k}
const RESC={ore:'#e8c37a',fuel:'#6fd0ff'};
const swc=c=>`<i style="background:${c}"></i>`;
function renderLens(){$('#lens').innerHTML=[['pol','Mapa'],['hab','Clima'],['res','Recursos'],['dip','Diplo'],['feat','Rasgos'],['trade','Comercio']].map(([k,n])=>`<button data-lens="${k}" aria-pressed="${lens===k}" title="Vista del mapa: ${n}">${n}</button>`).join('');
 const lg=$('#lleg');lg.hidden=lens==='pol';
 lg.innerHTML=lens==='res'?`<span style="color:${RESC.ore}">${ico('ore')}Mineral</span><small>Veta de mineral de cada planeta</small>`
  :lens==='hab'?`<span>${swc('#7be08f')}Buena</span><span>${swc('#f4c14e')}Media</span><span>${swc('#ff7b6b')}Mala</span><small>Habitabilidad para tu especie</small>`
  :lens==='dip'?`<span>${swc(col(0))}Tuyo</span><span>${swc('#7be08f')}Paz</span><span>${swc('#ff6b5b')}Guerra</span><span>${swc('#ff9340')}Piratas</span><span>${swc('#d95bff')}Bestias</span><small>Relaciones diplomáticas y amenazas</small>`
  :lens==='trade'?(()=>{const tn=tradeNet(0);return `<span>${swc(col(0))}Ruta</span><span>${swc('#ff6b5b')}Cortada</span><span>${swc('#f4c14e')}Centro</span><small>+${fmt(tn.tot)} cr/turno de comercio interno${tn.mult>1?` (×${tn.mult.toFixed(1)} por acuerdos)`:''}${tn.cut?` · ${tn.cut} ruta${tn.cut>1?'s':''} cortada${tn.cut>1?'s':''}`:''}. Alcance de ${TRADE_R} desde la capital o una Lonja.</small>`})()
  :lens==='feat'?`<span>${swc('#7be08f')}Benéfico</span><span>${swc('#ff7b6b')}Hostil</span><span>${swc('#f4c14e')}Oculto</span><span>${swc('#b68cff')}Gusano</span><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#7be08f;margin-right:4px"></i>Biosfera</span><span><i style="display:inline-block;width:7px;height:7px;background:#ff7b6b;margin-right:4px"></i>Obstáculo</span><small>Rasgos planetarios, nebulosas y agujeros de gusano</small>`:''}

function yields(p){return `<div class="yl"><span title="Créditos por turno">${ico('cr')}+${income(p).toFixed(0)}</span><span title="Investigación por turno">${ico('sci')}+${research(p).toFixed(0)}</span><span title="Mineral por turno${p.dOre<=0&&p.mines>0?' (extracción profunda 30 %)':''}">${ico('ore')}+${oreProd(p).toFixed(0)}</span></div>`}
function featBadges(p){const pt=PTYPES[p.ptype],kf=knownFeats(p),hf=hiddenFeats(p),wp=wormPair(p.id),nb=inNeb(p.x,p.y);
 let b=`<div class="badges"><span class="bdg" title="${pt.d}"><b>${pt.n}</b> <small>${pt.d}</small></span>`;
 for(const k of kf){const f=PFEATS[k];b+=`<span class="bdg ${f.bad?'bad':'good'}" title="${f.d}"><b>${f.n}</b> <small>${f.d}</small></span>`}
 if(wp!=null)b+=`<span class="bdg" style="border-color:rgba(182,140,255,.55);color:#cfaeff"><b>Agujero de gusano</b> <small>→ ${P(wp).name} (salto en 1 t)</small></span>`;
 if(nb)b+=`<span class="bdg" style="border-color:rgba(120,170,255,.45);color:#9cc2ff"><b>Nebulosa</b> <small>sensores enemigos −50 %</small></span>`;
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
function surfHTML(p){const f=G.f[0],bi=p.bio&&BIOS[p.bio];if(!bi&&!(p.obs||[]).length&&!(p.errT>G.turn))return '';
 const cst=c=>costH(c,p);let h='<h3>Superficie</h3>';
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
function excHTML(p){
 if(p.exc)return `<h3>Excavación arqueológica</h3><p class="res">En curso en ${p.name}: faltan ${p.exc.left} turno${p.exc.left>1?'s':''} para descubrir una Reliquia.</p>`;
 if(p.excDone||!((p.feats||[]).includes('ruinas')||(p.feats||[]).includes('hogar')))return '';
 const ok=canExc(p);
 return `<h3>Excavación arqueológica</h3><div class="tile"><b>Excavar restos antiguos</b><small>${EXC_COST.cr} cr · ${EXC_TURNS} turnos · otorga una Reliquia permanente del imperio</small><div class="btns"><button class="${ok?'pri':''}" data-a="exc" ${ok?'':'disabled'}>Iniciar excavación</button></div></div>`}
function megaHTML(p){
 if(p.megaDone){const m=MEGAS[p.megaDone];return `<h3>Megaproyecto</h3><div class="tech on" style="border-color:${m.col}"><div class="th"><b style="color:${m.col}">${m.n}</b><span class="good">Activo</span></div><p class="note" style="margin:4px 0 0">${m.d}</p></div>`}
 if(p.mega){const m=MEGAS[p.mega.k];return `<h3>Megaproyecto</h3><p class="res">Construyendo <b>${m.n}</b>: faltan ${p.mega.left} turno${p.mega.left>1?'s':''}.</p>`}
 if(!p.yard)return '';
 const lv=techSum(0);
 if(lv<MEGA_REQ)return `<h3>Megaproyectos</h3><p class="note">Se desbloquean al alcanzar ${MEGA_REQ} niveles totales de ciencia (${lv}/${MEGA_REQ}).</p>`;
 const avail=Object.entries(MEGAS).filter(([k])=>!hasMega(0,k)&&!G.planets.some(q=>q.owner===0&&q.mega&&q.mega.k===k));
 if(!avail.length)return '';
 return `<h3>Megaproyectos</h3>`+avail.map(([k,m])=>{const ok=canMega(p,k);return `<div class="tile" style="margin-bottom:6px"><b style="color:${m.col}">${m.n}</b><small>${m.d} · ${costH(m,p)} · ${m.t} t</small><div class="btns"><button class="${ok?'pri':''}" data-a="mega" data-k="${k}" ${ok?'':'disabled'}>Construir</button></div></div>`}).join('')}
function terraHTML(p){if(isGas(p))return '';const rate=hasAsc(0,'biologica')?10:5,tc=terraCost(0);
 if(p.terra){const trg=RC(0).temp,left=Math.max(1,Math.ceil(Math.abs(trg-p.temp)/rate)),tx=(p.feats||[]).includes('toxica');
  return `<h3>Terraformación</h3><p class="res">En curso: ${p.temp}° → ${trg}° (${rate}°/turno · ~${left} t)${tx?' · purificará la atmósfera tóxica':''}</p>`}
 if(!needsTerra(p,0))return '';
 const hasBio=TL(0,'bio')>=TERRA_REQ,ok=canTerra(p),tx=(p.feats||[]).includes('toxica');
 return `<h3>Terraformación</h3><div class="tile"><b>Proyecto de terraformación</b><small>Mueve la temperatura ${rate}° por turno hacia tu ideal (${RC(0).temp}°)${tx?' y purifica la atmósfera tóxica':''} · ${costH(tc,p)}</small><div class="btns"><button data-a="terra" ${ok?'':'disabled'}>${hasBio?'Iniciar terraformación':'Requiere Biología '+TERRA_REQ}</button></div></div>`}
function tempBar(p){const r=RC(0),t=tolr(0),lo=Math.max(0,r.temp-t),hi=Math.min(100,r.temp+t),h=Math.round(hab(p,0)*100);
 return `<h3>Temperatura ${p.temp}° · habitabilidad para ti <span class="${h>=60?'good':h<25?'bad':'warn'}">${h} %</span></h3><div class="tbar"><div class="tz" style="left:${lo}%;width:${hi-lo}%"></div><div class="tp" style="left:${p.temp}%"></div></div><div class="ml"><span>0°</span><span>tu rango ${lo}°–${hi}°</span><span>100°</span></div>`}
function taxNote(p){const g=growth(p)*100;return `≈ +${income(p).toFixed(0)} cr por turno · crecimiento ${g>0?'+':''}${g.toFixed(1)} %`}
function tile(p,k,n,d){const c=strCost(p.owner,k),lim=k==='def'?capDef(p):cap(p),cur=k==='def'?Math.ceil(p.def):p[k],f=G.f[0],full=cur>=lim,crOk=f.cr>=c.cr,oreOk=p.ore>=c.ore,ok=!full&&crOk&&oreOk;
 const fn={mines:mineRate,fac:income,labs:research}[k],unit={mines:'mineral',fac:'cr',labs:'ciencia'}[k],gain=fn?fn(Object.assign({},p,{[k]:p[k]+1}))-fn(p):0;
 const why=full?`Límite alcanzado (${lim}). Crece con la población del planeta.`:!crOk&&!oreOk?'Faltan créditos y mineral':!crOk?'Faltan créditos':!oreOk?'Faltan minerales en este planeta':'';
 const tot=m=>`${c.cr*m} créditos${c.ore?' y '+c.ore*m+' de mineral':''}`;
 const mx=full?0:Math.max(0,Math.min(lim-cur,c.cr>0?Math.floor(f.cr/c.cr):99,c.ore>0?Math.floor(p.ore/c.ore):99));
 return `<div class="tile bld"><span class="cnt">${cur}/${lim}</span><b>${n}</b><small>${d}${gain>0?` · cada una <b class="good" style="display:inline">+${gain.toFixed(1)} ${unit}</b>/turno`:''}</small><div class="meter"><i style="width:${Math.min(100,cur/lim*100)}%"></i></div><small class="bc">Coste: <span class="rc rc-cr ${crOk?'':'bad'}">${ico('cr')}${c.cr}</span>${c.ore?`<span class="rc rc-ore ${oreOk?'':'bad'}">${ico('ore')}${c.ore}</span>`:''}${why?`<br><span class="bad">${why}</span>`:''}</small><div class="btns"><button data-a="b" data-k="${k}" data-n="1" ${ok?'':'disabled'} title="Construir 1 por ${tot(1)}">+1</button><button data-a="b" data-k="${k}" data-n="5" ${ok?'':'disabled'} title="Construir hasta 5 (hasta ${tot(5)}, según lo que puedas pagar)">+5</button><button data-a="b" data-k="${k}" data-n="${mx}" ${mx>0?'':'disabled'} title="Construir todas las que puedas pagar y quepan: ${mx} por ${tot(mx)}">Máx</button></div></div>`}
const lrow=s=>`<button class="lr" data-ss="${s.id}"><span style="display:flex;align-items:center;gap:8px">${shipSvg(s.type,col(s.owner),20)}${ctag(s.type)}${s.owner===0?s.name:T[s.type].n+' · '+(s.owner<0?NEUT[s.owner].n:RC(s.owner).n)}</span><small>${s.owner!==0?'':(s.adm?'★ ':'')+(rankOf(s)?RANKS[rankOf(s)].n.toLowerCase()+' · ':'')+(s.dest!=null?'→ '+P(s.dest).name:onGuard(s)?'en guardia':'sin órdenes')}</small></button>`;
function orbitHTML(p){const ss=G.ships.filter(s=>s.at===p.id&&visS.has(s.id));if(!ss.length)return '';const mine=ss.filter(s=>s.owner===0);
 const upg=p.owner===0&&p.yard?mine.filter(s=>upgradeDiff(s)>0):[];
 const upgCost=upg.reduce((a,s)=>{const c=upgradeCost(s,p);return{cr:a.cr+c.cr,ore:a.ore+c.ore}},{cr:0,ore:0});
 const canAny=upg.some(s=>canAfford(p,upgradeCost(s,p)));
 return `<h3>En órbita</h3>${mine.length>1||upg.length?`<div class="acts" style="margin:0 0 6px">${mine.length>1?`<button data-a="selall" data-id="${p.id}">Seleccionar mis ${mine.length} naves</button>`:''}${new Set(mine.filter(s=>!isSta(s)).map(s=>s.grp||0)).size>1?`<button data-a="mergeorb" data-id="${p.id}" title="Junta en una sola flota todas tus naves en órbita">Unir flotas (${new Set(mine.filter(s=>!isSta(s)).map(s=>s.grp||0)).size})</button>`:''}${upg.length?`<button data-a="upgall" data-id="${p.id}" ${canAny?'':'disabled'}>Mejorar ${upg.length} nave${upg.length>1?'s':''} <small>${costH(upgCost,p)}</small></button>`:''}</div>`:''}<div class="list">${ss.map(lrow).join('')}</div>`}
function sendHTML(p){const mv=movers();if(!mv.length||mv.every(s=>s.at===p.id))return '';const tr=trip(mv,p);return `<div class="acts"><button class="pri" data-a="ctxmove" data-id="${p.id}">Enviar ${mv.length>1?'la flota':mv[0].name} aquí · ${tr.n} t</button></div>${!tr.ok?'<p class="note bad">Alguna nave no tiene ruta hasta aquí.</p>':''}`}
const SHIPD={exp:'Explora y revela planetas. Sin armas: huye del combate.',col:'Lleva colonos para fundar colonias en mundos libres.',car:'Transporta colonos o mineral entre planetas.',tro:'Lleva un ejército de asalto: desembárcalo en un planeta enemigo sin defensas orbitales para invadirlo, o úsalo para reforzar la guarnición de uno tuyo. Sin armas.',fra:'Guerra ligera: barata y rápida. Escolta y caza piratas.',cru:'Guerra media: buen equilibrio de casco y ataque.',des:'Guerra pesada: mucho daño y bastante velocidad.',aco:'Buque insignia: casco y daño enormes, pero lento y muy caro.'};
function shipCard(p,key,q,qFull){const id=kType(key),tp=kTpl(0,key),t=T[id],s=st(id,0,null,tp),c=shipCost(p,key),u=unl(0,key),f=G.f[0],upk=upkOf({type:id,owner:0});
 const now=u&&canBuildHere(p)&&!q.length&&canAfford(p,c),canQ=u&&!now&&!qFull,why=!u?(unl(0,id)?'Algún componente aún no está investigado':'Requiere '+reqTxt(id)):!canBuildHere(p)?'Límite de naves de este turno: se pondrá en cola':f.cr<c.cr&&p.ore<c.ore?'Faltan créditos y mineral':f.cr<c.cr?'Faltan créditos':p.ore<c.ore?'Faltan minerales':(f.cry||0)<(c.cry||0)?'Faltan cristales':'';
 const act=now?'Construir ahora':canQ?(why||'Poner en cola'):'Cola llena';
 return `<button class="shc${u?'':' lock'}" data-a="ship" data-id="${key}" ${now||canQ?'':'disabled'}><span class="shi">${shipSvg(id,u?col(0):'#56607a',34)}</span><span class="shb"><b>${tp?escH(tp.n):t.n} ${ctag(id)}</b><small>${tp?T[id].n+' · '+dsTxt(tp):SHIPD[id]||''}</small>`+
  (u?`<span class="shs"><span title="Daño por ronda de combate (hasta 10 rondas por batalla)">${t.atk?'⚔ Daño <b>'+s.atk+'</b>':'⚔ Sin armas'}</span><span title="Puntos de casco">♥ Casco <b>${s.hp}</b></span><span title="Alcance por turno">➤ Vel. <b>${s.spd}</b></span>${t.cargo?`<span>▣ Bodega <b>${t.cargo}</b></span>`:`<span>◎ Sensores <b>${s.scan}</b></span>`}</span>
  <span class="shp"><span class="rcost rcost-cr ${f.cr>=c.cr?'':'bad'}">${ico('cr')}${c.cr}</span><span class="rcost rcost-ore ${p.ore>=c.ore?'':'bad'}">${ico('ore')}${c.ore}</span>${c.cry?`<span class="rcost rcost-cry ${(f.cry||0)>=c.cry?'':'bad'}">${ico('cry')}${c.cry}</span>`:''}<small>mant. ${upk.toFixed(1)} cr/t</small><em>${act}</em></span>`:`<span class="shp"><small>${why}</small></span>`)+`</span></button>`}
// invasión: guarnición, desembarco y combate terrestre en el panel del planeta
function invHTML(p){if(p.owner<0||isGas(p))return '';const o=p.owner,vis=o===0||inR.has(p.id)||(p.gb&&p.gb.o===0);if(!vis&&!G.known[p.id])return '';
 const gar=garOf(p),mx=garMax(p);
 if(p.gb){const g=p.gb,mine=g.o===0,tot=Math.max(1,g.str+p.gar),odds=invOdds(g.str,p.gar*GAR_FORT);
  return `<div class="tech warb" style="margin-top:10px"><div class="th"><b>Combate terrestre · turno ${g.r+1}</b><span class="${(mine?odds==='desfavorable':odds!=='desfavorable')?'bad':'good'}">${mine?odds:o===0?'te invaden':odds}</span></div>
   <div class="gbar"><i style="width:${g.str/tot*100}%;background:${col(g.o)}"></i><i style="background:${col(o)}"></i></div>
   <div class="ml"><span>${mine?'Tus tropas':'Invasores ('+RC(g.o).n+')'} <b>${Math.round(g.str)}</b> <small>de ${Math.round(g.a0)}</small></span><span>Guarnición <b>${Math.round(p.gar)}</b>${o===0?'':' ('+RC(o).n+')'}</span></div>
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
  <p class="note" style="margin:4px 0 0">Pon tus naves de guerra en postura de <b>asedio</b> para bombardear la guarnición antes de desembarcar.</p>
  <div class="acts"><button class="pri" data-a="land" data-id="${p.id}" ${why?'disabled':''}>Desembarcar tropas${str?` <small>fuerza ${str} vs ${gar}</small>`:''}</button></div></div>`}
function planetHTML(p){
 const own=p.owner===0,k=G.known[p.id],o=own?0:k?k.o:null,pt=PTYPES[p.ptype]||PTYPES.continental;
 if(!own&&!k){
  return `<div class="hd">${planetSvg(p,60)}<div><h2>${p.name}</h2><p class="sub">${dot(-1)}Sistema sin explorar</p></div></div>${sysNavHTML(p)}${sendHTML(p)}
  <div class="tech" style="margin-top:12px"><b>Datos desconocidos</b><p class="note" style="margin:4px 0 0">El tipo de mundo, su habitabilidad, su veta de mineral y posibles rasgos permanecen ocultos hasta que entre en el alcance de tus sensores.</p><p class="note" style="margin:6px 0 0">Envía un <b>Explorador</b> (o activa su <i>Exploración automática</i>) para cartografiar este sector.</p></div>${orbitHTML(p)}`}
 if(!own){const ownerTxt=isGas(p)?'Gigante gaseoso · no habitable':o<0?'Sin colonizar':emp(o)+' · '+RC(o).n;
  return `<div class="hd">${planetSvg(p,60)}<div><h2>${p.name}</h2><p class="sub">${dot(o)}${ownerTxt}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}${featBadges(p)}${isGas(p)?`<div class="kv" style="margin-top:8px"><div><small>Habitabilidad</small><b class="bad">No habitable</b></div></div><p class="note">No se puede colonizar, pero sí reclamar con una estación orbital.${G.visited[p.id]&&p.dCry>0?` Rico en cristal (${fmt(p.dCry)}): una estación con módulo Colector extrae +${CRY_COL} por turno.`:''}${!G.visited[p.id]?' Sin visitar: puede esconder una anomalía.':''}</p>`:`${tempBar(p)}
  <div class="kv" style="margin-top:12px"><div><small>Población máx. para ti</small><b>${maxPop(p,0)}k</b></div><div><small>Veta de mineral</small><b>${fmt(p.dOre)}</b></div>${G.visited[p.id]&&p.dCry>0?`<div><small>Veta de cristal</small><b>${fmt(p.dCry)}</b></div>`:''}${k&&k.o>=0?`<div><small>Población</small><b>${k.pop}k</b></div><div><small>Defensas</small><b>${k.def}</b></div>`:''}</div>${k&&k.o>=0?invHTML(p):''}${besieged(p)&&inR.has(p.id)?'<p class="note bad">Bajo asedio: produce la mitad y pierde población.</p>':''}
  <p class="note">${inR.has(p.id)?'Bajo la vigilancia de tus sensores.':'Datos del turno '+k.t+'.'}${!G.visited[p.id]&&k.o<0?' Sin visitar: puede esconder rasgos o anomalías.':''}${k.o<0?' Lleva un colonizador con colonos para fundar una colonia.':''}</p>`}${staHTML(p)}${orbitHTML(p)}`}
 const g=growth(p)*100,mp=maxPop(p),st_=stab(p),stLbl=st_>=75?'Próspero (+10 % prod.)':st_>=40?'Estable':st_>=25?'Inestable (−20 % prod.)':'¡Disturbios! (−20 % prod.)',stCls=st_>=75?'good':st_<40?'bad':'';
 const head=(besieged(p)?'<p class="note bad" style="margin:0 0 8px">⚠ Bajo asedio: produce la mitad, pierde población y edificios. Envía naves de guerra para romperlo.</p>':'')+`<div class="hd">${planetSvg(p,60)}<div><h2>${p.name}<button class="renb" data-a="renp" data-id="${p.id}" title="Renombrar planeta">✎</button></h2><p class="sub">${pt.n}${p.spec?' · '+SPECS[p.spec].n.toLowerCase():''}${p.yard&&p.spec!=='astillero'?' · astillero':''}${p.terra?' · terraformando':''}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}`;
 const resumen=`${yields(p)}${featBadges(p)}${invHTML(p)}
 <div class="ml"><span>Población ${fmt(p.pop)}k de ${mp}k</span><span>${g>0?'+':''}${g.toFixed(1)} % por turno</span></div><div class="meter"><i style="width:${Math.min(100,p.pop/mp*100)}%"></i></div>
 <div class="ml" style="margin-top:8px"><span>Estabilidad <b>${st_} %</b></span><span class="${stCls}">${stLbl}</span></div><div class="meter"><i style="width:${st_}%;background:${st_>=75?'var(--ok)':st_<40?'var(--bad)':'var(--warn)'}"></i></div>
 ${tempBar(p)}
 <h3 id="taxh">Impuestos ${p.tax} %</h3><input type="range" min="0" max="30" value="${p.tax}" data-a="tax" aria-label="Impuestos"><p class="note" id="taxn" style="margin-top:2px">${taxNote(p)}</p>
 <div class="kv" style="margin-top:12px"><div><small>Mineral</small><b>${fmt(p.ore)}</b></div><div><small>Veta restante</small><b>${p.dOre>0?fmt(p.dOre):'Agotada (30 %)'}</b></div></div>
 ${p.dOre<=0&&p.mines>0?'<p class="note" style="margin:6px 0 0">Veta superficial agotada: tus minas siguen produciendo al <b>30 %</b> por extracción profunda y reciclaje.</p>':''}
 ${(()=>{const op=mktPrice('ore',false),cp=mktPrice('cry',false),oc=Math.round(ORE_LOT*op),cc=Math.round(10*cp);return `<div class="acts imp" style="margin-top:6px"><button data-a="buyore" title="Comprar en el mercado galáctico (${op} cr/u)" ${G.f[0].cr>=oc?'':'disabled'}>Importar ${rc('ore',ORE_LOT)}<small>${rc('cr',oc)}</small></button><button data-a="buycry" title="Comprar cristal en el mercado galáctico (${cp} cr/u)" ${G.f[0].cr>=cc?'':'disabled'}>Importar ${rc('cry',10)}<small>${rc('cr',cc)}</small></button></div>`})()}${p.dCry>0?`<p class="note" style="margin:6px 0 0">Veta de cristal: <b>${fmt(p.dCry)}</b>. Tus minas extraen un ${Math.round(CRY_MINE*100)} % de su producción en cristal.</p>`:''}
 ${tradeLine(p)}${orbitHTML(p)}`;
 const edif=`${specHTML(p)}<h3>Edificios</h3><div class="tiles">${tile(p,'mines','Minas','Extraen mineral')}${tile(p,'fac','Fábricas','Producen créditos')}${tile(p,'labs','Laboratorios','+1 de ciencia')}${tile(p,'def','Defensas','Protegen el planeta')}</div>${staHTML(p)}`;
 let ast=`<h3>Astillero${p.yard&&!canBuildHere(p)?` · límite alcanzado (${p.built|0}/${buildLim(p)} este turno)`:p.yard&&buildLim(p)>1?` · Megaastillero (${p.built|0}/2 este turno)`:''}</h3>`;
 if(!p.yard)ast+=`<div class="tile"><b>Construir astillero</b><small>Permite botar una nave por turno. Sin astillero no puedes construir ni mejorar naves aquí. · ${costH(COST.yard,p)}</small><div class="btns"><button data-a="yard" ${canAfford(p,COST.yard)?'':'disabled'}>Construir</button></div></div>`;
 else{const q=p.queue||[],qFull=q.length>=8,fcr=G.f[0].cr;
  ast+=`<p class="note" style="margin:0 0 8px">Tienes <b>${rc('cr',fmt(fcr))}</b> y <b>${rc('ore',fmt(p.ore))}</b> en este planeta. El mantenimiento solo se paga por las naves que superen tu capacidad naval (${navCap(0)}); las estaciones pagan siempre.</p>${(()=>{const tp=(G.f[0].tpls||[]);return `<h3>Tus plantillas</h3>${tp.length?`<div class="shl">${tp.map(t=>shipCard(p,t.h+'@'+t.id,q,qFull)).join('')}</div>`:'<p class="note">Aún no tienes plantillas de naves de guerra.</p>'}<div class="acts" style="margin:6px 0 4px"><button data-v="dsg">Abrir el diseñador de naves (${kn('dsg')})</button></div><h3>Diseños estándar</h3>`})()}<div class="shl">${BUILDABLE.map(id=>shipCard(p,id,q,qFull)).join('')}</div>`;
  if(p.lastShip&&unl(0,p.lastShip))ast+=`<div class="acts" style="margin-top:8px"><button data-a="qrep" ${qFull&&(!canBuildHere(p)||!canAfford(p,shipCost(p,p.lastShip)))?'disabled':''}>Repetir último (${escH(kName(0,p.lastShip))})</button>${q.length>1?'<button data-a="qclr">Vaciar cola</button>':''}</div>`;
  if(q.length)ast+=`<h3>Cola de construcción (${q.length}/8)</h3><div class="qlist">${q.map((k,i)=>{const c=shipCost(p,k);return `<div class="qi"><span><small style="color:var(--dim)">#${i+1}</small>${shipSvg(kType(k),col(0),18)}<b>${escH(kName(0,k))}</b> <small style="color:var(--dim)">${rc('cr',c.cr)}${rc('ore',c.ore)}${c.cry?rc('cry',c.cry):''}</small></span><button data-a="qdel" data-i="${i}" aria-label="Quitar de la cola">×</button></div>`}).join('')}</div>`}
 const mas=surfHTML(p)+excHTML(p)+terraHTML(p)+megaHTML(p)+gateHTML(p);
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
const shKey=s=>s.ds&&s.ds.tid!=null&&tplOf(s.owner,s.ds.tid)?s.type+'@'+s.ds.tid:s.type;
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
const cCost=k=>{const c=COMP[k].c;if(!c)return 'sin coste extra';return ['cr','ore','cry'].filter(x=>c[x]).map(x=>'+'+c[x]+' '+({cr:'cr',ore:'min',cry:'cristal'})[x]).join(' · ')+' por ranura'};
// barra de estadística con marca del diseño estándar
function sBar(lbl,v,b,mx,ic){const pct=Math.min(100,v/mx*100),bp=Math.min(100,b/mx*100),dv=v-b;
 return `<div class="sbar"><div class="sl"><span>${ic} ${lbl}</span><b>${v}${dv?` <small class="${dv>0?'good':'bad'}">${dv>0?'+':''}${dv}</small>`:''}</b></div><div class="st"><i style="width:${pct}%"></i><em style="left:${bp}%" title="Estándar: ${b}"></em></div></div>`}
function dsgHTML(){const f=G.f[0],tp=f.tpls||[],hp=homeP()||myP()[0],hulls=Object.keys(HULLS);
 let h=`<div class="dsgh"><div><h2>Diseñador de naves</h2><p class="sub">Plantillas de naves de guerra · ${tp.length}/${DSG_MAX}</p></div></div>`;
 if(!DSG){
  h+=`<p class="note" style="margin:0 0 12px">Elige un casco y equipa sus ranuras: las <b class="kw">armas</b> deciden el daño y su tipo, las <b class="kd">defensas</b> el casco y qué armas resisten, y los <b class="ka">auxiliares</b> dan ventajas especiales. Tus plantillas aparecen en el Astillero de cada planeta.</p>`;
  h+=`<div class="tplg">${tp.map(t=>{const s=st(t.h,0,null,t),ok=unl(0,t.h+'@'+t.id),mx=st('aco',0).atk*1.5;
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
 h+=`<div class="dsge">
  <input class="dsgn" type="text" maxlength="28" value="${escH(d.n)}" data-dsn="1" aria-label="Nombre de la plantilla" placeholder="Nombre de la plantilla">
  <div class="hullt">${hulls.map(k=>`<button data-a="dsghull" data-k="${k}" aria-pressed="${d.h===k}" ${unl(0,k)?'':'disabled'} title="${unl(0,k)?T[k].n:'Requiere '+reqTxt(k)}">${shipSvg(k,d.h===k?col(0):unl(0,k)?'#8fb0c4':'#56607a',26)}<small>${T[k].n}</small></button>`).join('')}</div>
  <div class="bp"><div class="bpr"><span class="bpl kw">Armas</span>${d.w.map((_,i)=>sock('w',i)).join('')}</div>
   <div class="bps">${shipSvg(d.h,col(0),d.h==='aco'?150:d.h==='des'?138:d.h==='cru'?126:104)}<div class="bpa"><span class="bpl ka">Aux.</span>${d.a.map((_,i)=>sock('a',i)).join('')}</div></div>
   <div class="bpr"><span class="bpl kd">Defensas</span>${d.d.map((_,i)=>sock('d',i)).join('')}</div></div>
  <div class="cpk"><div class="cph"><b>${SLOTN[sk]} ${si+1}</b><small>elige un componente</small></div><div class="cpg">
   ${sk==='a'?`<button class="cpc${!cur?' on':''}" data-a="dsgpick" data-k=""><span class="cpi ka">∅</span><b>Vacía</b><small>Sin efecto ni coste.</small></button>`:''}
   ${Object.entries(COMP).filter(([,x])=>x.s===sk).map(([k,x])=>{const ok=compOk(0,k);return `<button class="cpc${cur===k?' on':''}" data-a="dsgpick" data-k="${k}" ${ok?'':'disabled'}><span class="cpi k${sk}">${cico(k,18)}</span><b>${x.n}</b><small>${ok?x.d:'Requiere '+reqC(k)}</small><em>${cCost(k)}</em></button>`}).join('')}</div></div>
  <div class="dstat">${sBar('Daño',s.atk,s0.atk,mxS.atk,'⚔')}${sBar('Casco',s.hp,s0.hp,mxS.hp,'♥')}${sBar('Velocidad',s.spd,s0.spd,mxS.spd,'➤')}${sBar('Sensores',s.scan,s0.scan,mxS.scan,'◎')}</div>
  <div class="affr"><small>Contra</small>${['escudo','blindaje','punto','placas'].map(x=>{const m=mixMult(wm,{[x]:1}),p=Math.round((m-1)*100);return `<span class="aff ${p>3?'good':p<-3?'bad':''}">${cico(x,13)}${COMP[x].n.split(' ')[0]} <b>${p>0?'+':''}${p} %</b></span>`}).join('')}</div>
  <div class="dcost"><span><small>Coste</small><b>${rc('cr',c.cr)}${rc('ore',c.ore)}${c.cry?rc('cry',c.cry):''}</b></span><span><small>Frente al estándar</small><b class="${c.cr>c0.cr?'warn':''}">${c.cr-c0.cr>0?rc('cr','+'+(c.cr-c0.cr)):'igual'}${c.ore-c0.ore>0?rc('ore','+'+(c.ore-c0.ore)):''}${c.cry-c0.cry>0?rc('cry','+'+(c.cry-c0.cry)):''}</b></span>${(d.a||[]).includes('nano')?'<span><small>Especial</small><b class="good">Se repara sola</b></span>':''}</div>
  <div class="acts"><button class="pri" data-a="dsgsave">${d.id!=null?'Guardar cambios':'Crear plantilla'}</button><button data-a="dsgcancel">Cancelar</button></div></div>`;
 return h}
function shipHead(type,c,title,sub,tags){return `<div class="hd"><div style="width:56px;height:56px;display:grid;place-items:center;background:var(--pan2);border-radius:12px;flex:none">${shipSvg(type,c,44)}</div><div><h2>${title}</h2><p class="sub">${sub}</p><p class="rolel">${tags!=null?tags:`${ctag(type)}<span style="color:${ROLEC[roleOf(type)]}">${ROLEN[roleOf(type)]} · ${T[type].n}</span>`}</p></div></div>`}
function upgGains(s){const x=shSt(s),nd=dsOld(s)?tplOf(s.owner,s.ds.tid):s.ds,nx=st(s.type,s.owner,null,nd),g=[];if(dsOld(s))g.push('nuevo diseño «'+escH(nd.n)+'»');
 if(nx.hp>s.mhp)g.push(`casco ${s.mhp}→${nx.hp}`);
 if(T[s.type].atk&&nx.atk>x.atk)g.push(`ataque ${x.atk}→${nx.atk}`);
 if(nx.spd>x.spd)g.push(`vel. ${x.spd}→${nx.spd}`);
 return g.join(' · ')||'motores más eficientes'}
/* transferencia nave ⇄ planeta: tú eliges cuánto cargas, cuánto descargas y con cuántos colonos fundas una colonia */
const XF={},xf=s=>XF[s.id]||(XF[s.id]={});
const xfMax=(s,p,k)=>{const c=s.cargo,o=k==='pop'?c.ore:c.pop;return Math.floor(Math.max(c[k],Math.min(T[s.type].cargo-o,c[k]+(k==='pop'?Math.max(0,p.pop-5):p.ore))))};
const xfCol=s=>{const mx=s.cargo.pop;return[Math.min(COL_MIN,mx),mx]};
function xvText(k,v,s,p){const c=s.cargo;
 if(k==='col')return `Desembarcan <b>${v}k</b> · quedan a bordo ${c.pop-v}k`;
 if(k==='coo')return `Desembarcan <b>${v}</b> de mineral`;
 const u=k==='pop'?'k':'',pl=Math.floor(k==='pop'?p.pop:p.ore);return `Nave <b>${v}${u}</b> · Planeta ${Math.floor(pl-(v-c[k]))}${u}`}
function xferHTML(s,p){const c=s.cargo,x=xf(s),pre=(k,lbl)=>`<div class="xp">${[[lbl,0],['25 %',.25],['50 %',.5],['Todo',1]].map(([n,f])=>`<button data-a="xset" data-k="${k}" data-f="${f}">${n}</button>`).join('')}</div>`;
 if(isGas(p))return '<p class="note">Gigante gaseoso: no habitable.</p>';
 if(p.owner===0){let h='<h3>Transferencia nave ⇄ planeta</h3><div class="xfer">';
  for(const k of ['pop','ore']){const M=xfMax(s,p,k),v=Math.min(M,x[k]!=null?x[k]:c[k]);
   h+=`<div class="xr"><b>${k==='pop'?'Colonos':'Mineral'} a bordo</b><span id="xv-${k}">${xvText(k,v,s,p)}</span></div><input type="range" min="0" max="${M}" value="${v}" data-xf="${k}" aria-label="${k==='pop'?'Colonos':'Mineral'} a bordo">${pre(k,'Vaciar')}`}
  return h+'<div class="acts"><button class="pri" data-a="xfer">Aplicar transferencia</button></div><small class="note">El deslizador es la cantidad que quedará a bordo. Un planeta conserva siempre 5k de población.</small></div>'}
 if(p.owner<0){const [mn,mx]=xfCol(s),v=Math.max(mn,Math.min(mx,x.col!=null?x.col:mx)),vo=Math.min(c.ore,x.coo!=null?x.coo:c.ore),ok=c.pop>0;
  let h=`<h3>Fundar colonia en ${p.name}</h3><div class="xfer">`;
  if(!ok)return h+'<p class="note">Necesitas colonos a bordo para fundar una colonia.</p></div>';
  h+=`<div class="xr"><b>Colonos</b><span id="xv-col">${xvText('col',v,s,p)}</span></div><input type="range" min="${mn}" max="${mx}" value="${v}" data-xf="col" aria-label="Colonos que desembarcan">${pre('col','Mín.')}`;
  if(c.ore)h+=`<div class="xr"><b>Mineral</b><span id="xv-coo">${xvText('coo',vo,s,p)}</span></div><input type="range" min="0" max="${c.ore}" value="${vo}" data-xf="coo" aria-label="Mineral que desembarca">${pre('coo','Nada')}`;
  return h+`<div class="acts"><button class="pri" data-a="un">Colonizar con ${v}k</button></div><small class="note">Mínimo ${COL_MIN}k para fundar. Los colonos que no desembarques siguen a bordo para otra colonia. Habitabilidad aquí: ${Math.round(hab(p,0)*100)} % (máx. ${maxPop(p,0)}k).</small></div>`}
 return '<p class="note">Este mundo pertenece a otro imperio.</p>'}
function shipHTML(s){
 const t=T[s.type],x=shSt(s),here=s.at!=null?P(s.at):null,sy=shSys(s),where=here?'en órbita de '+here.name:sy!=null?'en el sistema '+SY(sy).name:'en el hiperespacio'+(s.hop!=null?' hacia '+SY(s.hop).name:'');
 if(s.owner!==0)return shipHead(s.type,col(s.owner),t.n,`${emp(s.owner)} · ${where}`)+`<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Ataque</small><b>${x.atk}</b></div><div><small>Velocidad</small><b>${x.spd}</b></div></div>`;
 let h=shipHead(s.type,col(0),`${s.name}<button class="renb" data-a="rens" data-id="${s.id}" title="Renombrar nave">✎</button>`,`${t.n}${t.atk?' · '+RANKS[rankOf(s)].n.toLowerCase():''} · ${where}`)+`<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Velocidad</small><b>${x.spd} al/turno</b></div><div><small>${t.atk?'Ataque':'Sensores'}</small><b>${t.atk?x.atk:x.scan}</b></div></div>`;
 if(s.dest!=null){const d=P(s.dest);h+=`<p class="res" style="margin-top:12px">${s.auto?'Exploración automática · ':''}Rumbo a ${d.name} · llega en ${etaS(s)} turno(s)</p>`}
 else h+=`<p class="note">${s.auto?'Exploración automática activa: busca planetas sin visitar de forma autónoma.':s.hold?'En guardia: no aparece en los avisos. ':'Toca un planeta en el mapa para enviarla'+(matchMedia('(pointer:fine)').matches?' o haz clic derecho sobre él':'')+'.'}</p>`;
 if(isWarHull(s.type))h+=`<p class="note dsl">${s.ds?`Diseño <b>${escH(s.ds.n)}</b>${dsOld(s)?' <span class="good">(hay una versión nueva: modernízala en un astillero)</span>':''}: ${dsTxt(s.ds)}`:`Diseño estándar: ${dsTxt(stdDesign(0,s.type))} (sigue tu doctrina táctica)`}. <button class="lnk" data-v="dsg">Diseñador</button></p>`;
 if(s.type==='tro')h+='<p class="note dsl">Transporte de tropas: no combate. Llévalo a un planeta enemigo sin defensas orbitales y pulsa «Desembarcar tropas» en su panel.</p>';
 if(t.atk)h+=fleetCtl([s]);
 const hasY=myP().some(p=>p.yard);
 h+=`<div class="acts">${s.dest!=null?'<button data-a="cancel">Detener</button>':''}${s.type==='exp'?`<button data-a="autoexp" class="${s.auto?'pri':''}">${s.auto?'Detener exploración':'Exploración automática'}</button>`:''}<button data-a="hold">${s.hold?'Quitar guardia':'Mantener posición'}</button>${t.atk&&hasY?`<button data-a="reinf" data-k="${shKey(s)}" title="Encarga una nave igual en tu astillero más cercano">Reforzar (+1 ${escH(kName(0,shKey(s)))})</button>`:''}</div>`;
 if(upgradeDiff(s)>0){const gains=upgGains(s);
  if(here&&here.owner===0&&here.yard){const uc=upgradeCost(s,here);h+=`<h3>Modernización</h3><div class="tile"><b>Mejorar en el astillero de ${here.name}</b><small>${gains} · ${costH(uc)}</small><div class="btns"><button class="pri" data-a="upg" ${canAfford(here,uc)?'':'disabled'}>Mejorar nave</button></div></div>`}
  else h+=`<p class="note">Mejora disponible (${gains}): llévala a un astillero propio para modernizarla.</p>`}
 if(t.cargo){const tot=s.cargo.pop+s.cargo.ore;h+=`<h3>Bodega ${tot}/${t.cargo} · colonos ${s.cargo.pop}k · mineral ${s.cargo.ore}</h3><div class="meter"><i style="width:${tot/t.cargo*100}%"></i></div>`+(here?xferHTML(s,here):'<p class="note">Carga y descarga en órbita de un planeta.</p>')}
 return h+outpostHTML(s.at)}
// postura, veteranía y almirante de una nave o flota propia
// botón de puesto avanzado cuando tus naves orbitan un sistema libre sin estación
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
 const comp=Object.entries(ss.reduce((m,s)=>(m[s.type]=(m[s.type]||0)+1,m),{})).sort((a,b)=>T[b[0]].hp-T[a[0]].hp).map(([k,n])=>`<span class="cmp">${shipSvg(k,col(o),16)}${ctag(k)}${n}× ${T[k].n}</span>`).join('');
 let h=shipHead(best.type,col(o),`Flota de ${ss.length} naves`,(own?'':emp(o)+' · ')+at)+`<div class="cmps">${comp}</div>`+`<div class="kv"><div><small>Velocidad de flota</small><b>${spd} al/turno</b></div><div><small>Ataque total</small><b>${atk}</b></div><div><small>Casco</small><b>${hp}/${mhp}</b></div>${own?`<div><small>Mantenimiento si superas la capacidad</small><b>${fmt(ss.reduce((a,s)=>a+upkOf(s),0))} cr/t</b></div>`:''}</div>`;
 if(own){const mixed=ss.some(s=>T[s.type].atk)&&ss.some(s=>!T[s.type].atk);
  const upg=sameAt&&sameAt.owner===0&&sameAt.yard?ss.filter(s=>upgradeDiff(s)>0):[];
  const uc=upg.reduce((a,s)=>{const c=upgradeCost(s,sameAt);return{cr:a.cr+c.cr,ore:a.ore+c.ore}},{cr:0,ore:0});
  const canAny=upg.some(s=>canAfford(sameAt,upgradeCost(s,sameAt)));
  const wClasses=[...new Set(ss.filter(s=>T[s.type].atk&&unl(0,shKey(s))).map(shKey))];
  const hasY=myP().some(p=>p.yard);
  h+=fleetCtl(ss)+`<p class="note">Toca un planeta para mover la flota: viajan juntas a la velocidad de la más lenta.</p><div class="acts">${ss.some(s=>s.dest!=null)?'<button data-a="cancel">Detener</button>':''}<button data-a="hold">${ss.every(s=>s.hold)?'Quitar guardia':'Mantener posición'}</button>${mixed?'<button data-a="war">Solo naves de guerra</button>':''}${upg.length?`<button class="pri" data-a="upgall" ${canAny?'':'disabled'}>Mejorar ${upg.length} nave${upg.length>1?'s':''} <small>${costH(uc)}</small></button>`:''}</div>`;
  if(hasY&&wClasses.length)h+=`<div class="acts" style="margin-top:6px">${wClasses.map(k=>`<button data-a="reinf" data-k="${k}" title="Pone en cola en el astillero más cercano">Reforzar +1 ${escH(kName(0,k))}</button>`).join('')}</div>`}
 return h+(own&&ss.every(x=>x.at===ss[0].at)?outpostHTML(ss[0].at):'')+`<h3>Naves</h3><div class="list">${ss.map(lrow).join('')}</div>`}
let plSort={k:'pop',dir:-1};
const PLCOLS=[['pop','Pob.'],['hab','Hab.'],['inc','Cr'],['sci','Ciencia'],['mine','Min.'],['name','Nombre']];
function sortPlanets(list){const k=plSort.k,d=plSort.dir;
 const val=p=>k==='pop'?p.pop:k==='hab'?hab(p,0):k==='inc'?income(p):k==='sci'?research(p):k==='mine'?mineRate(p):p.name;
 return list.slice().sort((a,b)=>{const va=val(a),vb=val(b);return typeof va==='string'?va.localeCompare(vb,'es')*d:(va-vb)*d})}
function empHTML(){const mine=myP(),tot=k=>mine.reduce((a,p)=>a+p[k],0),r=RC(0),sorted=sortPlanets(mine);
 return `<div class="hd">${portrait(G.f[0].race,68)}<div><h2>${r.emp}</h2><p class="sub">${r.n} · clima ideal ${r.temp}° (±${tolr(0)}°)</p></div></div><p class="note" style="margin:0 0 12px">${traits(r)}</p>
 <div class="kv"><div><small>Población</small><b>${fmt(tot('pop'))}k</b></div><div><small>Ingresos</small><b>${fmt(mine.reduce((a,p)=>a+income(p),0))} cr/turno</b></div><div><small>Investigación</small><b>${fmt(rpOf(0))}/turno</b></div><div><small>Naves</small><b>${myS().length}</b></div></div>
 <p class="note">Galaxia ${(SIZES[G.opt.size]||SIZES.m).n.toLowerCase()} · ${(SHAPES[G.opt.shape]||'Disco').toLowerCase()} · ${G.planets.length} planetas · dificultad ${DF().n.toLowerCase()}${G.opt.seed?` · semilla <b>${G.opt.seed}</b>`:''}</p>
 <h3>Censo galáctico · planetas por imperio</h3>${G.f.map(f=>{const n=G.planets.filter(p=>p.owner===f.id).length;return `<div class="bar"><span>${dot(f.id)}${emp(f.id)}</span><span class="track"><i style="width:${n/G.planets.length*100}%;background:${col(f.id)}"></i></span><b>${n}</b></div>`}).join('')}
 <h3>Tus planetas (${mine.length})</h3>
 <div class="sortb">${PLCOLS.map(([k,n])=>`<button data-sort="${k}" aria-pressed="${plSort.k===k}">${n}${plSort.k===k?(plSort.dir<0?' ↓':' ↑'):''}</button>`).join('')}</div>
 <div class="list">${sorted.map(p=>{const hb=Math.round(hab(p,0)*100);return `<button class="plrow" data-sp="${p.id}"><span class="pn">${p.spec?`<span class="sdot" style="background:${SPECS[p.spec].col}" title="${SPECS[p.spec].n}"></span>`:''}<b>${p.name}</b><small style="color:var(--dim)">${PTYPES[p.ptype].n}${p.yard?' · ast.':''}${p.terra?' · terr.':''}</small></span><small class="${hb>=60?'good':hb<25?'bad':'warn'}">${hb}%</small><span class="ps"><span>${fmt(p.pop)}/${maxPop(p)}k</span>${rc('cr','+'+income(p).toFixed(0))}${rc('sci','+'+research(p).toFixed(0))}${rc('ore','+'+mineRate(p).toFixed(0))}</span></button>`}).join('')}</div>`}
function gateHTML(p){if(!G.opt.vic.sci||!p.yard)return '';const f=G.f[0];
 if(f.gate)return f.gate.p===p.id?`<h3>Puerta Estelar</h3><p class="res">En construcción: se abrirá en ${f.gate.left} turno${f.gate.left>1?'s':''}. Si pierdes ${p.name}, se pierde el proyecto.</p>`:'';
 const lv=techSum(0),ok=lv>=TECH_MAX();
 return `<h3>Puerta Estelar · victoria científica</h3><div class="tile"><b>Megaproyecto: Puerta Estelar</b><small>${ok?`${costH(GATE)} · ${GATE.t} turnos. Al terminarla ganas la partida, pero los rivales lo sabrán.`:`Requiere completar las tres ramas de ciencia (${lv}/${TECH_MAX()} niveles).`}</small><div class="btns"><button data-a="gate" ${ok&&canAfford(p,GATE)?'':'disabled'}>Iniciar la construcción</button></div></div>`}
function vicHTML(){const V=G.opt.vic,r=ranking(),max=Math.max(1,...r.map(x=>x.s)),me=score(0),riv=rivals().filter(i=>G.f[i].alive);
 const meter=(v,g)=>`<div class="meter"><i style="width:${Math.min(100,v/g*100)}%"></i></div>`;
 const bestBy=fn=>riv.map(i=>({i,v:fn(i)})).sort((a,b)=>b.v-a.v)[0];
 let h=`<h2>Victoria</h2><p class="sub" style="margin-bottom:6px">${V.score?`Turno ${G.turn} de ${G.opt.limit} · quedan ${Math.max(0,G.opt.limit-G.turn+1)}`:`Turno ${G.turn} · sin límite de turnos`}</p>
 <div class="acts" style="margin:8px 0 2px"><button data-a="stats">Gráficas de la partida</button></div>
 <h3>Puntuación de la galaxia</h3>${r.map(x=>`<div class="bar scb"><span>${dot(x.o===0||G.dip[x.o].met?x.o:-1)}${x.o===0?'<b>Tú</b>':G.dip[x.o].met?RC(x.o).emp:'Imperio desconocido'}</span><span class="track"><i style="width:${x.s/max*100}%;background:${x.o===0||G.dip[x.o].met?col(x.o):'#56607a'}"></i></span><b>${fmt(x.s)}</b></div>`).join('')}
 <div class="kv" style="margin-top:10px;grid-template-columns:repeat(auto-fill,minmax(88px,1fr))">${[['Planetas',me.pl],['Población',me.pop],['Ciencia',me.sci],['Flota',me.fl],['Economía',me.eco],['Reliquias',me.rel],['Amenazas',me.thr],['Socios',me.soc],['Vasallos',me.vas||0],['Objetivos',me.mis]].map(([n,v])=>`<div><small>${n}</small><b>${fmt(v)}</b></div>`).join('')}</div>
 <p class="note">10 por planeta, 1 por cada 10k habitantes, 18 por nivel de ciencia, la fuerza de tu flota, la mitad de tus ingresos por turno, 40 por reliquia, 10 por nave de la Crisis o leviatán abatido, el 10 % de la puntuación de tus socios (acuerdos comerciales en paz), el 25 % de la de tus vasallos y 5 por objetivo cumplido.</p>
 <h3>Formas de ganar activas</h3>`;
 const card=(k,body)=>`<div class="tech"><div class="th"><b>${VIC[k].n}</b></div><p class="note" style="margin:2px 0 8px">${VIC[k].d}</p>${body}</div>`;
 if(V.conq){const n=G.f.length-1,el=n-riv.length;h+=card('conq',`<div class="ml"><span>Rivales eliminados</span><span>${el} de ${n}</span></div>${meter(el,n)}`)}
 if(V.dom){const need=domNeed(),pc=o=>G.planets.filter(p=>p.owner===o).length,mine=pc(0),b=bestBy(pc);h+=card('dom',`<div class="ml"><span>Tus planetas</span><span>${mine} de ${need}</span></div>${meter(mine,need)}${b?`<p class="note${b.v>=need*.75?' bad':''}">Rival más extendido: ${nameOf(b.i)}, con ${b.v} planetas.</p>`:''}`)}
 if(V.sci){const f=G.f[0],lv=techSum(0),b=bestBy(techSum),rg=riv.filter(i=>G.f[i].gate);
  h+=card('sci',`${f.gate?`<p class="res">Tu Puerta Estelar en ${P(f.gate.p).name} se abrirá en ${f.gate.left} turno${f.gate.left>1?'s':''}.</p>`:`<div class="ml"><span>Niveles de ciencia</span><span>${lv} de ${TECH_MAX()}</span></div>${meter(lv,TECH_MAX())}${lv>=TECH_MAX()?'<p class="note good">Ya puedes iniciar la Puerta Estelar en cualquiera de tus astilleros.</p>':''}`}
  ${rg.map(i=>`<p class="note bad">${NameOf(i)} construye una Puerta Estelar en ${P(G.f[i].gate.p).name}: se abrirá en ${G.f[i].gate.left} turnos.</p>`).join('')}${b&&!rg.length?`<p class="note">Rival más avanzado: ${nameOf(b.i)}, con ${b.v} niveles.</p>`:''}`)}
 if(V.dip){const yes=(c,t)=>`<span class="${c?'good':'bad'}">${c?'✓':'✗'} ${t}</span>`;
  h+=card('dip',`<div class="ml"><span>Turnos de armonía</span><span>${G.vic.dip} de ${DIPT}</span></div>${meter(G.vic.dip,DIPT)}<p class="note">La opinión tiende a volver a su nivel natural: el comercio y los regalos la mantienen alta.</p><div class="list" style="margin-top:8px">${riv.map(i=>{const c=dipCond(i);return `<div class="dipc"><b>${G.dip[i].met?RC(i).emp:'Imperio desconocido'}</b><small>${yes(c.met,'contacto')} ${yes(c.paz,'paz')} ${yes(c.trade,'comercio')} ${yes(c.op,'opinión amistosa')}</small></div>`}).join('')}</div>`)}
 if(V.eco){const g=ecoGoal(),c=G.f[0].cr;h+=card('eco',`<div class="ml"><span>Créditos acumulados</span><span>${fmt(c)} de ${fmt(g)}</span></div>${meter(c,g)}`)}
 if(V.score){const i=r.findIndex(x=>x.o===0);h+=card('score',`<div class="ml"><span>Tu puesto</span><span>${i+1}.º de ${r.length}</span></div>${meter(G.turn,G.opt.limit)}<p class="note">${i===0?'Vas en cabeza.':`Te faltan ${fmt(r[0].s-r[i].s)} puntos para alcanzar a ${nameOf(r[0].o)}.`}</p>`)}
 return h}
function sciHTML(){const f=G.f[0],rp=rpOf(0);
 let h=`<h2>Ciencia</h2><p class="sub">+${fmt(rp)} puntos por turno · ${fmt(f.rp)} en reserva</p>${f.res?'':'<p class="note bad">No hay ninguna investigación en curso: elige una rama.</p>'}<div style="height:12px"></div>`;
 h+=Object.entries(TECH).map(([k,t])=>{const l=f.tech[k],c=tcost(l),cur=f.res===k;
  return `<div class="tech tcl${cur?' on':''}" style="--tc:${TC[k]}"><div class="th"><b>${sico(k)}${t.n}</b><span>nivel ${l} de ${MAXL}</span></div><div class="pips">${Array.from({length:MAXL},(_,i)=>`<i class="${i<l?'f':''}"></i>`).join('')}</div><p class="note" style="margin:0 0 8px">${t.d}</p>${l>=MAXL?'<p class="note good">Rama completada.</p>':`${cur?`<div class="meter"><i style="width:${Math.min(100,f.rp/c*100)}%"></i></div>`:''}<div class="th"><small style="color:var(--dim)">Nivel ${l+1}: ${c} puntos${rp>0?' · '+Math.max(1,Math.ceil((c-f.rp)/rp))+' turno(s)':''}</small><span class="btns2"><button data-a="res" data-k="${k}" class="${cur?'':'pri'}" ${cur?'disabled':''}>${cur?'En curso':'Investigar ya'}</button>${!cur&&f.res?`<button data-a="rq" data-k="${k}" aria-pressed="${(f.rq||[]).includes(k)}" title="Se investigará automáticamente al terminar la rama actual">${(f.rq||[]).includes(k)?'En cola #'+((f.rq||[]).indexOf(k)+1):'+ Cola'}</button>`:''}</span></div>`}</div>`}).join('');
 const lo=loadoutOf(0);
 h+=`<h3>Doctrina táctica de flotas</h3><div class="tech"><p class="note" style="margin:0 0 8px">Adapta el armamento y la defensa de tus flotas para contrarrestar a tus rivales o a la Crisis.</p>
 <div class="ml"><span>Armamento principal</span><span style="color:var(--ac)">${LOAD_W[lo.w].n}</span></div>
 <div class="seg tac" style="margin:4px 0 6px">${Object.entries(LOAD_W).map(([k,v])=>`<button data-a="low" data-k="${k}" aria-pressed="${lo.w===k}">${v.n}</button>`).join('')}</div>
 <p class="note" style="margin:0 0 10px">${LOAD_W[lo.w].d}</p>
 <div class="ml"><span>Defensa principal</span><span style="color:var(--ac)">${LOAD_D[lo.d].n}</span></div>
 <div class="seg tac" style="margin:4px 0 6px">${Object.entries(LOAD_D).map(([k,v])=>`<button data-a="lod" data-k="${k}" aria-pressed="${lo.d===k}">${v.n}</button>`).join('')}</div>
 <p class="note" style="margin:0">${LOAD_D[lo.d].d}</p></div>`;
 return h+`<h3>Diseños de nave</h3><div class="list">${BUILDABLE.map(k=>{const t=T[k],s=st(k,0),u=unl(0,k);return `<div class="lr" style="border-bottom:1px solid var(--line)"><span style="display:flex;align-items:center;gap:8px">${shipSvg(k,u?col(0):'#56607a',22)}<b>${t.n}</b></span><small>${u?`vel. ${s.spd} · casco ${s.hp}${t.atk?' · ataque '+s.atk:''}`:'Requiere '+reqTxt(k)}</small></div>`}).join('')}</div>`}
const TC={fis:'#4fb8ff',ing:'#ff9340',bio:'#7be08f'};
let plTab='res',confirmWar=0,dipTab='emp',logTab='sit',docTab='doc';
function docHTML(){const f=G.f[0],ds=f.doc||[],n=ds.length,cost=docCost(n),cr=cohRate(0),eds=f.edicts||[],rels=f.relics||[];
 let h=`<h2>Doctrinas y gobierno</h2><p class="sub">Cohesión: <b>${fmt(f.coh||0)}</b> (${cr>=0?'+':''}${cr.toFixed(1)}/t) · ${n}/12 rasgos</p>
 <div class="tabs"><button data-doctab="doc" aria-pressed="${docTab==='doc'}">Doctrinas</button><button data-doctab="ed" aria-pressed="${docTab==='ed'}">Edictos${eds.length?' ('+eds.length+')':''}</button><button data-doctab="rel" aria-pressed="${docTab==='rel'}">Reliquias${rels.length?' ('+rels.length+')':''}</button></div>`;
 if(docTab==='ed'){
  h+=`<p class="note" style="margin:0 0 10px">Activar un edicto cuesta <b>${EDICT_ACT} cohesión</b> y mantiene un coste por turno. Si tu cohesión llega a 0, los edictos se suspenden.</p>`;
  return h+Object.entries(EDICTS).map(([k,e])=>{const on=eds.includes(k),ok=on||(f.coh||0)>=EDICT_ACT;
   return `<div class="tech${on?' on':''}"><div class="th"><b>${e.n}</b><button class="${on?'danger':'pri'}" data-a="edict" data-k="${k}" ${ok?'':'disabled'}>${on?'Desactivar':'Activar ('+EDICT_ACT+')'}</button></div><p class="note" style="margin:4px 0 0">${e.d}</p></div>`}).join('')}
 if(docTab==='rel'){
  if(!rels.length)return h+`<div class="tech"><b>Sin reliquias todavía</b><p class="note" style="margin:4px 0 0">Excava planetas propios con <b>Ruinas antiguas</b> o <b>Mundo hogar abandonado</b> (o derrota a la Crisis Galáctica) para conseguir Reliquias permanentes.</p></div>`;
  return h+rels.map(k=>{const r=RELICS[k];return `<div class="tech on" style="border-color:${r.col}"><div class="th"><b style="color:${r.col}">${r.n}</b><span class="good">Pasiva</span></div><p class="note" style="margin:4px 0 0">${r.d}</p></div>`}).join('')}
 if(n<12)h+=`<div class="ml" style="margin-top:4px"><span>Siguiente rasgo: ${fmt(cost)} cohesión</span><span>${Math.min(100,Math.round((f.coh||0)/cost*100))} %</span></div><div class="meter"><i style="width:${Math.min(100,(f.coh||0)/cost*100)}%"></i></div>`;
 h+=`<h3>Senda de Ascensión</h3>`;
 if(f.asc){const a=ASCENSIONS[f.asc];h+=`<div class="tech on" style="border-color:${a.col}"><div class="th"><b style="color:${a.col}">${a.n}</b><span class="good">Activa</span></div><p class="note" style="margin:4px 0 0">${a.d}</p></div>`}
 else if(canAscend(0)){h+=`<p class="note good" style="margin:0 0 8px">¡Elige una Senda de Ascensión permanente para tu imperio!</p>`+Object.entries(ASCENSIONS).map(([k,a])=>`<div class="tech" style="border-color:${a.col}"><div class="th"><b style="color:${a.col}">${a.n}</b><button class="pri" data-a="asc" data-k="${k}">Elegir</button></div><p class="note" style="margin:4px 0 0">${a.d}</p></div>`).join('')}
 else h+=`<p class="note" style="margin:0 0 10px">Adopta ${ASC_NEED} rasgos de doctrina (${n}/${ASC_NEED}) para desbloquear una Senda de Ascensión única.</p>`;
 h+=`<h3>Árboles de doctrina</h3>`+Object.entries(DOCTRINES).map(([tr,D])=>`<div class="tech"><div class="th"><b style="color:${D.col}">${D.n}</b><span>${D.perks.filter(x=>ds.includes(x.k)).length}/3</span></div>${D.perks.map((pk,i)=>{const got=ds.includes(pk.k),ok=canPickPerk(0,tr,i);return `<div class="perk${got?' got':''}"><div><b>${pk.n}</b><small>${pk.d}</small></div>${got?'<span class="good">✓</span>':`<button class="${ok?'pri':''}" data-a="perk" data-tr="${tr}" data-i="${i}" ${ok?'':'disabled'}>${ok?'Adoptar':fmt(cost)}</button>`}</div>`}).join('')}</div>`).join('');
 return h}
function councilHTML(){const c=G.council||{founded:false,laws:[],vote:null,next:20};
 if(!c.founded)return `<div class="tech"><b>Consejo Galáctico aún no fundado</b><p class="note">Se constituirá automáticamente en cuanto establezcas contacto diplomático con otros imperios.</p></div>`;
 const ws=G.f.filter(f=>f.alive).map(f=>({o:f.id,w:dipWeight(f.id)})).sort((a,b)=>b.w-a.w),mx=Math.max(1,...ws.map(x=>x.w));
 let h=`<div class="kv" style="margin-bottom:10px"><div><small>Tu peso diplomático</small><b>${fmt(dipWeight(0))}</b></div><div><small>Leyes vigentes</small><b>${c.laws.length} de ${Object.keys(LAWS).length}</b></div></div>`;
 if(c.vote){const v=c.vote,L=LAWS[v.law],t=councilTally(v),mv=v.votes[0];
  h+=`<div class="tech on"><div class="th"><b>${v.repeal?'Derogar':'Aprobar'}: ${L.n}</b><span class="warn">${v.left} t</span></div><p class="note" style="margin:4px 0 8px">${L.d}</p>
  <div class="ml"><span class="good">A favor: ${fmt(t.yes)}</span><span class="bad">En contra: ${fmt(t.no)}</span><span>Abst.: ${fmt(t.abs)}</span></div>
  <div class="meter"><i style="width:${t.yes+t.no?t.yes/(t.yes+t.no)*100:50}%;background:${t.yes>t.no?'var(--ok)':'var(--bad)'}"></i></div>
  <div class="acts"><button data-a="cvote" data-k="yes" class="${mv==='yes'?'pri':''}">A favor</button><button data-a="cvote" data-k="no" class="${mv==='no'?'danger':''}">En contra</button><button data-a="cvote" data-k="abs" aria-pressed="${mv==='abs'}">Abstenerse</button></div></div>`}
 else h+=`<p class="note" style="margin:0 0 10px">Próxima sesión del Consejo en ${Math.max(1,c.next-G.turn)} turno(s).</p>`;
 h+=`<h3>Leyes galácticas activas</h3>`+(c.laws.length?c.laws.map(k=>`<div class="tech"><div class="th"><b>${LAWS[k].n}</b><span class="good">Vigente</span></div><p class="note" style="margin:4px 0 0">${LAWS[k].d}</p></div>`).join(''):'<p class="note">Ninguna ley aprobada todavía.</p>');
 h+=`<h3>Peso diplomático</h3>`+ws.map(x=>`<div class="bar scb"><span>${dot(x.o===0||G.dip[x.o].met?x.o:-1)}${x.o===0?'<b>Tú</b>':G.dip[x.o].met?RC(x.o).emp:'Desconocido'}</span><span class="track"><i style="width:${x.w/mx*100}%;background:${x.o===0||G.dip[x.o].met?col(x.o):'#56607a'}"></i></span><b>${fmt(x.w)}</b></div>`).join('');
 return h}
let mktPid=null;
function sparkSvg(arr,base,c){if(!arr||arr.length<2)return '<p class="note" style="margin:2px 0 6px">Aún no hay historial de precios.</p>';
 const w=240,h=46,mn=Math.min(base*.6,...arr),mx=Math.max(base*1.4,...arr),y=v=>h-3-(v-mn)/(mx-mn)*(h-6),x=i=>i/(arr.length-1)*w;
 return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:46px;display:block;margin:2px 0 8px" aria-label="Historial de precios"><line x1="0" x2="${w}" y1="${y(base)}" y2="${y(base)}" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="3 3"/><polyline fill="none" stroke="${c}" stroke-width="1.6" points="${arr.map((v,i)=>x(i).toFixed(1)+','+y(v).toFixed(1)).join(' ')}"/></svg>`}
function marketHTML(){const m=mktEnsure(),o=m.offer,f=G.f[0],mp=myP(),tn=tradeNet(0),H=m.h||{o:[],c:[]};
 if(mktPid==null||!mp.some(x=>x.id===mktPid))mktPid=mp[0]?mp[0].id:null;
 const tp=mktPid!=null?P(mktPid):null;
 const cb=mktPrice('cry',false),cs=mktPrice('cry',true),ob=mktPrice('ore',false),os=mktPrice('ore',true);
 const trend=(v,b)=>v>b*1.05?'<span class="bad">▲ caro</span>':v<b*.95?'<span class="good">▼ barato</span>':'<span>estable</span>';
 const bb=(k,n,pr)=>`<button data-a="mktbuy" data-k="${k}" data-n="${n}" ${n>0&&f.cr>=Math.round(n*pr)?'':'disabled'}>Comprar ${n} <small>${Math.round(n*pr)} cr</small></button>`;
 const sb=(k,n,have,pr,lbl)=>`<button data-a="mktsell" data-k="${k}" data-n="${n}" ${n>0&&have>=n?'':'disabled'}>${lbl||'Vender '+n} <small>+${Math.round(n*pr)} cr</small></button>`;
 const cMax=Math.min(MKT_MAX.cry,Math.floor(f.cr/cb)),cSell=Math.min(MKT_MAX.cry,Math.floor(f.cry||0));
 const totOre=mp.reduce((a,p)=>a+p.ore,0),oreR=mp.reduce((a,p)=>a+oreProd(p),0);
 let h=`<h2>Mercado galáctico</h2><p class="sub" style="margin-bottom:12px">Compra y vende recursos al instante. Comprar sube el precio y vender lo baja; cada turno los precios vuelven poco a poco a su valor base (línea discontinua).</p>
 <div class="kv"><div><small>Créditos</small><b>${fmt(f.cr)}</b></div><div><small>Cristal</small><b>${fmt(f.cry||0)} <span class="good" style="font-size:.8em">+${fmt(cryRate(0))}</span></b></div><div><small>Mineral total</small><b>${fmt(totOre)} <span class="good" style="font-size:.8em">+${fmt(oreR)}</span></b></div><div><small>Comercio</small><b>+${fmt(tn.tot)} cr</b></div></div>
 <div class="tech" style="margin-top:12px"><div class="th"><b>${ico('cry')} Cristal raro</b><span>${cb} cr/u · ${trend(cb,CRY_P)}</span></div>
  ${sparkSvg(H.c,CRY_P,'#9fd8ff')}
  <p class="note" style="margin:0 0 8px">Reserva imperial: <b>${fmt(f.cry||0)}</b> · Venta: <b>${cs} cr/u</b></p>
  <div class="acts">${bb('cry',10,cb)}${bb('cry',50,cb)}<button data-a="mktbuy" data-k="cry" data-n="${cMax}" ${cMax>0?'':'disabled'} title="Lo máximo que puedes pagar (hasta ${MKT_MAX.cry} por operación)">Comprar máx (${cMax}) <small>${Math.round(cMax*cb)} cr</small></button>
   ${sb('cry',10,f.cry||0,cs)}${sb('cry',50,f.cry||0,cs)}${sb('cry',cSell,f.cry||0,cs,`Vender todo (${cSell})`)}</div></div>`;
 if(tp){const oMax=Math.min(MKT_MAX.ore,Math.floor(f.cr/ob)),oSell=Math.min(MKT_MAX.ore,Math.floor(tp.ore));
  h+=`<div class="tech"><div class="th"><b>${ico('ore')} Mineral</b><span>${ob} cr/u · ${trend(ob,ORE_P)}</span></div>
   ${sparkSvg(H.o,ORE_P,'#f4c14e')}
   <p class="note" style="margin:0 0 8px">Planeta: <select data-a="mktp" style="background:var(--bg2,#111726);color:inherit;border:1px solid var(--ln);border-radius:6px;padding:2px 6px">${mp.map(x=>`<option value="${x.id}"${x.id===tp.id?' selected':''}>${x.name} (${fmt(x.ore)} mineral)</option>`).join('')}</select> · Venta: <b>${os} cr/u</b></p>
   <div class="acts">${bb('ore',50,ob)}${bb('ore',100,ob)}<button data-a="mktbuy" data-k="ore" data-n="${oMax}" ${oMax>0?'':'disabled'} title="Lo máximo que puedes pagar (hasta ${MKT_MAX.ore} por operación)">Comprar máx (${oMax}) <small>${Math.round(oMax*ob)} cr</small></button>
    ${sb('ore',50,tp.ore,os)}${sb('ore',100,tp.ore,os)}${sb('ore',oSell,tp.ore,os,`Vender todo (${oSell})`)}</div></div>`}
 const rs=tn.routes.filter(r=>r.hub).sort((a,b)=>b.v-a.v),far=tn.routes.filter(r=>!r.hub).length;
 h+=`<h3>Red comercial</h3><p class="note" style="margin:0 0 8px">Tus planetas comercian con tu capital y tus Lonjas cercanas. Socios comerciales: ×${tn.mult.toFixed(1)}.${tn.cut?` <span class="bad">${tn.cut} ruta(s) cortada(s) por naves hostiles.</span>`:''}${far?` ${far} planeta(s) quedan fuera de la red.`:''} <button class="lnk" data-lens="trade">Ver lente Comercio</button></p>`;
 h+=rs.length?`<div class="tech">${rs.slice(0,12).map(r=>`<div class="ml"><span>${r.src.name} → ${r.hub.p.name}</span><span class="${r.cut?'bad':'good'}">${r.cut?'cortada':'+'+r.v.toFixed(1)+' cr'}</span></div>`).join('')}${rs.length>12?`<p class="note" style="margin:4px 0 0">…y ${rs.length-12} ruta(s) más.</p>`:''}</div>`:'<p class="note">Aún no tienes rutas comerciales.</p>';
 h+=`<h3>Subastas y mercenarios</h3>`;
 if(!o)return h+`<div class="tech"><b>Sin subastas activas</b><p class="note" style="margin:4px 0 0">No hay subastas ni mercenarios disponibles ahora mismo. Próxima oportunidad en unos ${Math.max(1,m.next-G.turn)} turno(s).</p></div>`;
 return h+`<div class="tech on"><div class="th"><b>${o.n}</b><span class="warn">${o.left} t</span></div><p class="note" style="margin:4px 0 10px">${o.d}</p><div class="acts"><button class="pri" data-a="buymkt" ${f.cr>=o.cr?'':'disabled'}>Adquirir <small>${o.cr} cr</small></button></div></div><p class="note">Las ofertas del mercado galáctico caducan rápido y son únicas cada vez que aparecen.</p>`}
function dipHTML(){const hasV=G.council&&G.council.vote&&G.council.vote.votes[0]==null;if(dipTab==='mkt')dipTab='emp';
 let h=`<h2>Diplomacia</h2><div class="tabs"><button data-dtab="emp" aria-pressed="${dipTab==='emp'}">Imperios</button><button data-dtab="con" aria-pressed="${dipTab==='con'}">Consejo${hasV?' · ●':''}</button></div>`;
 if(dipTab==='con')return h+councilHTML();
 h+=`<p class="sub" style="margin-bottom:12px">Firma comercio o alianzas militares, coordina guerras conjuntas o lanza operaciones de espionaje con cohesión y créditos.</p>`;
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
  ${d.myClaim!=null?`<p class="note good" style="margin:4px 0 0">Reclamas su sistema <b>${P(d.myClaim).name}</b> (exigible en un tratado de paz).</p>`:''}
  ${rels.length?`<p class="note" style="margin:6px 0 0">${rels.join(' · ')}</p>`:''}
  <div class="ml" style="margin-top:10px"><span>Opinión sobre ti</span><span>${opTxt(op)} (${op>0?'+':''}${op})</span></div><div class="opbar"><i style="left:${(op+100)/2}%"></i></div>
  ${d.mem&&d.mem.length?`<p class="note" style="margin:6px 0 0">Memoria: ${d.mem.slice(0,3).map(m=>`${m.m} <small class="${m.v>0?'good':m.v<0?'bad':''}">(${m.v>0?'+':''}${m.v})</small>`).join(' · ')}</p>`:''}
  ${d.truce>G.turn&&d.state==='paz'?`<p class="note">Tregua: ${d.truce-G.turn} turnos (romperla daña tu confianza global).</p>`:''}<div class="acts">`;
  if(d.vas){
   h+=`<button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`;
   h+=`<button data-a="dfree" data-id="${i}" title="Dejan de pagarte tributo y de luchar en tus guerras (+25 opinión).">Conceder la independencia</button>`;
  }else if(d.state==='paz'){
   h+=`<button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`;
   h+=`<button data-a="dvas" data-id="${i}" class="${vasDemandOk(i)&&vasAccept(i)&&!wait?'pri':''}" ${vasDemandOk(i)&&!wait?'':'disabled'} title="Pasa a ser tu estado vasallo: te paga el ${Math.round(VAS_TRIB*100)} % de sus ingresos, lucha en tus guerras y no puede atacarte. Solo acepta si eres mucho más fuerte.">Exigir vasallaje <small>${vasAccept(i)?'· aceptarían':'· se negarían'} · ${VAS_COH} coh</small></button>`;
   if(!d.emb)h+=d.trade?`<button data-a="dcancel" data-id="${i}">Cancelar comercio</button>`:`<button data-a="dtrade" data-id="${i}">Proponer comercio <small>${tradeOk(i)?'· aceptarían':'· rechazarían'}</small></button>`;
   if(!d.ally&&!d.def&&!d.emb)h+=`<button data-a="dopen" data-id="${i}" title="Permite cruzar sus sistemas en rutas estelares sin alianza.">${d.open?'Cerrar fronteras':'Fronteras abiertas <small>'+(openOk(i)?'· aceptarían':'· op. ≥ 18')+'</small>'}</button>`;
   if(!d.ally&&!d.emb)h+=`<button data-a="ddef" data-id="${i}" title="Os defendéis mutuamente si un tercero ataca y compartís fronteras.">${d.def?'Romper pacto def.':'Pacto defensivo <small>'+(defOk(i)?'· disponible':'· op. ≥ 32')+'</small>'}</button>`;
   if(!d.ally&&!d.emb&&(d.guar||rt<1.15))h+=`<button data-a="dguar" data-id="${i}" title="Proteges a un imperio más débil (+12 opinión).">${d.guar?'Retirar garantía':'Garantizar indep.'}</button>`;
   if(!d.ally&&!d.emb)h+=`<button data-a="dally" data-id="${i}" class="${allyOk(i)?'pri':''}" ${allyOk(i)?'':'disabled'} title="Requiere opinión ≥ 60. Comparte sensores, fronteras, +15 cr/t y defensa mutua.">Alianza militar <small>${allyOk(i)?'· disponible':'· op. ≥ 60'}</small></button>`;
   else if(d.ally){const foes=rivals().filter(j=>j!==i&&G.f[j].alive&&G.dip[j].state==='war'&&getAid(i,j)&&getAid(i,j).state!=='war');
    for(const fj of foes)h+=`<button data-a="dcall" data-id="${i}" data-k="${fj}" class="pri" ${(G.f[0].coh||0)>=30?'':'disabled'}>Llamar vs ${RC(fj).n} <small>30 coh</small></button>`}
   if(peaceCedeTarget(i))h+=`<button data-a="dclaim" data-id="${i}" ${(G.f[0].coh||0)>=20?'':'disabled'} title="Reclama su planeta fronterizo más cercano para poder exigirlo en un tratado de paz.">Reclamar frontera <small>20 coh</small></button>`;
   h+=`<button data-a="demb" data-id="${i}" class="${d.emb?'':'danger'}" title="Corta acuerdos y resta 15 cr/t a su economía (+8 opinión con sus enemigos en guerra).">${d.emb?'Levantar embargo':'Imponer embargo'}</button>`;
   h+=`<button data-a="dtrib" data-id="${i}" ${wait?'disabled':''}>Exigir tributo <small>${tribOk(i)?'· pagarían':'· se negarían'}</small></button>`;
   h+=`<button data-a="dwar" data-id="${i}" class="${confirmWar===i?'danger':''}">${confirmWar===i?'¿Seguro? Confirmar guerra':'Declarar la guerra'}</button>`;
  }else{
   const repCr=peaceRepCr(i),cedeP=peaceCedeTarget(i);
   h+=`<button data-a="dpeace" data-id="${i}" class="pri" ${wait?'disabled':''}>Paz blanca <small>${peaceOk(i)?'· aceptarían':'· rechazarían'}</small></button>`;
   if(peaceRepWinOk(i))h+=`<button data-a="dpeace_rep" data-id="${i}" class="pri" ${wait?'disabled':''}>Paz + reparaciones <small>+${repCr} cr · +12 cris.</small></button>`;
   else if(peaceRepBuyOk(i))h+=`<button data-a="dpeace_rep" data-id="${i}" ${wait?'disabled':''}>Comprar paz <small>−${repCr} cr</small></button>`;
   if(peaceVasOk(i))h+=`<button data-a="dpeace_vas" data-id="${i}" class="pri" ${wait?'disabled':''} title="La paz los convierte en tu estado vasallo.">Paz con vasallaje</button>`;
   if(peaceCedeOk(i)&&cedeP)h+=`<button data-a="dpeace_cede" data-id="${i}" class="pri" ${wait?'disabled':''}>Exigir ${cedeP.name} por la paz</button>`;
   if(peaceCedeTarget(i)&&d.myClaim==null)h+=`<button data-a="dclaim" data-id="${i}" ${(G.f[0].coh||0)>=20?'':'disabled'}>Reclamar frontera <small>20 coh</small></button>`;
   h+=`<button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`}
  h+=`</div>${wait?'<p class="note">Esperan unos turnos antes de volver a negociar.</p>':''}
  <div class="spybox"><h4>Espionaje${spyCd?` · espera ${spyCd} t`:''}</h4><div class="acts">${Object.entries(SPY_OPS).map(([sk,so])=>`<button data-a="spy" data-id="${i}" data-k="${sk}" ${canSpy(i,sk)?'':'disabled'} title="${so.d}">${so.n} <small>${so.cr} cr · ${so.coh} coh</small></button>`).join('')}</div></div></div>`}
 const pbase=G.ships.find(s=>s.type==='pbase');
 if(pbase&&pbase.at!=null){const bp=P(pbase.at),tr=G.pirates&&G.pirates.truce>G.turn?G.pirates.truce-G.turn:0;
  h+=`<div class="tech warb"><div class="th"><b style="color:${col(PIR)}">Piratas del Vacío</b><span>${tr?`tregua ${tr} t`:'hostiles'}</span></div><p class="note" style="margin:4px 0 8px">Base activa en <b>${bp.name}</b>. Destruirla otorga 400 cr y 100 ciencia.</p><div class="acts"><button data-p="${bp.id}">Ver ${bp.name}</button>${!tr?`<button data-a="ptruce" ${G.f[0].cr>=120?'':'disabled'}>Pagar peaje (120 cr · 15 t)</button>`:''}</div></div>`}
 if(G.crisis&&G.crisis.active&&G.crisis.p!=null){const ct=CRISIS_TYPES[G.crisis.k]||CRISIS_TYPES.enjambre,cp=P(G.crisis.p);
  h+=`<div class="tech warb" style="border-color:${col(CRI)}"><div class="th"><b style="color:${col(CRI)}">${ct.n}</b><span class="bad">CRISIS</span></div><p class="note" style="margin:4px 0 8px">Nexo activo en <b>${cp.name}</b>. ${ct.tip}</p><div class="acts"><button class="pri" data-p="${cp.id}">Ver ${cp.name}</button></div></div>`}
 return h}
function logHTML(){const bs=(G.battles||[]).slice(0,6);
 let h=`<h2>Diario y registro</h2><div class="tabs"><button data-ltab="sit" aria-pressed="${logTab==='sit'}">Situaciones</button><button data-ltab="all" aria-pressed="${logTab==='all'}">Historial</button></div>`;
 if(logTab==='sit'){
  const sits=[];
  if(G.crisis&&G.crisis.active&&G.crisis.p!=null){const ct=CRISIS_TYPES[G.crisis.k]||CRISIS_TYPES.enjambre;
   sits.push(`<div class="sit" style="border-color:${col(CRI)}"><div><b style="color:${col(CRI)}">CRISIS: ${ct.n}</b><small>Nexo en ${P(G.crisis.p).name} · ${ct.tip}</small></div><button class="pri" data-p="${G.crisis.p}">Ver</button></div>`)}
  const ch=G.chains&&G.chains.active;
  if(ch){const cn={prec:'Señal precursora',merc:'Flotilla errante',eco:'Ecos de la colmena',viltrum:'Legado de Viltrum',cyber:'Night City',aot:'Paradis y Marley',kyber:'Estrella Kyber',halo:'El Anillo Sagrado'}[ch.k]||ch.k;
   sits.push(`<div class="sit"><div><b>Cadena: ${cn} (${ch.step}/3)</b><small>${ch.queued?'Suceso pendiente':'Siguiente fase en '+Math.max(1,ch.nextTurn-G.turn)+' t'}</small></div>${ch.p!=null?`<button data-p="${ch.p}">Ver</button>`:''}</div>`)}
  if(G.council&&G.council.vote){const v=G.council.vote;sits.push(`<div class="sit"><div><b>Consejo: ${v.repeal?'Derogar':'Aprobar'} ${LAWS[v.law].n}</b><small>Quedan ${v.left} t · tu voto: ${v.votes[0]?({yes:'a favor',no:'en contra',abs:'abstención'}[v.votes[0]]):'pendiente'}</small></div><button data-a="gocon">Votar</button></div>`)}
  for(const p of myP().filter(x=>x.exc))sits.push(`<div class="sit"><div><b style="color:#f4c14e">Excavación en ${p.name}</b><small>Faltan ${p.exc.left} t para descubrir una Reliquia</small></div><button data-sp="${p.id}">Ver</button></div>`);
  for(const p of myP().filter(x=>x.mega))sits.push(`<div class="sit"><div><b style="color:${MEGAS[p.mega.k].col}">${MEGAS[p.mega.k].n} (${p.name})</b><small>Faltan ${p.mega.left} t para completar</small></div><button data-sp="${p.id}">Ver</button></div>`);
  for(const p of myP().filter(x=>stab(x)<40))sits.push(`<div class="sit"><div><b class="bad">Estabilidad baja en ${p.name} (${stab(p)} %)</b><small>Baja impuestos, refuerza defensas o activa Ley Marcial</small></div><button data-sp="${p.id}">Ver</button></div>`);
  for(const p of myP().filter(x=>x.terra)){const rate=hasAsc(0,'biologica')?10:5;sits.push(`<div class="sit"><div><b>Terraformando ${p.name}</b><small>${p.temp}° → ${RC(0).temp}° (~${Math.max(1,Math.ceil(Math.abs(RC(0).temp-p.temp)/rate))} t)</small></div><button data-sp="${p.id}">Ver</button></div>`)}
  for(const f of G.f.filter(x=>x.alive&&x.gate))sits.push(`<div class="sit"><div><b>Puerta Estelar (${f.id===0?'tuya':nameOf(f.id)})</b><small>${P(f.gate.p).name} · ${f.gate.left} t restantes</small></div><button data-p="${f.gate.p}">Ver</button></div>`);
  const pb=G.ships.find(s=>s.type==='pbase');
  if(pb&&pb.at!=null)sits.push(`<div class="sit"><div><b style="color:${col(PIR)}">Base pirata en ${P(pb.at).name}</b><small>Botín al destruirla: 400 cr y 100 ciencia</small></div><button data-p="${pb.at}">Ver</button></div>`);
  const mons=G.ships.filter(s=>s.type==='mon');
  if(mons.length)sits.push(`<div class="sit"><div><b style="color:${col(MON)}">${mons.length} Leviatán${mons.length>1?'es':''} del vacío</b><small>Protegen planetas ricos en la galaxia</small></div></div>`);
  h+=`<h3>Situaciones activas</h3>`+(sits.join('')||'<p class="note">Sin proyectos ni amenazas activas en este momento.</p>');
  if(bs.length)h+=`<h3>Informes de batalla</h3><div class="list">${bs.map(b=>`<button class="lr" data-bat="${b.id}"><span>${dot(b.conq?b.conq.to:b.pin?0:b.sides[0].o)}<b>${b.pn}</b> <small>T${b.t} · ${b.rounds.length} ronda${b.rounds.length>1?'s':''}</small></span><small class="${b.win===true?'good':b.win===false?'bad':''}">${b.conq?(b.conq.to===0?'Conquista':b.conq.from===0?'Perdido':'Conquista'):b.win===true?'Victoria':b.win===false?'Derrota':'Combate'}</small></button>`).join('')}</div>`;
  return h}
 return h+`<div class="log">${G.log.map(l=>`<button class="${l.c}" ${l.b!=null?`data-bat="${l.b}"`:l.p!=null?`data-p="${l.p}"`:''}><small>T${l.t}</small>${l.m}${l.b!=null?'<span class="btag">Informe</span>':''}</button>`).join('')}</div>`}
function openBattle(id){const rep=(G.battles||[]).find(b=>b.id===id);if(!rep)return;
 rep.unseen=false;save();renderAlerts();
 const sName=o=>o===0?'Tu flota ('+emp(0)+')':emp(o);
 const types=Object.keys(T);
 const sideCard=sd=>{const o=sd.o,c=col(o);
  const rows=types.filter(k=>sd.start.ships[k]).map(k=>{const n0=sd.start.ships[k],nl=sd.lost.ships[k]||0,nr=sd.left.ships[k]||0;
   return `<div class="brow"><span>${shipSvg(k,c,18)}${T[k].n}</span><span><b>${n0}</b>${nl?` → <b class="bad">−${nl}</b> · ${nr}`:` · intacta${n0>1?'s':''}`}</span></div>`}).join('');
  const defRow=sd.start.def?`<div class="brow"><span>Defensas planetarias</span><span><b>${sd.start.def}</b>${sd.lost.def?` → <b class="bad">−${sd.lost.def}</b> · ${sd.left.def}`:` · intacta${sd.start.def>1?'s':''}`}</span></div>`:'';
  const lo=sd.start.lo;
  return `<div class="bside" style="--c:${c}"><div class="bsh"><span>${dot(o)}<b>${sName(o)}</b></span><small>ataque ${sd.start.atk}${lo?` · ${LOAD_W[lo.w].n}/${LOAD_D[lo.d].n}`:''}</small></div>${rows||'<p class="note" style="margin:0">Solo defensas planetarias.</p>'}${defRow}</div>`};
 const resTxt=rep.conq?`<div class="bconq ${rep.conq.to===0?'g':rep.conq.from===0?'r':''}">${EmpA(rep.conq.to)} ${vb(rep.conq.to,'conquista','conquistan')} ${rep.pn}, que era de ${empA(rep.conq.from)}.</div>`:'';
 const tbl=`<h3>Desarrollo ronda a ronda (${rep.rounds.length} ronda${rep.rounds.length>1?'s':''})</h3><div class="stt"><table><thead><tr><th>Ronda</th>${rep.sides.map(sd=>`<th>${dot(sd.o)}${sd.o===0?'Tú':sd.o<0?NEUT[sd.o].n:RC(sd.o).n}</th>`).join('')}</tr></thead><tbody>${rep.rounds.map(rd=>`<tr><td>R${rd.r}</td>${rep.sides.map(sd=>{const o=sd.o,dm=rd.dmg[o]||0,ls=rd.lost[o]||0,dl=rd.def&&rd.def[o]||0;
  const parts=[];if(dm)parts.push(`−${dm} daño`);if(ls)parts.push(`<span class="bad">−${ls} nave${ls>1?'s':''}</span>`);if(dl)parts.push(`<span class="bad">−${dl} def.</span>`);
  return `<td>${parts.join(' · ')||'—'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
 $('#batb').innerHTML=`<p class="kick" style="margin-bottom:4px">Informe de batalla · turno ${rep.t}</p><h2>Combate en ${rep.pn}</h2>${resTxt}<div class="bsides">${rep.sides.map(sideCard).join('')}</div>${tbl}<div class="btns" style="margin-top:16px"><button class="pri" data-close>Cerrar</button><button data-batgo="${rep.p}">Ir a ${rep.pn}</button></div>`;
 $('#batc').hidden=false}

/* ---------- alerts, toasts, context menu ---------- */
function getAlerts(){const f=G.f[0],a=[];
 const ub=(G.battles||[]).filter(b=>b.unseen);
 if(ub.length)a.push({k:'bat',t:`Informe de batalla: ${ub[0].pn}${ub.length>1?' (+'+(ub.length-1)+')':''}`,c:ub[0].win===false?'b':'r',i:'warn',list:ub});
 const thr=myP().filter(p=>G.ships.some(s=>s.owner!==0&&hostile(0,s.owner)&&T[s.type].atk&&visS.has(s.id)&&Math.hypot(s.x-p.x,s.y-p.y)<=130));
 const tcut=tradeNet(0).cut;if(tcut)a.push({k:'trade',t:`${tcut} ruta${tcut>1?'s':''} comercial${tcut>1?'es':''} cortada${tcut>1?'s':''}`,c:'r',i:'warn'});
 if(thr.length)a.push({k:'thr',t:`Naves enemigas cerca de ${thr[0].name}${thr.length>1?' y '+(thr.length-1)+' más':''}`,c:'b',list:thr});
 if(!f.res&&Object.keys(TECH).some(k=>f.tech[k]<MAXL))a.push({k:'res',t:'Elige una investigación',c:'r',i:'sci'});
 if(canAscend(0))a.push({k:'doc',t:'Elige tu Senda de Ascensión',c:'r',i:'doc'});
 else if(canUnlockDoc(0))a.push({k:'doc',t:'Doctrina disponible',c:'r',i:'doc'});
 if(G.council&&G.council.vote&&G.council.vote.votes[0]==null)a.push({k:'con',t:`Votación del Consejo (${G.council.vote.left} t)`,c:'r',i:'flag'});
 if(G.market&&G.market.offer)a.push({k:'mkt',t:`Mercado: ${G.market.offer.n} (${G.market.offer.left} t)`,c:'r',i:'star'});
 const col_=myS().filter(s=>s.at!=null&&s.cargo.pop>0&&P(s.at).owner<0&&!isGas(P(s.at)));if(col_.length)a.push({k:'col',t:`Puedes colonizar ${P(col_[0].at).name}`,c:'r',i:'pl',list:col_});
 const id=idleList();if(id.length)a.push({k:'idle',t:`${id.length} nave${id.length>1?'s':''} sin órdenes`,i:'ship',list:id});
 const rg=G.f.filter(x=>x.id&&x.alive&&x.gate);if(rg.length)a.unshift({k:'gate',t:`Puerta Estelar rival: se abre en ${Math.min(...rg.map(x=>x.gate.left))} t`,c:'b',i:'gate',list:rg.map(x=>P(x.gate.p))});
 if(f.gate)a.push({k:'mygate',t:`Tu Puerta Estelar: ${f.gate.left} t`,c:'r',i:'gate',list:[P(f.gate.p)]});
 if(G.crisis&&G.crisis.active&&G.crisis.p!=null)a.unshift({k:'cri',t:`CRISIS activa: Nexo en ${P(G.crisis.p).name}`,c:'b',i:'warn',list:[P(G.crisis.p)]});
 const uns=myP().filter(p=>stab(p)<30);if(uns.length)a.push({k:'stab',t:`Inestabilidad en ${uns[0].name}${uns.length>1?' y '+(uns.length-1)+' más':''}`,c:'b',i:'warn',list:uns});
 const y=myP().filter(p=>canBuildHere(p)&&!(p.queue&&p.queue.length)&&canAfford(p,shipCost(p,'exp')));if(y.length)a.push({k:'yard',t:`${y.length} astillero${y.length>1?'s':''} libre${y.length>1?'s':''}`,i:'flag',list:y});
 return a}
function renderAlerts(){const al=getAlerts();$('#al').innerHTML=G.over?'':al.map(x=>`<button class="al ${x.c||''}${autoHot===x.k?' hot':''}" data-al="${x.k}">${ico(x.i||'warn')}${x.t}</button>`).join('');
 const eb=$('#endb');if(eb)eb.classList.toggle('ready',!G.over&&!al.some(x=>x.k==='idle'||x.k==='res'||x.k==='col'));
 const br=$('#br'),sd=$('#side');if(br&&sd)sd.style.bottom=(br.offsetHeight+(mobile()?10:18))+'px'}
function alertAct(k){if(autoHot===k)autoHot=null;const a=getAlerts().find(x=>x.k===k);if(!a)return;
 if(k==='bat'){openBattle(a.list[0].id);return}
 if(k==='res'){view='sci';render();return}
 if(k==='trade'){lens='trade';render();return}
 if(k==='doc'){view='doc';render();return}
 if(k==='con'){view='dip';dipTab='con';render();return}
 if(k==='mkt'){view='mkt';render();return}
 const i=alIdx[k]=((alIdx[k]??-1)+1)%a.list.length,o=a.list[i];
 sel=k==='idle'||k==='col'?{k:'s',id:o.id}:{k:'p',id:o.id};view='sel';center(o);render()}
let toastT=[];
function toasts(list){const box=$('#toasts');toastT.forEach(clearTimeout);toastT=[];box.innerHTML='';
 const rank=l=>l.c==='r'?0:l.c==='g'?1:2;
 const seen=new Map();for(const l of list.filter(l=>l.c||l.p!=null)){const k=l.m+'|'+l.c;if(seen.has(k))seen.get(k).n++;else seen.set(k,{l,n:1})}
 [...seen.values()].sort((a,b)=>rank(a.l)-rank(b.l)).slice(0,4).forEach(({l,n},i)=>{const b=document.createElement('button');b.className='toast '+l.c;b.textContent=l.m+(n>1?` (×${n})`:'')+(l.b!=null?' · ver informe':'');if(l.b!=null)b.dataset.bat=l.b;else if(l.p!=null)b.dataset.p=l.p;box.appendChild(b);toastT.push(setTimeout(()=>b.remove(),6500+i*600))})}
function openCtxSys(x,y,sid){const ss=movers(),S=SY(sid),c=$('#ctx');
 c.innerHTML=S.pl.map(id=>{const p=P(id),tr=trip(ss,p),k=G.known[id],o=p.owner===0?0:k?k.o:-1;return `<button data-a="ctxmove" data-id="${id}">${dot(o)}${p.name}${isGas(p)?' (gas)':''} <small class="${tr.ok?'':'bad'}">${tripTxt(tr)}</small></button>`}).join('')+`<button data-a="entersys" data-id="${sid}">Ver el sistema ${S.name}</button>`;
 c.hidden=false;const w=c.offsetWidth,h=c.offsetHeight;c.style.left=Math.max(6,Math.min(cw-w-6,x+10))+'px';c.style.top=Math.max(6,Math.min(ch-h-6,y+10))+'px'}
function openCtx(x,y,pid){const ss=movers(),p=P(pid),tr=trip(ss,p),c=$('#ctx');
 c.innerHTML=`<button data-a="ctxmove" data-id="${pid}">Mover ${ss.length>1?'flota':'nave'} aquí <small class="${tr.ok?'':'bad'}">${tripTxt(tr)}</small></button><button data-sp="${pid}">Ver ${p.name}</button>`;
 c.hidden=false;const w=c.offsetWidth,h=c.offsetHeight;c.style.left=Math.max(6,Math.min(cw-w-6,x+10))+'px';c.style.top=Math.max(6,Math.min(ch-h-6,y+10))+'px'}
function closeCtx(){const c=$('#ctx');if(c)c.hidden=true}

/* ---------- actions ---------- */
function act(d){OWNV++;const mv=movers(),p=sel&&sel.k==='p'?P(sel.id):null,s=mv.length===1?mv[0]:null;
 switch(d.a){
  case 'entersys':openSys(+d.id);return;
  case 'galaxy':leaveSys();return;
  case 'close':view=null;break;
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
  case 'mega':if(p&&p.owner===0&&startMega(p,d.k)){playSfx('col');log(`Comienza el megaproyecto ${MEGAS[d.k].n} en ${p.name} (${MEGAS[d.k].t} t).`,'g',p.id);moment(`Inicias el megaproyecto ${MEGAS[d.k].n} en ${p.name}.`,'g')}break;
  case 'edict':if(toggleEdict(0,d.k)){playSfx('click');const on=hasEdict(0,d.k);log(`Edicto ${on?'activado':'desactivado'}: ${EDICTS[d.k].n}.`,on?'g':'')}break;
  case 'low':if(LOAD_W[d.k]){if(!G.f[0].loadout)G.f[0].loadout={w:'laser',d:'escudo'};G.f[0].loadout.w=d.k;playSfx('click')}break;
  case 'lod':if(LOAD_D[d.k]){if(!G.f[0].loadout)G.f[0].loadout={w:'laser',d:'escudo'};G.f[0].loadout.d=d.k;playSfx('click')}break;
  case 'qdel':if(p&&p.owner===0&&p.queue)p.queue.splice(+d.i,1);break;
  case 'qclr':if(p&&p.owner===0)p.queue=[];break;
  case 'buyore':if(p&&p.owner===0&&buyOre(p,ORE_LOT)){playSfx('build');log(`Importas ${ORE_LOT} de mineral a ${p.name}.`,'g',p.id)}break;
  case 'yard':if(p&&p.owner===0&&buildYard(p)){playSfx('build');log('Nuevo astillero en '+p.name+'.','g',p.id)}break;
  case 'spec':if(p&&p.owner===0){p.spec=d.k||null;playSfx('click')}break;
  case 'stahere':{const q=P(+d.id);if(q&&buildSta(q,0)){playSfx('build');log(`Puesto avanzado establecido en ${q.name}: el sistema es tuyo.`,'g',q.id);if(typeof addFx==='function')addFx('pulse',q.x,q.y,col(0))}}break;
  case 'sta':if(p&&buildSta(p,0)){playSfx('build');log(`Estación orbital construida en ${p.name}.`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,col(0))}break;
  case 'staup':{const sa=p&&staAt(p);if(sa&&sa.owner===0&&upSta(sa)){playSfx('build');log(`Estación de ${p.name} mejorada a nivel ${sa.slv}.`,'g',p.id)}}break;
  case 'stamod':{const sa=p&&staAt(p);if(sa&&sa.owner===0&&addMod(sa,d.k)){playSfx('build');log(`Módulo ${STAMOD[d.k].n} instalado en la estación de ${p.name}.`,'g',p.id)}}break;
  case 'clr':if(p&&p.owner===0&&startClear(p,d.k)){playSfx('build');log(`Empiezas a despejar ${OBST[d.k].n.toLowerCase()} en ${p.name}.`,'',p.id)}break;
  case 'bio':if(p&&p.owner===0){const n=BIOS[p.bio]&&BIOS[p.bio].n;if(bioAct(p,d.k)){playSfx('build');if(d.k==='est')log(`Empieza el estudio de ${n.toLowerCase()} en ${p.name}.`,'',p.id);else if(d.k==='apr')log(`Aprovechas ${n.toLowerCase()} en ${p.name}: sus ventajas se duplican.`,'g',p.id)}}break;
  case 'terra':if(p&&p.owner===0&&buildTerra(p)){playSfx('build');log('Comienza la terraformación en '+p.name+'.','g',p.id)}break;
  case 'upg':if(s&&s.at!=null&&upgradeShip(s,P(s.at))){playSfx('build');log(`${s.name} modernizada en ${P(s.at).name}.`,'g',s.at)}break;
  case 'upgall':{const pl=d.id!=null?P(+d.id):(mv.length&&mv[0].at!=null?P(mv[0].at):null);if(!pl||pl.owner!==0||!pl.yard)break;
   const list=(d.id!=null?G.ships.filter(x=>x.at===pl.id&&x.owner===0):mv).filter(x=>x.at===pl.id&&upgradeDiff(x)>0);
   let n=0;for(const x of list)if(upgradeShip(x,pl))n++;if(n){playSfx('build');log(`${n} nave${n>1?'s':''} modernizada${n>1?'s':''} en ${pl.name}.`,'g',pl.id)}break}
  case 'res':G.f[0].res=d.k;G.f[0].rq=(G.f[0].rq||[]).filter(x=>x!==d.k);playSfx('click');break;
  case 'rq':{const f=G.f[0];f.rq=f.rq||[];const i=f.rq.indexOf(d.k);if(i>=0)f.rq.splice(i,1);else if(f.res!==d.k)f.rq.push(d.k);playSfx('click');break}
  case 'perk':if(unlockPerk(0,d.tr,+d.i)){playSfx('col');log(`Doctrina adoptada: ${DOCTRINES[d.tr].perks[+d.i].n}.`,'g')}break;
  case 'asc':if(pickAsc(0,d.k)){playSfx('col');log(`Senda de Ascensión elegida: ${ASCENSIONS[d.k].n}.`,'g');moment(`Tu imperio abraza la ${ASCENSIONS[d.k].n}.`,'g')}break;
  case 'cvote':if(voteCouncil(d.k)){playSfx('click');log('Voto registrado en el Consejo Galáctico.');}break;
  case 'gocon':view='dip';dipTab='con';break;
  case 'stats':openStats();return;
  case 'find':openFind();return;
  case 'gate':if(p&&p.owner===0&&startGate(0,p)){playSfx('alert');fillMissions()}break;
  case 'ctxmove':closeCtx();if(mv.length){orderMove(mv,+d.id);playSfx('click')}break;
  case 'cancel':for(const x of mv){x.auto=false;x.goal=null;x.dest=null;x.cap=null}break;
  case 'post':if(POSTS[d.k]){for(const x of mv)if(T[x.type].atk>0){if(d.k==='agr')delete x.post;else x.post=d.k}playSfx('click')}break;
  case 'adm':{const w=mv.filter(x=>T[x.type].atk>0&&!x.adm).sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];if(w&&!mv.some(x=>x.adm)&&recruitAdm(w,d.k)){playSfx('col');log(`${w.adm.n} toma el mando a bordo de ${w.name} (almirante ${ADMT[d.k].n.toLowerCase()}).`,'g');moment(`Nombras al almirante ${w.adm.n}.`,'g')}break}
  case 'hold':{const on=!mv.every(x=>x.hold);for(const x of mv){x.hold=on;x.auto=false;if(on){x.goal=null;x.dest=null;x.cap=null}}break}
  case 'autoexp':if(s&&s.type==='exp'){s.auto=!s.auto;if(s.auto){s.hold=false;if(s.at!=null){s.dest=null;s.cap=null}autoExplore(s)}}break;
  case 'mergeorb':{const g=G.gid=(G.gid||0)+1,ss=G.ships.filter(x=>x.at===+d.id&&x.owner===0&&!isSta(x));for(const x of ss)x.grp=g;if(ss.length)sel={k:'g',ids:ss.map(x=>x.id)};view='sel';playSfx('click');break}
  case 'selall':{const ids=G.ships.filter(x=>x.at===+d.id&&x.owner===0).map(x=>x.id);if(ids.length)sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids};view='sel';break}
  case 'war':{const ids=mv.filter(x=>T[x.type].atk>0).map(x=>x.id);if(ids.length)sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids};break}
  case 'lp':if(s&&s.at!=null)take(s,P(s.at),'pop',+d.n);break;
  case 'lo':if(s&&s.at!=null)take(s,P(s.at),'ore',+d.n);break;
  case 'un':if(s&&s.at!=null){const x=xf(s);if(unload(s,P(s.at),x.col,x.coo))delete XF[s.id]}break;
  case 'buycry':if(buyCry(0,10))playSfx('click');break;
  case 'xset':if(s&&s.at!=null){const pl=P(s.at),x=xf(s),f=+d.f;if(d.k==='col'){const [mn,mx]=xfCol(s);x.col=mn+Math.round((mx-mn)*f)}else if(d.k==='coo')x.coo=Math.round(s.cargo.ore*f);else x[d.k]=Math.round(xfMax(s,pl,d.k)*f)}break;
  case 'xfer':if(s&&s.at!=null){const pl=P(s.at),x=xf(s);for(const k of ['pop','ore'])if(x[k]!=null)setCargo(s,pl,k,x[k]);delete XF[s.id];playSfx('click')}break;
  case 'dgift':{const i=+d.id;if(G.f[0].cr>=100){G.f[0].cr-=100;G.f[i].cr+=100;addMem(i,'Regalo diplomático',12,3);log(`Regalas 100 créditos a ${emp(i)}.`)}break}
  case 'dtrade':{const i=+d.id;if(tradeOk(i)){G.dip[i].trade=true;addMem(i,'Acuerdo comercial firmado',5,4);G.stats.trades=(G.stats.trades||0)+1;log(`Acuerdo comercial con ${emp(i)}: +15 cr por turno.`,'g')}else{G.dip[i].ask=G.turn+3;log(`${emp(i)} rechaza el acuerdo comercial.`,'r')}break}
  case 'dcancel':{const i=+d.id;G.dip[i].trade=false;addMem(i,'Cancelaste el comercio',-12,-6);log(`Cancelas el comercio con ${emp(i)}.`);break}
  case 'dopen':{if(toggleOpen(+d.id))playSfx('click');break}
  case 'ddef':{if(toggleDef(+d.id))playSfx('col');break}
  case 'dguar':{if(toggleGuar(+d.id))playSfx('click');break}
  case 'demb':{if(toggleEmb(+d.id))playSfx('alert');break}
  case 'dclaim':{if(claimEnemy(+d.id))playSfx('click');break}
  case 'dtrib':{const i=+d.id,dd=G.dip[i];dd.ask=G.turn+5;if(tribOk(i)){const n=100+G.turn*2,pay=Math.min(n,Math.floor(G.f[i].cr));G.f[i].cr-=pay;G.f[0].cr+=pay;addMem(i,'Tributo exigido',-20,-6);log(`${emp(i)} paga un tributo de ${pay} créditos.`,'g')}else{addMem(i,'Intento de extorsión',-15,-4);log(`${emp(i)} se niega a pagar tributo.`,'r')}break}
  case 'dwar':{const i=+d.id;if(confirmWar!==i){confirmWar=i;render();return}confirmWar=0;playerDeclareWar(i);fillMissions();break}
  case 'dpeace':{const i=+d.id;if(peaceOk(i))makePeace(i,'white');else{G.dip[i].ask=G.turn+3;log(`${emp(i)} rechaza la paz.`,'r')}break}
  case 'dpeace_rep':{const i=+d.id;if(peaceRepWinOk(i))makePeace(i,'rep_win');else if(peaceRepBuyOk(i))makePeace(i,'rep_buy');else{G.dip[i].ask=G.turn+3;log(`${emp(i)} rechaza las condiciones de paz.`,'r')}break}
  case 'dpeace_cede':{const i=+d.id;if(peaceCedeOk(i))makePeace(i,'cede');else{G.dip[i].ask=G.turn+3;log(`${emp(i)} rechaza ceder territorio.`,'r')}break}
  case 'dvas':{if(demandVassal(+d.id))playSfx('col');break}
  case 'dfree':{if(releaseVassal(+d.id))playSfx('click');break}
  case 'dpeace_vas':{const i=+d.id;if(peaceVasOk(i)){makePeace(i,'vas');playSfx('col')}else{G.dip[i].ask=G.turn+3;log(`${emp(i)} rechaza someterse.`,'r')}break}
  case 'dsgslot':{const n=$('#pane [data-dsn]');if(DSG&&n)DSG.n=n.value;DSGS=d.k;break}
  case 'dsgpick':if(DSG){const n=$('#pane [data-dsn]');if(n)DSG.n=n.value;const k=DSGS[0],i=+DSGS.slice(2);if(d.k===''||(COMP[d.k]&&COMP[d.k].s===k&&compOk(0,d.k))){DSG[k][i]=d.k||null;const L=DSG[k].length;if(i+1<L)DSGS=k+':'+(i+1)}}break;
  case 'dsgnew':if(unl(0,d.k)){DSG=null;DSGS='w:0';dsgHull(d.k);DSG.n=T[d.k].n+' '+((G.f[0].tplN||0)+1)}break;
  case 'dsghull':if(DSG&&unl(0,d.k)){const n=$('#pane [data-dsn]');if(n)DSG.n=n.value;dsgHull(d.k)}break;
  case 'dsgedit':{const t=tplOf(0,+d.id);if(t){dsgEdit(t);DSGS='w:0'}break}
  case 'dsgdup':{const t=tplOf(0,+d.id);if(t){dsgEdit(t);DSG.id=undefined;DSG.n=(t.n+' (copia)').slice(0,28)}break}
  case 'dsgdel':{const t=tplOf(0,+d.id);if(t&&confirm(`¿Borrar la plantilla «${t.n}»? Las naves ya construidas la conservan; se quitará de las colas de los astilleros.`)){delTpl(0,t.id);if(DSG&&DSG.id===t.id)DSG=null;log(`Plantilla «${t.n}» borrada.`)}break}
  case 'dsgsave':if(DSG){const n=$('#pane [data-dsn]');if(n)DSG.n=n.value;const t=saveTpl(0,DSG);if(t){playSfx('build');log(`Plantilla «${t.n}» guardada.`+(G.ships.some(s=>s.owner===0&&s.ds&&s.ds.tid===t.id&&dsOld(s))?' Moderniza sus naves en un astillero para aplicar los cambios.':''),'g');DSG=null}}break;
  case 'dsgcancel':DSG=null;break;
  case 'obuild':{const id=+d.id,S=SY(Math.floor(id/10));if(buildOb(0,S.id,id%10)){playSfx('build');log(`Estación de extracción construida en el ${SOBJ[S.ob[id%10].k].n.toLowerCase()} de ${S.name}: ${yTxt(obYield(0,S.ob[id%10].k))} por turno.`,'g')}break}
  case 'land':{const pl=P(+d.id);if(pl&&landTroops(pl,0)){playSfx('bat');if(typeof addFx==='function')addFx('bat',pl.x,pl.y,col(0),col(pl.owner))}break}
  case 'garinf':{const pl=P(+d.id);if(pl&&reinforce(pl))playSfx('build');break}
  case 'dally':{const i=+d.id;if(makeAlly(i))playSfx('col');break}
  case 'dcall':{if(callAlly(+d.id,+d.k))playSfx('alert');break}
  case 'spy':{if(runSpyOp(+d.id,d.k))playSfx('click');break}
  case 'buymkt':{if(buyMarket())playSfx('col');break}
  case 'mktbuy':{const n=+d.n;if(mktBuy(d.k,n,d.k==='ore'?mktPid:null)){playSfx('build');log(`Mercado galáctico: compras ${n} de ${d.k==='cry'?'cristal':'mineral'}.`,'g')}break}
  case 'mktsell':{const n=+d.n,g=mktSell(d.k,n,d.k==='ore'?mktPid:null);if(g){playSfx('click');log(`Mercado galáctico: vendes ${n} de ${d.k==='cry'?'cristal':'mineral'} por +${g} cr.`,'g')}break}
  case 'renp':{const pl=P(+d.id);if(pl&&pl.owner===0){const n=prompt('Nuevo nombre del planeta:',pl.name);if(n&&n.trim())pl.name=n.trim().slice(0,24)}break}
  case 'rens':{const sh=G.ships.find(x=>x.id===+d.id);if(sh&&sh.owner===0){const n=prompt('Nuevo nombre de la nave:',sh.name);if(n&&n.trim())sh.name=n.trim().slice(0,24)}break}
  case 'ptruce':if(G.f[0].cr>=120&&G.pirates){G.f[0].cr-=120;G.pirates.truce=G.turn+15;log('Pagas 120 créditos de peaje a los piratas: tregua de 15 turnos.','g')}break;
  default:return}
 if(!String(d.a).startsWith('dwar'))confirmWar=0;checkMissions();
 save();render()}

/* ---------- map ---------- */
const wrap=$('#wrap'),cv=$('#map'),ctx=cv.getContext('2d');let cw=0,ch=0,dpr=1,stacks=[],hov=null;
const SP={};for(const k in SHIP)SP[k]=new Path2D(SHIP[k]);
let stars=[],neb=[];
const tcv=document.createElement('canvas'),tctx=tcv.getContext('2d');let tKey='';
const TSTEP=3,TINF=165,TPAD=180;
function ensureTerr(){
 const k=W+'x'+H+'|'+G.planets.map(p=>p.owner===0?0:(G.known[p.id]?G.known[p.id].o:-1)).join(',');
 if(k===tKey)return;tKey=k;
 const tw=Math.ceil((W+TPAD*2)/TSTEP),th=Math.ceil((H+TPAD*2)/TSTEP);
 if(tcv.width!==tw||tcv.height!==th){tcv.width=tw;tcv.height=th}
 const pts=[];
 for(const p of G.planets){const o=p.owner===0?0:(G.known[p.id]?G.known[p.id].o:-1);if(o>=0)pts.push({x:p.x,y:p.y,o})}
 tctx.clearRect(0,0,tw,th);if(!pts.length)return;
 const grid=new Int8Array(tw*th).fill(-1),maxD2=TINF*TINF;
 for(let gy=0;gy<th;gy++){const wy=gy*TSTEP-TPAD+TSTEP*.5;for(let gx=0;gx<tw;gx++){const wx=gx*TSTEP-TPAD+TSTEP*.5;
  let bo=-1,bd=maxD2;for(let i=0;i<pts.length;i++){const dx=wx-pts[i].x,dy=wy-pts[i].y,d2=dx*dx+dy*dy;if(d2<bd){bd=d2;bo=pts[i].o}}
  if(bo>=0)grid[gy*tw+gx]=bo}}
 const img=tctx.createImageData(tw,th),d=img.data;
 const pal=G.f.map(f=>{const h=col(f.id);return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]});
 for(let gy=0;gy<th;gy++)for(let gx=0;gx<tw;gx++){
  const idx=gy*tw+gx,o=grid[idx];if(o<0)continue;
  const edge=gx===0||gy===0||gx===tw-1||gy===th-1||grid[idx-1]!==o||grid[idx+1]!==o||grid[idx-tw]!==o||grid[idx+tw]!==o;
  const c=pal[o],p4=idx*4;d[p4]=c[0];d[p4+1]=c[1];d[p4+2]=c[2];d[p4+3]=edge?132:26}
 tctx.putImageData(img,0,0)}
const fxList=[];let fxRaf=0,fxHold=0;
function addFx(k,x,y,c1,c2){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 fxList.push({k,x,y,c1:c1||'#fff',c2:c2||'#ff9340',t0:Math.max(performance.now(),fxHold),dur:k==='bat'?1150:950});
 if(!fxRaf){const step=()=>{fxRaf=0;if(G)draw();if(fxList.length)fxRaf=requestAnimationFrame(step)};fxRaf=requestAnimationFrame(step)}}
function drawFx(){if(!fxList.length)return;const now=performance.now();
 for(let i=fxList.length-1;i>=0;i--){const f=fxList[i],u=(now-f.t0)/f.dur;if(u>=1){fxList.splice(i,1);continue}if(u<0)continue;
  const [x,y]=w2s(f.x,f.y);
  if(f.k==='pulse'){
   for(const off of [0,.25]){const v=Math.max(0,Math.min(1,(u-off)/(1-off)));if(!v)continue;
    ctx.strokeStyle=rgba(f.c1,(1-v)*.85);ctx.lineWidth=2.4*(1-v)+.6;ctx.beginPath();ctx.arc(x,y,(10+v*46)*Math.sqrt(cam.z),0,7);ctx.stroke()}
  }else if(f.k==='bat'){
   const sc=Math.sqrt(cam.z);
   ctx.strokeStyle=rgba(f.c2,(1-u)*.65);ctx.lineWidth=2*(1-u)+.5;ctx.beginPath();ctx.arc(x,y,(8+u*34)*sc,0,7);ctx.stroke();
   if(u<.75){const bu=u/.75;ctx.lineWidth=1.8;
    for(let b=0;b<6;b++){const a=b*1.05+bu*.8,r1=(4+((b*7)%10))*sc,r2=(16+((b*11)%14))*sc;
     ctx.strokeStyle=rgba(b%2?f.c1:f.c2,(1-bu)*.95);ctx.beginPath();
     ctx.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);ctx.lineTo(x+Math.cos(a+.6)*r2,y+Math.sin(a+.6)*r2);ctx.stroke()}}
   for(let s=0;s<8;s++){const a=s*.785+u*.4,rr=(6+u*28+((s*5)%9))*sc;
    ctx.fillStyle=rgba(s%2?f.c1:'#ffd27d',(1-u)*.9);ctx.beginPath();ctx.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr,Math.max(1,2.5*(1-u)),0,7);ctx.fill()}}}}
function genBg(){tKey='';const kx=W/1400,ky=H/1000;stars=Array.from({length:Math.round(650*kx*ky)},()=>({x:rnd(-500,W+500),y:rnd(-500,H+500),r:Math.random()*1.3+.3,a:Math.random()*.55+.2}));
 neb=[[300,720,400,'90,60,170'],[1000,300,430,'30,110,160'],[760,520,300,'160,50,100'],[1260,860,330,'40,80,180'],[140,140,270,'50,130,140']].map(([x,y,r,c])=>[x*kx,y*ky,r*Math.max(kx,ky),c])}
// perspectiva opcional (UOPT.incl): el plano de la galaxia y el de cada sistema se ven inclinados (eje y comprimido)
const tlt=()=>!UOPT.incl?1:SYSM!=null?.56:.8;
const w2s=(x,y)=>[(x-cam.x)*cam.z+cw/2,(y-cam.y)*cam.z*tlt()+ch/2];
const s2w=(sx,sy)=>[(sx-cw/2)/cam.z+cam.x,(sy-ch/2)/(cam.z*tlt())+cam.y];
const pr=p=>SYSM!=null?Math.max(5,p.size*cam.z*.2):Math.max(2.5,p.size*Math.sqrt(cam.z)*.62);
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const habCol=h=>h>=.6?'#7be08f':h>=.3?'#f4c14e':'#ff7b6b';
const ICP={};for(const k of ['ore','fuel'])ICP[k]=new Path2D(ICON[k].match(/d="([^"]+)"/)[1]);
const fk=v=>v>=1000?(v/1000).toFixed(1).replace('.',',')+'k':String(Math.round(v));
// fila de recursos bajo el nombre del planeta: icono con su color y cantidad
function resRow(cx,y,items){ctx.font='600 11px "IBM Plex Sans",sans-serif';const ts=items.map(([k,v])=>fk(v)),ws=ts.map(t=>ctx.measureText(t).width),gap=9,iw=14;
 let x=cx-(ws.reduce((a,w)=>a+w+iw+3,0)+gap*(items.length-1))/2;ctx.textAlign='left';
 items.forEach(([k],i)=>{const im=RESART[k]&&IMG[RESART[k]];
  if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,x,y-11,iw,iw);
  else{ctx.save();ctx.translate(x,y-10);ctx.scale(.8,.8);ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(4,6,14,.9)';ctx.stroke(ICP[k]);ctx.fillStyle=rgba(RESC[k],.35);ctx.fill(ICP[k]);ctx.lineWidth=1.8;ctx.strokeStyle=RESC[k];ctx.stroke(ICP[k]);ctx.restore()}
  label(ts[i],x+iw+3,y,RESC[k]);x+=iw+3+ws[i]+gap});ctx.textAlign='center'}
function specGlyph(sp,x,y){const c=SPECS[sp].col;ctx.save();ctx.translate(x,y);
 ctx.fillStyle='#060a16';ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill();
 ctx.strokeStyle=c;ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle=c;ctx.beginPath();
 if(sp==='minero'){ctx.moveTo(0,-3.2);ctx.lineTo(3.2,0);ctx.lineTo(0,3.2);ctx.lineTo(-3.2,0);ctx.closePath();ctx.fill()}
 else if(sp==='industrial'){ctx.fillRect(-2.6,-2.6,5.2,5.2)}
 else if(sp==='cientifico'){ctx.arc(0,0,1.6,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,0,3.8,1.5,.6,0,7);ctx.stroke()}
 else if(sp==='fortaleza'){ctx.moveTo(-2.8,-2.8);ctx.lineTo(2.8,-2.8);ctx.lineTo(2.8,.2);ctx.lineTo(0,3.5);ctx.lineTo(-2.8,.2);ctx.closePath();ctx.fill()}
 else if(sp==='astillero'){ctx.moveTo(3.4,0);ctx.lineTo(-2.6,2.8);ctx.lineTo(-1.2,0);ctx.lineTo(-2.6,-2.8);ctx.closePath();ctx.fill()}
 ctx.restore()}
function label(t,x,y,c){t=tr(t);ctx.lineWidth=3;ctx.strokeStyle='rgba(4,6,14,.85)';ctx.strokeText(t,x,y);ctx.fillStyle=c;ctx.fillText(t,x,y)}
/* ---------- sistemas estelares en el mapa ---------- */
const starPx=S=>Math.max(3,(2.6+2*STARS[S.cls].r)*Math.sqrt(Math.max(.45,Math.min(cam.z,ZSYS))));
const lerpPath=(pts,k)=>{let L=0;const sg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);sg.push(d);L+=d}
 if(!L)return pts[pts.length-1];let t=k*L;for(let i=0;i<sg.length;i++){if(t<=sg[i]||i===sg.length-1){const u=sg[i]?Math.min(1,t/sg[i]):1;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]}t-=sg[i]}return pts[pts.length-1]};
// lo que sabes de un sistema: su dueño aparente y si lo has explorado
function sysSum(S){const ps=S.pl.map(P);let o=-1,bp=-1,known=false,mine=false;
 for(const p of ps){const k=G.known[p.id],ow=p.owner===0?0:k?k.o:-1,pop=p.owner===0?p.pop:k?k.pop:0;if(p.owner===0||k)known=true;if(ow===0)mine=true;if(ow>=0&&pop>bp){bp=pop;o=ow}}
 if(o<0){const st=G.ships.find(s=>isSta(s)&&s.at!=null&&P(s.at).sys===S.id&&visS.has(s.id));if(st)o=st.owner}
 return{ps,o,known,mine}}
const relCol=o=>o===0?col(0):o>0?(G.dip[o].met?(G.dip[o].state==='war'?'#ff6b5b':'#7be08f'):'#6d7894'):'#ff9340';
// semilla determinista para el cielo de cada sistema
function seedRng(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
let vigC=null,vigK='';
function drawVignette(){const k=cw+'x'+ch;if(k!==vigK){vigK=k;vigC=document.createElement('canvas');vigC.width=Math.ceil(cw/2);vigC.height=Math.ceil(ch/2);const g=vigC.getContext('2d'),w=vigC.width,h=vigC.height,gr=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.hypot(w,h)*.55);gr.addColorStop(0,'rgba(2,4,10,0)');gr.addColorStop(1,'rgba(2,4,10,.62)');g.fillStyle=gr;g.fillRect(0,0,w,h)}
 ctx.drawImage(vigC,0,0,cw,ch)}
function starGlyph(x,y,r,c,dim){const g=ctx.createRadialGradient(x,y,0,x,y,r*3.4);g.addColorStop(0,rgba(c,dim?.16:.5));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3.4,0,7);ctx.fill();
 const g2=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g2.addColorStop(0,'#fff');g2.addColorStop(1,dim?'#4a5470':c);ctx.fillStyle=g2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function selMarks(x,y,rr,isSel){ctx.save();const a0=isSel?(performance.now()/2400)%(Math.PI*2):0;ctx.strokeStyle=isSel?col(0):'rgba(255,255,255,.55)';ctx.lineWidth=isSel?2:1.4;
 for(let q=0;q<4;q++){const a=a0+q*Math.PI/2;ctx.beginPath();ctx.arc(x,y,rr,a-.38,a+.38);ctx.stroke()}ctx.restore()}
// vista galáctica: una estrella por sistema, con un punto por cada cuerpo
function drawGal(){const tn=lens==='trade'?tradeNet(0):null;
 for(const S of G.sys){const [x,y]=w2s(S.x,S.y);if(x<-80||y<-80||x>cw+80||y>ch+80)continue;
  const v=sysSum(S),st=STARS[S.cls],r=starPx(S),selHere=sel&&sel.k==='p'&&P(sel.id).sys===S.id,isHov=hov&&hov.k==='sys'&&hov.id===S.id;
  starGlyph(x,y,r,st.c,!v.known);
  let rc=null,rw=2,lt=S.name,lc=v.known?'rgba(205,214,236,.82)':'rgba(145,160,192,.55)';
  if(lens==='pol'||lens==='dip'){if(v.o>=0){rc=lens==='pol'?col(v.o):relCol(v.o);lc=rc}}
  else if(lens==='hab'){let b=-1;for(const p of v.ps)if((p.owner===0||G.known[p.id])&&!isGas(p)&&p.owner<=0)b=Math.max(b,hab(p,0));if(b>=0){rc=habCol(b);lc=rc;lt+=' · '+Math.round(b*100)+'%'}}
  else if(lens==='res'){const o=v.ps.filter(p=>(p.owner===0||G.known[p.id])&&!isGas(p)).reduce((a,p)=>a+Math.max(0,p.dOre),0);if(o>0){rc=RESC.ore;rw=1+Math.min(6,o/700);lt+=' · '+fk(o)}}
  else if(lens==='feat'){const w=wormOf(S.id)!=null&&v.known,kf=v.ps.some(p=>knownFeats(p).length),hf=v.ps.some(p=>G.known[p.id]&&hiddenFeats(p).length);rc=w?'#b68cff':kf?'#7be08f':hf?'#f4c14e':null;if(rc)lc=rc}
  else if(tn){const hb=tn.hubs.filter(h=>h.p.sys===S.id);if(hb.length){rc='#f4c14e';lc=rc;lt+=' · +'+fmt(hb.reduce((a,h)=>a+h.v,0))}}
  if(rc){ctx.strokeStyle=rc;ctx.lineWidth=rw;ctx.beginPath();ctx.arc(x,y,r+5+rw/2,0,7);ctx.stroke()}
  const n=v.ps.length;v.ps.forEach((p,i)=>{const a=Math.PI*.5+(i-(n-1)/2)*.48,rr=r+10,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr,k=G.known[p.id],ow=p.owner===0?0:k?k.o:-2;
   ctx.fillStyle=ow>=0?col(ow):ow===-1?(isGas(p)?'#8f9bb8':'#d2dbef'):'#3a4460';ctx.beginPath();ctx.arc(px,py,ow>=0?2.7:1.9,0,7);ctx.fill();
   if(sel&&sel.k==='p'&&sel.id===p.id){ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(px,py,4.5,0,7);ctx.stroke()}});
  if(v.ps.some(p=>p.owner===0&&p.yard)){ctx.fillStyle=col(0);ctx.fillRect(x+r+5,y-r-9,5,5)}
  if(v.ps.some(p=>p.gb&&(p.owner===0||p.gb.o===0||inR.has(p.id)))){ctx.strokeStyle='#ffb347';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+15,0,7);ctx.stroke()}
  if(v.ps.some(p=>p.owner>=0&&(p.owner===0||inR.has(p.id))&&besieged(p))){ctx.strokeStyle='#ff5a4a';ctx.lineWidth=2;ctx.setLineDash([2,4]);ctx.beginPath();ctx.arc(x,y,r+12,0,7);ctx.stroke();ctx.setLineDash([])}
  let tag=null,tc=null;
  if(G.crisis&&G.crisis.active&&G.crisis.p!=null&&P(G.crisis.p).sys===S.id){tag='Nexo de la Crisis';tc=col(CRI)}
  else if(G.pirates&&G.pirates.base!=null&&P(G.pirates.base).sys===S.id&&G.known[G.pirates.base]&&G.ships.some(s=>s.type==='pbase'&&s.at===G.pirates.base)){tag='Base pirata';tc=col(PIR)}
  else{const gt=G.f.find(f=>f.gate&&P(f.gate.p).sys===S.id&&(f.id===0||G.known[f.gate.p]));if(gt){tag='Puerta Estelar · '+gt.gate.left+' t';tc='#f4c14e'}}
  if(tag){ctx.font='700 11px "IBM Plex Sans",sans-serif';label(tag,x,y-r-16,tc)}
  if(selHere||isHov)selMarks(x,y,r+16,selHere);
  if((cam.z>.5&&(UOPT.labels==='todas'||v.o>=0))||v.mine||selHere||isHov){ctx.font=(selHere?'600 ':'')+'12px "IBM Plex Sans",sans-serif';label(v.known||cam.z>.75?lt:'?',x,y+r+24,lc)}}}
// nave visible en el mapa del sistema abierto (también la que sale de él durante la animación del turno)
function inSysV(s,gk){const S=SY(SYSM);if(shSys(s)===SYSM)return true;if(gk<1){const fr=glide.from.get(s.id);if(fr&&Math.hypot(fr[0]-S.x,fr[1]-S.y)<RJ+6)return true}return false}
// vista de sistema: estrella, órbitas, límite del sistema y puntos de salto
const jumpList=sid=>{const out=[];if(isLanes())for(const n of sysNeighbors(sid))if(wormOf(sid)!==n)out.push({id:n,w:false,pt:jumpPt(sid,n)});const w=wormOf(sid);if(w!=null&&sysKnown(sid))out.push({id:w,w:true,pt:wormPt(sid)});return out};
const sunR=S=>Math.max(12,RJ*cam.z*.072*(.75+.35*STARS[S.cls].r));
// etiqueta en placa oscura con una barra del color del dueño
function plate(t,x,y,c,bar,hl){t=tr(t);if(!bar){ctx.font=(hl?'600 ':'500 ')+'11.5px "IBM Plex Sans",sans-serif';ctx.textAlign='center';label(t,x,y,c);return}
 ctx.font=(hl?'600 ':'500 ')+'11.5px "IBM Plex Sans",sans-serif';const w=ctx.measureText(t).width+(bar?16:12),h=17,x0=x-w/2,y0=y-12;
 ctx.fillStyle=hl?'rgba(10,18,36,.9)':'rgba(4,8,18,.72)';ctx.beginPath();ctx.roundRect?ctx.roundRect(x0,y0,w,h,2):ctx.rect(x0,y0,w,h);ctx.fill();
 ctx.strokeStyle=hl?'rgba(255,255,255,.45)':'rgba(140,170,230,.16)';ctx.lineWidth=1;ctx.stroke();
 if(bar){ctx.fillStyle=bar;ctx.fillRect(x0,y0,3,h)}
 ctx.fillStyle=c;ctx.textAlign='center';ctx.fillText(t,x+(bar?2:0),y+1)}
// ---------- motor de neón: líneas con núcleo brillante y halo, dibujadas con WebGL2 y compuestas sobre el mapa ----------
// modo 0 continua, 1 discontinua (e1 trazo, e2 hueco), 2 con pulsos que avanzan (e1 separación, e2 velocidad en px/s)
const NEON=(()=>{let gl=null,cvN=null,ok=null,pr=null,vao=null,ib=null,n=0,data=new Float32Array(14*4096);const U={},t0=performance.now(),hc=new Map();
 const VS=`#version 300 es
layout(location=0) in vec2 cr;layout(location=1) in vec4 pp;layout(location=2) in vec4 cl;layout(location=3) in vec4 pm;layout(location=4) in vec2 ex;
uniform vec2 res;out vec2 vp;flat out vec4 vpp;flat out vec4 vc;flat out vec4 vpm;flat out vec2 vex;
void main(){vec2 a=pp.xy,b=pp.zw,d=b-a;float L=length(d);vec2 u=L>1e-4?d/L:vec2(1.,0.),nn=vec2(-u.y,u.x);float e=pm.x*.5+pm.y*2.2+1.5;
vec2 p=(cr.x<0.?a-u*e:b+u*e)+nn*cr.y*e;vp=p;vpp=pp;vc=cl;vpm=pm;vex=ex;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);}`;
 const FS=`#version 300 es
precision highp float;in vec2 vp;flat in vec4 vpp;flat in vec4 vc;flat in vec4 vpm;flat in vec2 vex;uniform float ut;uniform float dp;out vec4 o;
void main(){vec2 a=vpp.xy,d=vpp.zw-a;float L=max(length(d),1e-4);vec2 u=d/L,q=vp-a;float t=clamp(dot(q,u),0.,L),dist=length(q-u*t);
float w=vpm.x*.5,g=vpm.y,core=clamp((w-dist)*dp+.5,0.,1.),hl=g>0.?exp(-dist*dist/(g*g)):0.,m=1.,s=vpm.z+t;
if(vpm.w==1.)m=step(mod(s,vex.x+vex.y),vex.x);
vec3 c=mix(vc.rgb,vec3(1.),core*.35);float al=core+hl*.55;
if(vpm.w==2.){float ph=fract((s-ut*vex.y)/vex.x),pk=smoothstep(0.,.03,ph)*(1.-smoothstep(.03,.12,ph));c=mix(c,vec3(1.),pk*.7);al+=pk*(core*.8+hl*.6);}
al*=m*vc.a;o=vec4(c*al,al);}`;
 function init(){try{cvN=document.createElement('canvas');gl=cvN.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));
  for(const k of ['res','ut','dp'])U[k]=gl.getUniformLocation(pr,k);
  vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const cb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,cb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(const [l,k,of] of [[1,4,0],[2,4,16],[3,4,32],[4,2,48]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,56,of);gl.vertexAttribDivisor(l,1)}
  gl.bindVertexArray(null);cvN.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});return true}catch(e){console.warn('Neón desactivado:',e.message||e);return false}}
 const rgb=h=>{let v=hc.get(h);if(!v){v=[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];hc.set(h,v)}return v};
 function line(x1,y1,x2,y2,c,a,w,g,md,e1,e2,s0){if(Math.max(x1,x2)<-30||Math.min(x1,x2)>cw+30||Math.max(y1,y2)<-30||Math.min(y1,y2)>ch+30)return;
  if((n+1)*14>data.length){const d=new Float32Array(data.length*2);d.set(data);data=d}
  const k=n*14,C=rgb(c);data[k]=x1;data[k+1]=y1;data[k+2]=x2;data[k+3]=y2;data[k+4]=C[0];data[k+5]=C[1];data[k+6]=C[2];data[k+7]=a;
  data[k+8]=w;data[k+9]=g||0;data[k+10]=s0||0;data[k+11]=md||0;data[k+12]=e1||0;data[k+13]=e2||0;n++}
 // elipse (círculo si rx==ry) como polilínea con el recorrido acumulado para los trazos
 function ring(x,y,rx,ry,c,a,w,g,md,e1,e2){if(x+rx<-30||x-rx>cw+30||y+ry<-30||y-ry>ch+30)return;const N=Math.max(24,Math.min(220,Math.round(rx*.35)));let px=x+rx,py=y,s=0;
  for(let i=1;i<=N;i++){const an=i/N*Math.PI*2,qx=x+Math.cos(an)*rx,qy=y+Math.sin(an)*ry;line(px,py,qx,qy,c,a,w,g,md,e1,e2,s);s+=Math.hypot(qx-px,qy-py);px=qx;py=qy}}
 function flush(c2){if(!n||!ok)return void(n=0);const W_=Math.round(cw*dpr),H_=Math.round(ch*dpr);if(cvN.width!==W_||cvN.height!==H_){cvN.width=W_;cvN.height=H_}
  gl.viewport(0,0,W_,H_);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(pr);gl.uniform2f(U.res,cw,ch);gl.uniform1f(U.ut,(performance.now()-t0)/1000);gl.uniform1f(U.dp,dpr);
  gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,n*14),gl.STREAM_DRAW);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.bindVertexArray(null);n=0;
  c2.save();c2.setTransform(1,0,0,1,0,0);c2.globalCompositeOperation='lighter';c2.drawImage(cvN,0,0);c2.restore()}
 return{on(){if(UOPT.fx!=='alta')return false;if(ok===null)ok=init();return ok},begin(){n=0},line,ring,flush}})();
// cielo de cada sistema: nebulosa y estrellas nítidas a la resolución de la pantalla (se genera una vez por sistema y tamaño)
let skyC=null,skyK='';
function buildSky(S){const c=document.createElement('canvas'),w=c.width=Math.round(cw*1.2*dpr),h=c.height=Math.round(ch*1.2*dpr),g=c.getContext('2d'),R_=seedRng((G.opt.seed||'x')+'|cielo|'+S.id),hi=UOPT.fx==='alta';
 const tones=['40,150,165','55,95,195','115,70,185','30,125,115','150,60,125','70,130,210'],t1=tones[Math.floor(R_()*tones.length)],t2=tones[Math.floor(R_()*tones.length)];
 g.globalCompositeOperation='lighter';
 for(let i=0;i<(hi?7:3);i++){const x=R_()*w,y=R_()*h,r=(.25+R_()*.45)*Math.max(w,h),t=i%2?t1:t2,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${t},${(.07+R_()*.07).toFixed(3)})`);gr.addColorStop(.6,`rgba(${t},.025)`);gr.addColorStop(1,`rgba(${t},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 const sc=['255,255,255','205,222,255','255,238,210','255,214,196','190,206,255'],N=Math.round(w*h/(hi?1700:3200));
 for(let i=0;i<N;i++){const x=Math.floor(R_()*w),y=Math.floor(R_()*h),q=R_(),a=(.25+R_()*.7).toFixed(2),cc=sc[i%5];
  if(q<.015&&hi){const r=3+R_()*4*dpr,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${cc},.9)`);gr.addColorStop(.25,`rgba(${cc},.25)`);gr.addColorStop(1,`rgba(${cc},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
  else{g.fillStyle=`rgba(${cc},${a})`;const z=q<.12?2:1;g.fillRect(x,y,z,z)}}
 return c}
function drawSysSky(S){const k=S.id+'|'+cw+'x'+ch+'|'+dpr+'|'+UOPT.fx;if(k!==skyK){skyK=k;skyC=buildSky(S)}
 const ox=Math.max(-cw*.1,Math.min(cw*.1,-(cam.x-S.x)*cam.z*.05)),oy=Math.max(-ch*.1,Math.min(ch*.1,-(cam.y-S.y)*cam.z*.05));
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(skyC,Math.round((-cw*.1+ox)*dpr),Math.round((-ch*.1+oy)*dpr));ctx.restore();
 const st=STARS[S.cls],[x,y]=w2s(S.x,S.y),R=Math.max(cw,ch)*.8,gr=ctx.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,rgba(st.c,.08));gr.addColorStop(.5,rgba(st.c,.02));gr.addColorStop(1,rgba(st.c,0));ctx.fillStyle=gr;ctx.fillRect(0,0,cw,ch)}
// vista de sistema: órbitas finas, límite tenue, estrella con corona y salidas de las rutas estelares
// objetos espaciales del sistema abierto: dibujo, panel y selección
const OBC={geo:'#c58cff',pla:'#a9c4d6',ast:'#b9a58a',met:'#c9ced8',cri:'#7fe3ff',com:'#bfe8ff',gas:'#5fd6b0',pec:'#9aa0ad',neg:'#ff9a4a'};
const YN={ore:'mineral',cry:'cristal',sci:'ciencia',cr:'créditos'};
const yTxt=y=>Object.entries(y).map(([k,v])=>`+${v} ${YN[k]}`).join(' · ');
// forma irregular de roca, estable para cada objeto
function rockPath(R_,n,r){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(.72+R_()*.36);pts.push([Math.cos(a)*rr,Math.sin(a)*rr])}return pts}
function fillPoly(pts){ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath()}
const obU=()=>Math.max(6,cam.z*.85);
function drawObs(S){if(!S.ob||!S.ob.length||!sysKnown(S.id))return;const T=tlt(),[cx,cy]=w2s(S.x,S.y),z=cam.z,t=performance.now()/1000,hi=UOPT.fx==='alta';
 S.ob.forEach((ob,i)=>{const R_=seedRng((G.opt.seed||'x')+'|obd|'+S.id+'|'+i),p=obPos(S,ob),[x,y]=w2s(p.x,p.y),c=OBC[ob.k],isS=sel&&sel.k==='o'&&sel.id===obKey(S.id,i),isH=hov&&hov.k==='ob'&&hov.id===obKey(S.id,i),u=obU();
  ctx.save();
  if(ob.k==='ast'){// anillo de rocas a lo largo de su órbita, con el yacimiento marcado
   const d=ob.r*z,N=hi?420:200;for(let k=0;k<N;k++){const a=R_()*Math.PI*2,rr=d*(1+(R_()-.5)*.12),s=.8+R_()*2;ctx.fillStyle=`rgba(${R_()<.5?'200,180,150':'160,150,138'},${(.45+R_()*.5).toFixed(2)})`;ctx.fillRect(cx+Math.cos(a)*rr-s/2,cy+Math.sin(a)*rr*T-s/2,s,s)}
   ctx.translate(x,y);for(let k=0;k<4;k++){ctx.save();ctx.translate((R_()-.5)*u*2.2,(R_()-.5)*u*1.4);ctx.fillStyle=k?'#8d7d6a':'#b9a58a';ctx.strokeStyle='rgba(0,0,0,.5)';fillPoly(rockPath(R_,7,u*(k?.45:.8)));ctx.fill();ctx.stroke();ctx.restore()}}
  else if(ob.k==='met'||ob.k==='cri'||ob.k==='geo'){const cz=ob.k!=='met',gv=ob.k==='geo';ctx.translate(x,y);ctx.rotate(t*.05*(R_()<.5?1:-1));const pts=rockPath(R_,cz?6:10,u*1.3);
   if(cz){ctx.shadowColor=c;ctx.shadowBlur=hi?14:6}
   const g=ctx.createLinearGradient(-u,-u,u,u);g.addColorStop(0,cz?(gv?'#f1dcff':'#d6f7ff'):'#eef1f6');g.addColorStop(.5,cz?(gv?'#9a5ad6':'#46a9d6'):'#8b93a3');g.addColorStop(1,cz?(gv?'#2a1440':'#3b2a7a'):'#3c414c');
   ctx.fillStyle=g;fillPoly(pts);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle=cz?(gv?'rgba(230,200,255,.7)':'rgba(190,240,255,.7)'):'rgba(255,255,255,.25)';ctx.lineWidth=1;ctx.stroke();
   if(cz){ctx.strokeStyle=gv?'rgba(240,215,255,.55)':'rgba(220,250,255,.55)';ctx.beginPath();for(let k=0;k<3;k++){const a=R_()*7;ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*u,Math.sin(a)*u)}ctx.stroke()}
   else{ctx.fillStyle='rgba(20,22,28,.55)';for(let k=0;k<3;k++){ctx.beginPath();ctx.arc((R_()-.5)*u,(R_()-.5)*u,u*(.12+R_()*.15),0,7);ctx.fill()}}}
  else if(ob.k==='pla'){ctx.translate(x,y);const rr=u*1.15,g=ctx.createRadialGradient(-rr*.35,-rr*.35,rr*.1,0,0,rr);g.addColorStop(0,'#e6f2fa');g.addColorStop(.6,'#8fa9bd');g.addColorStop(1,'#33424f');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rr,0,7);ctx.fill();
   ctx.fillStyle='rgba(40,55,70,.45)';for(let k=0;k<4;k++){ctx.beginPath();ctx.arc((R_()-.5)*rr*1.1,(R_()-.5)*rr*1.1,rr*(.1+R_()*.14),0,7);ctx.fill()}ctx.strokeStyle='rgba(200,230,255,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,rr,0,7);ctx.stroke()}
  else if(ob.k==='com'){const ang=Math.atan2(y-cy,x-cx);ctx.translate(x,y);ctx.globalCompositeOperation='lighter';
   for(let k=0;k<2;k++){const L=u*(k?5:8),w=u*(k?.9:.6);ctx.save();ctx.rotate(ang+(k?.18:0));const g=ctx.createLinearGradient(0,0,L,0);g.addColorStop(0,k?'rgba(140,200,255,.35)':'rgba(220,240,255,.55)');g.addColorStop(1,'rgba(140,200,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-w*.4);ctx.quadraticCurveTo(L*.5,-w,L,0);ctx.quadraticCurveTo(L*.5,w,0,w*.4);ctx.fill();ctx.restore()}
   const g=ctx.createRadialGradient(0,0,0,0,0,u*1.2);g.addColorStop(0,'#ffffff');g.addColorStop(.3,'rgba(190,232,255,.8)');g.addColorStop(1,'rgba(190,232,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,u*1.2,0,7);ctx.fill()}
  else if(ob.k==='gas'){ctx.translate(x,y);ctx.globalCompositeOperation='lighter';for(let k=0;k<(hi?7:4);k++){const ox=(R_()-.5)*u*4,oy=(R_()-.5)*u*2.6,rr=u*(1.6+R_()*1.8),g=ctx.createRadialGradient(ox,oy,0,ox,oy,rr),pl=1+.12*Math.sin(t*.6+k);
    g.addColorStop(0,rgba(k%2?'#5fd6b0':'#4aa8d8',.22*pl));g.addColorStop(1,rgba('#5fd6b0',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(ox,oy,rr,0,7);ctx.fill()}}
  else if(ob.k==='pec'){ctx.translate(x,y);ctx.rotate(R_()*7+t*.03);ctx.fillStyle='#4b505c';ctx.strokeStyle='#9aa0ad';ctx.lineWidth=1;
   ctx.beginPath();ctx.moveTo(u*1.6,0);ctx.lineTo(u*.4,u*.5);ctx.lineTo(-u*.2,u*.2);ctx.lineTo(-u*.5,u*.6);ctx.lineTo(-u*1.4,u*.3);ctx.lineTo(-u*1.1,-u*.2);ctx.lineTo(-u*.2,-u*.5);ctx.lineTo(u*.4,-u*.5);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.translate(-u*2.2,u*.4);ctx.rotate(.6);ctx.fillRect(-u*.4,-u*.2,u*.8,u*.4);ctx.strokeRect(-u*.4,-u*.2,u*.8,u*.4);if(hi&&Math.sin(t*3+i)>.6){ctx.fillStyle='#ff6a4a';ctx.beginPath();ctx.arc(u*1.6,0,1.5,0,7);ctx.fill()}}
  else if(ob.k==='neg'){ctx.translate(x,y);ctx.scale(1,.5);ctx.rotate(t*.4);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(0,0,u*.6,0,0,u*2.2);g.addColorStop(0,'rgba(255,170,80,.9)');g.addColorStop(.45,'rgba(255,110,40,.35)');g.addColorStop(1,'rgba(255,90,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,u*2.2,0,7);ctx.fill();
   ctx.globalCompositeOperation='source-over';ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,y,u*.7,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,140,.8)';ctx.lineWidth=1;ctx.stroke()}
  ctx.restore();
  // estación de extracción y nombre
  if(ob.o>=0){ctx.save();ctx.translate(x+u*1.7,y-u*1.3);ctx.scale(.8,.8);ctx.fillStyle='#0a1020';ctx.strokeStyle=col(ob.o);ctx.lineWidth=2;ctx.fill(SP.est);ctx.stroke(SP.est);ctx.restore()}
  if(isS||isH){ctx.strokeStyle=isS?col(0):'rgba(255,255,255,.55)';ctx.lineWidth=1.4;ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(x,y,u*2+6,0,7);ctx.stroke();ctx.setLineDash([])}
  if(ob.o>=0||isS||isH){ctx.font='600 10.5px "IBM Plex Sans",sans-serif';ctx.textAlign='center';label(SOBJ[ob.k].n+(ob.o>=0?' · '+(ob.o===0?'tu estación':RC(ob.o).n):''),x,y+u*2+12,ob.o>=0?col(ob.o):isS||isH?'#fff':rgba(c,.8))}})}
function obIcon(k,s=56){const c=OBC[k];return `<svg width="${s}" height="${s}" viewBox="-14 -14 28 28" aria-hidden="true">${{
 ast:`<g fill="${c}" stroke="#000" stroke-opacity=".4"><path d="M-9-2l3-3 4 1 1 4-4 2-4-1z"/><path d="M2 3l3-2 4 1 0 4-4 2-3-2z" opacity=".8"/><path d="M1-8l3-1 2 2-1 3-3 0z" opacity=".7"/></g><ellipse rx="12" ry="5" fill="none" stroke="${c}" stroke-opacity=".35" stroke-dasharray="1 2"/>`,
 met:`<path d="M-8-3l4-6 7 1 5 5-1 7-6 4-7-1-3-5z" fill="#9aa1b0" stroke="#e8ecf3" stroke-opacity=".5"/><circle cx="-2" cy="1" r="2" fill="#555b66"/><circle cx="4" cy="-3" r="1.4" fill="#555b66"/>`,
 cri:`<path d="M0-11l6 5 1 8-7 8-6-6 0-9z" fill="#46a9d6" stroke="#d6f7ff"/><path d="M0-11v21M-6-3l13 5" stroke="#d6f7ff" stroke-opacity=".6"/>`,
 com:`<path d="M-3 0Q4-6 13-9Q6-2 13 7Q4 4-3 0z" fill="#9fd4ff" opacity=".45"/><circle cx="-4" cy="0" r="4" fill="#fff"/>`,
 gas:`<circle cx="-4" cy="-2" r="7" fill="#5fd6b0" opacity=".35"/><circle cx="4" cy="2" r="8" fill="#4aa8d8" opacity=".3"/><circle cx="0" cy="-4" r="5" fill="#5fd6b0" opacity=".35"/>`,
 pec:`<path d="M10 0L3 3-1 1-3 4-9 2-7-1-1-3 3-3z" fill="#4b505c" stroke="#c0c6d2"/><rect x="-13" y="2" width="5" height="3" fill="#4b505c" stroke="#c0c6d2" transform="rotate(30 -10 3)"/>`,
 geo:`<path d="M0-11l6 5 1 8-7 8-6-6 0-9z" fill="#9a5ad6" stroke="#f1dcff"/><path d="M0-11v21M-6-3l13 5" stroke="#f1dcff" stroke-opacity=".6"/>`,
 pla:`<circle r="9" fill="#8fa9bd" stroke="#e6f2fa" stroke-opacity=".5"/><circle cx="-3" cy="-2" r="2" fill="#4a5e70"/><circle cx="3" cy="3" r="1.5" fill="#4a5e70"/>`,
 neg:`<ellipse rx="12" ry="5" fill="none" stroke="#ff9a4a" stroke-width="2.5" opacity=".8"/><circle r="4.5" fill="#000" stroke="#ffc890"/>`}[k]}</svg>`}
function obHTML(S,i){const ob=S.ob[i],O=SOBJ[ob.k],w=obWhy(0,S,ob),h=obHub(0,S),own=ob.o===0;
 const msg={sistema:'Para construir aquí, el sistema tiene que ser tuyo: coloniza uno de sus planetas o levanta una estación orbital.',coste:`Faltan recursos (${OB_COST.cr} cr y ${OB_COST.ore} de mineral${h?' en '+h.name:''}).`,otro:ob.o>=0?`Explotado por ${emp(ob.o)}.`:""}[w]||'';
 return `<div class="hd"><div class="obi">${obIcon(ob.k,56)}</div><div><h2>${O.n}</h2><p class="sub">Sistema ${S.name} · ${own?'<span class="good">estación de extracción tuya</span>':ob.o>=0?dot(ob.o)+emp(ob.o):'sin explotar'}</p></div></div>${sysNavHTML(P(S.pl[0]))}
 <p class="note" style="margin:8px 0">${O.d}</p>
 <div class="kv"><div><small>${own?'Produce':'Producción con estación'}</small><b class="good">${yTxt(obYield(0,ob.k))} /turno</b></div><div><small>Destino</small><b>${ob.k==='ast'||ob.k==='met'||ob.k==='pec'?(h?'mineral a '+h.name:'tu planeta principal'):'tu imperio'}</b></div></div>
 ${own?`<p class="note">La estación trabaja sola cada turno. Si otro imperio se queda con el sistema, también se quedará con ella. La Ingeniería mejora su rendimiento.</p>`:ob.o>=0?`<p class="note">${msg}</p>`:`<div class="tile" style="margin-top:10px"><b>Estación de extracción</b><small>Una plataforma automática que explota este objeto para siempre.${ob.k==='pec'?' Al montarla, recuperas además 60 de mineral y 60 de ciencia del pecio.':''} · ${costH(OB_COST)}</small>${msg?`<small class="bad">${msg}</small>`:''}<div class="btns"><button class="pri" data-a="obuild" data-id="${obKey(S.id,i)}" ${w?'disabled':''}>Construir estación</button></div></div>`}`}
// aspecto propio de cada tipo de sistema (pre: bajo la estrella; post: sobre ella)
function drawSysVar(S,x,y,r,T,ph){const sv=S.sv;if(!sv||!sysKnown(S.id))return;const z=cam.z,R=RJ*z,t=performance.now()/1000,hi=UOPT.fx==='alta',R_=seedRng((G.opt.seed||'x')+'|svd|'+S.id),hue=S.sh||200;
 ctx.save();
 if(ph==='pre'){
  if(sv==='neb'||sv==='ion'){ctx.globalCompositeOperation='lighter';const n=hi?7:4;for(let i=0;i<n;i++){const a=R_()*7,d=R_()*R*.85,cx=x+Math.cos(a)*d,cy=y+Math.sin(a)*d*T,rr=R*(.25+R_()*.35),h=sv==='ion'?270+R_()*40:(hue+R_()*70)%360,g=ctx.createRadialGradient(cx,cy,0,cx,cy,rr);
    g.addColorStop(0,`hsla(${h},75%,58%,${sv==='ion'?.09:.13})`);g.addColorStop(1,`hsla(${h},75%,58%,0)`);ctx.fillStyle=g;ctx.fillRect(cx-rr,cy-rr,rr*2,rr*2)}
   if(sv==='ion'){ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const ph2=(t*.7+i*.37)%1;const a=R_()*7,d=R*(.3+R_()*.6);if(ph2>.12)continue;const sx=x+Math.cos(a)*d,sy=y+Math.sin(a)*d*T;
     ctx.strokeStyle=`rgba(200,170,255,${(1-ph2/.12)*.85})`;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(sx,sy);let px=sx,py=sy;for(let k=0;k<7;k++){px+=(R_()-.5)*R*.12;py+=(R_()-.5)*R*.12*T+R*.02;ctx.lineTo(px,py)}ctx.stroke()}}}
  if(sv==='dis'||sv==='met'){const r0=ORB0*.5*z,r1=RJ*.85*z;ctx.translate(x,y);ctx.scale(1,T);const g=ctx.createRadialGradient(0,0,r0,0,0,r1);const c=sv==='dis'?'190,150,110':'165,170,180';
   g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.35,`rgba(${c},.17)`);g.addColorStop(.7,`rgba(${c},.09)`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r1,0,7);ctx.arc(0,0,r0,0,7,true);ctx.fill();
   const N=hi?700:300;for(let i=0;i<N;i++){const a=R_()*7+t*.004*(1+R_()),d=r0+(r1-r0)*Math.pow(R_(),.8),s=.7+R_()*1.6;ctx.fillStyle=`rgba(${c},${(.4+R_()*.5).toFixed(2)})`;ctx.fillRect(Math.cos(a)*d,Math.sin(a)*d,s,s)}}
  if(sv==='oor'){{ctx.save();ctx.translate(x,y);ctx.scale(1,T);const g=ctx.createRadialGradient(0,0,R*.8,0,0,R*1.12);g.addColorStop(0,'rgba(170,215,255,0)');g.addColorStop(.5,'rgba(170,215,255,.1)');g.addColorStop(1,'rgba(170,215,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.12,0,7);ctx.fill();ctx.restore()}
   const N=hi?700:300;for(let i=0;i<N;i++){const a=R_()*7,d=R*(.86+R_()*.24),s=.7+R_()*1.5;ctx.fillStyle=`rgba(200,230,255,${(.4+R_()*.5).toFixed(2)})`;ctx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d*T,s,s)}}
  if(sv==='rui'){const rr=(ORB0+ORBD*.5+ (S.pl.length>1?ORBD:0))*z+R_()*0,a0=S.sa||0;ctx.translate(x,y);ctx.scale(1,T);ctx.lineCap='butt';
   for(let i=0;i<5;i++){const s=a0+i*1.13+R_()*.3,e=s+.35+R_()*.45;ctx.strokeStyle='rgba(120,135,160,.55)';ctx.lineWidth=Math.max(3,z*.9);ctx.beginPath();ctx.arc(0,0,rr,s,e);ctx.stroke();
    ctx.strokeStyle='rgba(170,220,255,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,rr-Math.max(1.5,z*.45),s,e);ctx.stroke();
    for(let k=0;k<4;k++){const aa=s+(e-s)*R_();ctx.fillStyle=Math.sin(t*2+i*3+k)>.3?'rgba(255,210,120,.9)':'rgba(255,210,120,.25)';ctx.fillRect(Math.cos(aa)*rr-1,Math.sin(aa)*rr-1,2,2)}}}}
 else{
  if(sv==='bin'){const keys=Object.keys(STARS).filter(k=>k!==S.cls),c2=STARS[keys[hue%keys.length]].c,a=(S.sa||0)+t*.03,d=ORB0*.48*z,cx=x+Math.cos(a)*d,cy=y+Math.sin(a)*d*T,r2=Math.max(5,r*.5);
   ctx.globalCompositeOperation='lighter';let g=ctx.createRadialGradient(cx,cy,r2*.6,cx,cy,r2*4);g.addColorStop(0,rgba(c2,.5));g.addColorStop(.3,rgba(c2,.12));g.addColorStop(1,rgba(c2,0));ctx.fillStyle=g;ctx.fillRect(cx-r2*4,cy-r2*4,r2*8,r2*8);
   ctx.globalCompositeOperation='source-over';g=ctx.createRadialGradient(cx,cy,0,cx,cy,r2);g.addColorStop(0,'#fffdf6');g.addColorStop(.65,c2);g.addColorStop(1,rgba(c2,.85));ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r2,0,7);ctx.fill()}
  if(sv==='pul'){ctx.globalCompositeOperation='lighter';const a=t*.9;for(const s of [0,Math.PI]){ctx.save();ctx.translate(x,y);ctx.scale(1,T);ctx.rotate(a+s);const L=R*1.05,g=ctx.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(200,225,255,.45)');g.addColorStop(1,'rgba(160,200,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(L,-L*.05);ctx.lineTo(L,L*.05);ctx.closePath();ctx.fill();ctx.restore()}
   const g=ctx.createRadialGradient(x,y,0,x,y,r*1.6);g.addColorStop(0,'rgba(220,235,255,.6)');g.addColorStop(1,'rgba(160,200,255,0)');ctx.fillStyle=g;ctx.fillRect(x-r*1.6,y-r*1.6,r*3.2,r*3.2)}
  if(sv==='fla'){ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=(S.sa||0)+i*1.7+Math.sin(t*.2+i)*.2,k=.5+.5*Math.sin(t*(.6+i*.13)+i*2),h=r*(.5+k*1.1);if(k<.15)continue;
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle=`rgba(255,${150+i*15},70,${.35+k*.4})`;ctx.lineWidth=Math.max(1.5,r*.14);ctx.beginPath();ctx.moveTo(r*.95,-r*.3);ctx.quadraticCurveTo(r+h*1.4,0,r*.95,r*.3);ctx.stroke();ctx.restore()}}}
 ctx.restore()}
function drawSysIn(){
 const S=SY(SYSM),[x,y]=w2s(S.x,S.y),T=tlt(),R=RJ*cam.z,st=STARS[S.cls],v=sysSum(S),r=sunR(S),hi=UOPT.fx==='alta',NE=NEON.on(),oc=v.o>=0?(lens==='dip'?relCol(v.o):col(v.o)):null,jl=jumpList(S.id);
 // luz de la estrella sobre el sistema
 ctx.save();ctx.translate(x,y);ctx.scale(1,T);
 let g=ctx.createRadialGradient(0,0,0,0,0,R*1.1);g.addColorStop(0,rgba(st.c,hi?.1:.06));g.addColorStop(.35,rgba(st.c,.03));g.addColorStop(1,rgba(st.c,0));
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.1,0,7);ctx.fill();ctx.restore();
 // límite del sistema: un trazo fino y discreto (del color del dueño en la vista política)
 ctx.strokeStyle=oc&&lens==='pol'?rgba(oc,.38):'rgba(140,165,215,.22)';ctx.lineWidth=1;ctx.setLineDash([2,5]);ctx.beginPath();ctx.ellipse(x,y,R,R*T,0,0,7);ctx.stroke();ctx.setLineDash([]);
 // órbitas: líneas de un píxel; la de un planeta con dueño, apenas teñida de su color
 for(const id of S.pl){const p=P(id),d=Math.hypot(p.x-S.x,p.y-S.y)*cam.z,k=G.known[id],o=p.owner===0?0:k?k.o:-1;
  ctx.strokeStyle=o>=0?rgba(col(o),.3):'rgba(170,190,230,.13)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,d,d*T,0,0,7);ctx.stroke()}
 drawSysVar(S,x,y,r,T,'pre');
 drawObs(S);
 // salidas de las rutas: una línea que se pierde hacia el sistema vecino
 for(const j of jl){const [jx,jy]=w2s(j.pt.x,j.pt.y),isH=hov&&hov.k==='jp'&&hov.from===S.id&&hov.id===j.id,dx=jx-x,dy=jy-y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,jc=j.w?'#b68cff':'#8cb9ff',L=Math.max(cw,ch)*.4;
  if(NE){const K=8;for(let i=0;i<K;i++){const a0=7+L*i/K,a1=7+L*(i+1)/K;NEON.line(jx+ux*a0,jy+uy*a0,jx+ux*a1,jy+uy*a1,isH?'#ffffff':jc,(isH?.9:.6)*(1-i/K),1,3,j.w?1:2,j.w?7:80,j.w?5:40,a0)}}
  else{const lg=ctx.createLinearGradient(jx,jy,jx+ux*L,jy+uy*L);lg.addColorStop(0,rgba(jc,isH?.8:.45));lg.addColorStop(1,rgba(jc,0));ctx.strokeStyle=lg;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(jx+ux*7,jy+uy*7);ctx.lineTo(jx+ux*L,jy+uy*L);ctx.stroke()}}
 if(NE)NEON.flush(ctx);
 // estrella: corona suave, disco con el borde más intenso y un leve latido
 const dim=!v.known,sc=dim?'#5d6884':st.c,t=performance.now()/1000;
 if(!dim){ctx.save();ctx.globalCompositeOperation='lighter';const cr=r*(4.2+(hi?.15*Math.sin(t*1.1):0));
  g=ctx.createRadialGradient(x,y,r*.8,x,y,cr);g.addColorStop(0,rgba(sc,.55));g.addColorStop(.18,rgba(sc,.2));g.addColorStop(.5,rgba(sc,.05));g.addColorStop(1,rgba(sc,0));ctx.fillStyle=g;ctx.fillRect(x-cr,y-cr,cr*2,cr*2);
  if(T<1){ctx.translate(x,y);ctx.scale(1,.05);g=ctx.createRadialGradient(0,0,0,0,0,r*14);g.addColorStop(0,'rgba(255,255,255,.4)');g.addColorStop(.3,rgba(sc,.12));g.addColorStop(1,rgba(sc,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*14,0,7);ctx.fill()}
  ctx.restore()}
 g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,dim?'#9aa3bb':'#fffdf6');g.addColorStop(.6,dim?'#6b7490':'#fff3d6');g.addColorStop(.88,dim?'#4a5470':sc);g.addColorStop(1,dim?'#363d52':rgba(sc,.9));
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 drawSysVar(S,x,y,r,T,'post');
 // salidas: rombo pequeño y el nombre del destino en texto
 ctx.font='600 11px Oxanium,sans-serif';
 for(const j of jl){const [jx,jy]=w2s(j.pt.x,j.pt.y),isH=hov&&hov.k==='jp'&&hov.from===S.id&&hov.id===j.id,dx=jx-x,dy=jy-y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,jc=j.w?'#b68cff':'#8cb9ff';
  ctx.save();ctx.translate(jx,jy);ctx.rotate(Math.PI/4);const z=isH?6:4.5;ctx.fillStyle='#070c18';ctx.strokeStyle=isH?'#fff':jc;ctx.lineWidth=1.3;ctx.fillRect(-z,-z,2*z,2*z);ctx.strokeRect(-z,-z,2*z,2*z);ctx.restore();
  const nm=(j.w?'Gusano · ':'')+(sysKnown(j.id)?SY(j.id).name:'Sin explorar'),o2=sysKnown(j.id)?sysSum(SY(j.id)).o:-1;
  ctx.textAlign=ux<-.35?'left':ux>.35?'right':'center';label(nm+' ›',jx-ux*12,jy-uy*14+(uy>.35?-2:uy<-.35?11:4),isH?'#fff':o2>=0?col(o2):j.w?'#c9a8ff':'rgba(170,200,250,.85)')}
 ctx.textAlign='center';
 // nombre del sistema sobre el límite
 ctx.save();ctx.font='600 14px Oxanium,sans-serif';if('letterSpacing' in ctx)ctx.letterSpacing='3px';
 label(S.name.toUpperCase()+(v.known?'':' · SIN EXPLORAR'),x,y-R*T-14,oc||'rgba(210,220,245,.85)');
 if('letterSpacing' in ctx)ctx.letterSpacing='0px';ctx.restore()}
// barra con el sistema actual y botón para volver a la galaxia
let sbKey='';
function syncSysBar(){const b=$('#sysbar');if(!b)return;const S=sysV()?camSys():null,k=S?S.id+'|'+sysKnown(S.id):'';if(k===sbKey)return;sbKey=k;b.hidden=!S;
 if(S)b.innerHTML=`<span><b>${S.name}</b> · ${STARS[S.cls].n}${svOf(S)&&sysKnown(S.id)?' · <span style="color:#ffc65a">'+svOf(S).n+'</span>':''} · ${S.pl.length} cuerpo${S.pl.length>1?'s':''}</span><button data-a="galaxy">Vista galáctica</button>`}
function sysNavHTML(p){const S=SY(p.sys);if(!S)return '';
 return `${svOf(S)&&sysKnown(S.id)?`<div class="svb" title="${svOf(S).x}"><b>${svOf(S).n}</b><span>${svOf(S).d}</span></div>`:''}<div class="sysnav"><span>Sistema <b>${S.name}</b> · ${STARS[S.cls].n.toLowerCase()}</span><span class="sysb">${S.pl.map(id=>{const q=P(id),k=G.known[id],o=q.owner===0?0:k?k.o:-2;return `<button data-sp="${id}" class="${id===p.id?'on':''}" title="${q.name}">${ROMAN[q.orb]||'·'}${o>=0?`<i style="background:${col(o)}"></i>`:''}</button>`}).join('')}<button data-a="entersys" data-id="${S.id}" title="Ver el sistema en el mapa">◎</button></span></div>${S.ob&&S.ob.length&&sysKnown(S.id)?`<div class="obnav">${S.ob.map((ob,i)=>`<button data-ob="${obKey(S.id,i)}" class="${sel&&sel.k==='o'&&sel.id===obKey(S.id,i)?'on':''}" title="${SOBJ[ob.k].n}${ob.o>=0?' · explotado':' · sin explotar'}">${obIcon(ob.k,18)}<span>${SOBJ[ob.k].n}</span>${ob.o>=0?`<i style="background:${col(ob.o)}"></i>`:''}</button>`).join('')}</div>`:''}`}
function draw(){if(!G||!cw)return;if(SYSM!=null){cam.z=sysFit()*sysZ;clampSys()}syncSysBar();const me=col(0),ids=new Set(selIds());
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#04060e';ctx.fillRect(0,0,cw,ch);NEON.begin();
 const SV=sysV(),SS=SV?SY(SYSM):null;
 if(SV)drawSysSky(SS);
 for(const [x,y,r,c] of SV?[]:neb){const [sx,sy]=w2s(x,y),R=r*cam.z,g=ctx.createRadialGradient(sx,sy,0,sx,sy,R);g.addColorStop(0,`rgba(${c},.24)`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(sx-R,sy-R,2*R,2*R)}
 for(const s of SV?[]:stars){const x=(s.x-cam.x)*cam.z*.5+cw/2,y=(s.y-cam.y)*cam.z*.5+ch/2;if(x<0||y<0||x>cw||y>ch)continue;ctx.fillStyle=`rgba(220,230,255,${s.a})`;ctx.fillRect(x,y,s.r,s.r)}
 if(!SV){ctx.strokeStyle='rgba(120,150,210,.07)';ctx.lineWidth=1;ctx.beginPath();
 for(let gx=0;gx<=W;gx+=100){const [a,b]=w2s(gx,0),[,d]=w2s(gx,H);ctx.moveTo(a,b);ctx.lineTo(a,d)}
 for(let gy=0;gy<=H;gy+=100){const [a,b]=w2s(0,gy),[c]=w2s(W,gy);ctx.moveTo(a,b);ctx.lineTo(c,b)}ctx.stroke()}
 if(!SV&&lens==='pol'){ensureTerr();const [tx0,ty0]=w2s(-TPAD,-TPAD);ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(tcv,tx0,ty0,(W+TPAD*2)*cam.z,(H+TPAD*2)*cam.z*tlt());ctx.restore()}
 // Nebulosas tácticas (reducen sensores enemigos)
 for(const nb of SV?[]:G.nebs||[]){const [sx,sy]=w2s(nb.x,nb.y),R=nb.r*cam.z;
  ctx.save();ctx.translate(sx,sy);ctx.scale(1,tlt());const g=ctx.createRadialGradient(0,0,R*.1,0,0,R);g.addColorStop(0,'rgba(110,95,215,.30)');g.addColorStop(.7,'rgba(65,130,195,.16)');g.addColorStop(1,'rgba(65,130,195,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(140,175,255,.22)';ctx.lineWidth=1;ctx.setLineDash([4,6]);ctx.beginPath();ctx.ellipse(sx,sy,R*.92,R*.92*tlt(),0,0,7);ctx.stroke();ctx.setLineDash([]);
  if(lens==='feat'||cam.z>.85){ctx.font='600 11px "IBM Plex Sans",sans-serif';ctx.textAlign='center';label('Nebulosa',sx,sy-R*.7,'rgba(160,195,255,.75)')}}
 // Rutas estelares (hipervías): de estrella a estrella en la galaxia, de punto de salto a punto de salto dentro de los sistemas
 if(!SV&&isLanes()){ctx.strokeStyle='rgba(115,155,225,.24)';ctx.lineWidth=Math.max(1,1.3*Math.min(cam.z,2));ctx.beginPath();
  for(const [a,b] of G.lanes){const A=SV?jumpPt(a,b):SY(a),B=SV?jumpPt(b,a):SY(b),[x1,y1]=w2s(A.x,A.y),[x2,y2]=w2s(B.x,B.y);ctx.moveTo(x1,y1);ctx.lineTo(x2,y2)}ctx.stroke()}
 // Agujeros de gusano (visibles al descubrir al menos uno de sus sistemas)
 for(const [a,b] of SV?[]:G.worms||[]){if(!sysKnown(a)&&!sysKnown(b))continue;
  const A=SV?wormPt(a):SY(a),B=SV?wormPt(b):SY(b),[x1,y1]=w2s(A.x,A.y),[x2,y2]=w2s(B.x,B.y);
  ctx.save();ctx.strokeStyle='rgba(182,140,255,.45)';ctx.lineWidth=1.6;ctx.setLineDash([6,6]);
  const mx=(x1+x2)/2-(y2-y1)*.12,my=(y1+y2)/2+(x2-x1)*.12;
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo(mx,my,x2,y2);ctx.stroke();ctx.setLineDash([]);
  if(!SV)for(const [px,py,q] of [[x1,y1,a],[x2,y2,b]])if(sysKnown(q)){ctx.strokeStyle='#b68cff';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(px,py,starPx(SY(q))+10,0,7);ctx.stroke()}
  ctx.restore()}
 if(!SV){ctx.fillStyle=rgba(me,.05);ctx.beginPath();for(const [x,y,r] of sensors(0)){const [sx,sy]=w2s(x,y);ctx.moveTo(sx+r*cam.z,sy);ctx.ellipse(sx,sy,r*cam.z,r*cam.z*tlt(),0,0,7)}ctx.fill('nonzero')}
 ctx.font='600 12px "IBM Plex Sans",sans-serif';ctx.textAlign='center';
 // rutas de tus naves con una marca por turno
 const poly=(pts,x0,y0)=>{ctx.beginPath();let first=true;if(x0!=null){ctx.moveTo(x0,y0);first=false}for(const q of pts){if(!q){first=true;continue}const [x,y]=w2s(q[0],q[1]);if(first){ctx.moveTo(x,y);first=false}else ctx.lineTo(x,y)}ctx.stroke()};
 for(const s of G.ships){if(s.owner!==0||s.dest==null)continue;const on=ids.has(s.id),r=routeOf(s);if(!r.pts.length)continue;const [a,b]=w2s(...gw(s));
  ctx.setLineDash([5,5]);ctx.lineWidth=on?2:1.3;ctx.strokeStyle=rgba(me,on?.95:.38);poly(r.pts.slice(1),a,b);ctx.setLineDash([]);
  ctx.fillStyle=rgba(me,on?1:.5);for(const q of r.ticks.slice(0,-1)){const [x,y]=w2s(q[0],q[1]);ctx.beginPath();ctx.arc(x,y,on?3:2,0,7);ctx.fill()}
  if(on){const d=P(s.dest),A=SV?d:SY(d.sys),[c,e]=w2s(A.x,A.y);label(r.n+' t',c,e-(SV?pr(d):starPx(SY(d.sys)))-12,'#fff')}}
 // move preview
 const mv=movers();
 {const hp=hov&&(hov.k==='p'?P(hov.id):hov.k==='sys'?P(primaryBody(hov.id)):null);
  if(mv.length&&hp&&!mv.every(s=>s.at===hp.id)){const tr=trip(mv,hp),A=SV?hp:SY(hp.sys),[c,e]=w2s(A.x,A.y),cap=mv.length>1?groupCap(mv):null;ctx.strokeStyle=tr.ok?'rgba(255,255,255,.9)':'rgba(255,123,107,.95)';ctx.lineWidth=1.6;ctx.setLineDash([2,4]);
   for(const s of mv){const r=routeOf(s,hp.id,cap);if(r.ok){const [a,b]=w2s(s.x,s.y);poly(r.pts.slice(1),a,b)}}
   ctx.setLineDash([]);label((hov.k==='sys'?hp.name+' · ':'')+tripTxt(tr),c,e-(SV?pr(hp):starPx(SY(hp.sys)))-14,tr.ok?'#fff':'#ff7b6b')}}
 // planets
 if(!SV&&lens==='trade'){const tn=tradeNet(0);ctx.save();ctx.lineCap='round';
  for(const r of tn.routes){if(!r.hub||r.ids.length<2)continue;ctx.strokeStyle=r.cut?'rgba(255,107,91,.85)':col(0);ctx.globalAlpha=r.cut?1:.75;ctx.lineWidth=r.cut?2:1.5+Math.min(4,r.v/4);ctx.setLineDash(r.cut?[6,5]:[]);
   ctx.beginPath();r.ids.forEach((id,i)=>{const q=P(id),[x,y]=w2s(q.x,q.y);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()}
  ctx.setLineDash([]);ctx.globalAlpha=1;for(const h of tn.hubs){const [x,y]=w2s(h.p.x,h.p.y);ctx.strokeStyle='#f4c14e';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.ellipse(x,y,TRADE_R*cam.z,TRADE_R*cam.z*tlt(),0,0,7);ctx.stroke()}
  ctx.restore()}
 if(SV)drawSysIn();else drawGal();
 if(SV)for(const id of SS.pl){const p=P(id),[x,y]=w2s(p.x,p.y);if(x<-60||y<-60||x>cw+60||y>ch+60)continue;
  const k=G.known[p.id],disc=p.owner===0||!!k;
  const isSel=sel&&sel.k==='p'&&sel.id===p.id,isHov=hov&&hov.k==='p'&&hov.id===p.id;
  if(!disc){const r=Math.max(3.5,5.5*Math.sqrt(cam.z));
   const g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#2b3754');g.addColorStop(1,'#0b1020');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
   ctx.strokeStyle=isSel?'#fff':isHov?'rgba(255,255,255,.65)':'rgba(135,160,210,.42)';ctx.lineWidth=isSel||isHov?1.5:1;ctx.setLineDash([2.5,2.5]);ctx.beginPath();ctx.arc(x,y,r+(isSel||isHov?6:2.5),0,7);ctx.stroke();ctx.setLineDash([]);
   if(cam.z>.72){ctx.font='700 '+Math.max(8,Math.round(r*1.15))+'px Oxanium,sans-serif';ctx.fillStyle='rgba(155,175,215,.7)';ctx.fillText('?',x,y+r*.42)}
   plate(lens==='hab'?p.name+' · ?':p.name,x,y+r+15,isSel?'#d8e2ff':'rgba(160,175,205,.7)',null,isSel)
   continue}
  const r=pr(p),o=p.owner===0?0:k.o,hue=215-p.temp*1.9,hb=hab(p,0),gas=isGas(p),pt=PTYPES[p.ptype],im=pt&&IMG[pt.art],rings=(p.feats||[]).includes('anillos');
  if(rings){ctx.save();ctx.translate(x,y);ctx.rotate(-.32);ctx.strokeStyle='rgba(215,225,245,.34)';ctx.lineWidth=Math.max(1,r*.2);ctx.beginPath();ctx.ellipse(0,0,r*1.55,r*.38,0,Math.PI,Math.PI*2);ctx.stroke();ctx.restore()}
  if(im&&im.complete&&im.naturalWidth){const d=r*2.227;ctx.drawImage(im,x-d/2,y-d/2,d,d)}
  else{const g=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,`hsl(${hue} 70% 76%)`);g.addColorStop(1,`hsl(${hue} 45% 24%)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
  // luz de la estrella: cara iluminada, sombra al otro lado y borde de atmósfera
  if(UOPT.fx==='alta'){const S_=SY(p.sys),[sx_,sy_]=w2s(S_.x,S_.y),ang=Math.atan2(y-sy_,x-sx_),ux=Math.cos(ang),uy=Math.sin(ang),sc_=STARS[S_.cls].c;
   ctx.save();ctx.beginPath();ctx.arc(x,y,r+.5,0,7);ctx.clip();const lg=ctx.createLinearGradient(x-ux*r,y-uy*r,x+ux*r,y+uy*r);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(.45,'rgba(2,4,12,.15)');lg.addColorStop(1,'rgba(2,4,12,.82)');ctx.fillStyle=lg;ctx.fillRect(x-r-1,y-r-1,2*r+2,2*r+2);ctx.restore();
   ctx.strokeStyle=rgba(sc_,.55);ctx.lineWidth=Math.max(1,r*.09);ctx.beginPath();ctx.arc(x,y,r+.4,ang+Math.PI-1.25,ang+Math.PI+1.25);ctx.stroke()}
  if(rings){ctx.save();ctx.translate(x,y);ctx.rotate(-.32);ctx.strokeStyle='rgba(215,225,245,.52)';ctx.lineWidth=Math.max(1,r*.2);ctx.beginPath();ctx.ellipse(0,0,r*1.55,r*.38,0,0,Math.PI);ctx.stroke();ctx.restore()}
  let lc=o>=0?col(o):gas?'#a8b4d0':hb>=.6?'#9fe6b0':'rgba(185,195,220,.8)',lt=p.name;
  if(lens==='pol'){
   if(o>=0){ctx.strokeStyle=col(o);ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke();
    if(p.terra&&o===0){ctx.strokeStyle='#7be08f';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(x,y,r+7.5,0,7);ctx.stroke();ctx.setLineDash([])}
    if(o===0&&p.spec)specGlyph(p.spec,x-r-8,y-r-8);
    else if(p.yard&&(o===0||(k&&k.yard))){ctx.fillStyle=col(o);ctx.fillRect(x-r-9,y-r-9,5,5)}}}
  else if(lens==='trade'){if(o===0){const tn=tradeNet(0),rt=tn.routes.find(r=>r.src===p),hb=tn.hubs.find(h=>h.p===p);
    if(hb){ctx.strokeStyle='#f4c14e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.stroke();lc='#f4c14e';lt+=` · centro +${fmt(hb.v)}`}
    else if(rt){lc=rt.cut?'#ff7b6b':rt.hub?'rgba(220,228,245,.9)':'#8d97b0';lt+=rt.cut?' · cortada':rt.hub?` · +${rt.v.toFixed(1)}`:' · sin red'}}else lc='rgba(145,155,180,.45)'}
  else if(lens==='hab'){const hc=gas?'#5d6882':habCol(hb);ctx.strokeStyle=hc;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke();lc=hc;lt+=gas?' · gas':' · '+Math.round(hb*100)+'%'}
  else if(lens==='dip'){const dc=o===0?col(0):o>0?(G.dip[o].met?(G.dip[o].state==='war'?'#ff6b5b':'#7be08f'):'#6d7894'):'#434d68';
   if(o>=0){ctx.strokeStyle=dc;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke()}lc=dc}
  else if(lens==='feat'){const kf=knownFeats(p),hf=hiddenFeats(p),wp=wormPair(p.id),badF=kf.find(x=>PFEATS[x].bad);
   if(surfKnown(p)){const d=r+12;ctx.lineWidth=1.5;ctx.strokeStyle='#05070f';if(p.bio){ctx.fillStyle=BIOS[p.bio].col;ctx.beginPath();ctx.arc(x+d*.72,y-d*.72,4.5,0,7);ctx.fill();ctx.stroke()}if((p.obs||[]).length){ctx.fillStyle='#ff7b6b';ctx.fillRect(x-d*.72-4,y-d*.72-4,8,8);ctx.strokeRect(x-d*.72-4,y-d*.72-4,8,8)}}
   const fc=wp!=null?'#b68cff':badF?'#ff7b6b':kf.length?'#7be08f':hf.length?'#f4c14e':null;
   if(fc){ctx.strokeStyle=fc;ctx.lineWidth=2.5;if(hf.length&&!kf.length&&wp==null)ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.stroke();ctx.setLineDash([]);lc=fc;
    if(kf.length)lt+=' · '+PFEATS[badF||kf[0]].n+(kf.length>1?' +':'');else if(wp!=null)lt+=' · gusano';else if(hf.length)lt+=' · ?'}else lc='rgba(145,155,180,.55)'}
  else{if(!gas&&p.dOre>0){const w=1+Math.min(6,p.dOre/350);ctx.strokeStyle=RESC.ore;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,r+3+w/2,0,7);ctx.stroke()}lc='rgba(220,228,245,.85)'}
  const gt=G.f.find(f=>f.gate&&f.gate.p===p.id);if(gt&&(gt.id===0||G.known[p.id])){ctx.strokeStyle='#f4c14e';ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.beginPath();ctx.arc(x,y,r+15,0,7);ctx.stroke();ctx.setLineDash([]);ctx.font='700 11px "IBM Plex Sans",sans-serif';label('Puerta Estelar · '+gt.gate.left+' t',x,y-r-20,'#f4c14e')}
  if(G.pirates&&G.pirates.base===p.id&&G.ships.some(s=>s.type==='pbase'&&s.at===p.id)&&G.known[p.id]){ctx.strokeStyle=col(PIR);ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(x,y,r+14,0,7);ctx.stroke();ctx.setLineDash([]);ctx.font='700 11px "IBM Plex Sans",sans-serif';label('Base pirata',x,y-r-19,col(PIR))}
  if(G.crisis&&G.crisis.active&&G.crisis.p===p.id){ctx.strokeStyle=col(CRI);ctx.lineWidth=2.5;ctx.setLineDash([6,3]);ctx.beginPath();ctx.arc(x,y,r+16,0,7);ctx.stroke();ctx.setLineDash([]);ctx.font='700 11.5px "IBM Plex Sans",sans-serif';label('Nexo de la Crisis',x,y-r-21,col(CRI))}
  if(o>=0&&(o===0||inR.has(p.id))&&besieged(p)){ctx.strokeStyle='#ff5a4a';ctx.lineWidth=2;ctx.setLineDash([2,4]);ctx.beginPath();ctx.arc(x,y,r+8,0,7);ctx.stroke();ctx.setLineDash([])}
  if(p.gb&&(o===0||p.gb.o===0||inR.has(p.id))){const ph=(performance.now()/600)%1;ctx.strokeStyle=rgba(col(p.gb.o),.9-.6*ph);ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+6+ph*10,0,7);ctx.stroke();ctx.font='700 11px "IBM Plex Sans",sans-serif';label('Combate terrestre',x,y-r-14,'#ffb347')}
  if(p.megaDone&&o===0){ctx.strokeStyle=MEGAS[p.megaDone].col;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(x,y,r+11,0,7);ctx.stroke()}
  if(typeof LEG_FEATS!=='undefined'&&(p.feats||[]).some(fk=>LEG_FEATS.has(fk))){ctx.save();ctx.strokeStyle='#f4c14e';ctx.lineWidth=2;ctx.shadowColor='#f4c14e';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(x,y,r+8.5,0,7);ctx.stroke();ctx.fillStyle='#f4c14e';ctx.font='700 11px Oxanium,sans-serif';ctx.fillText('★',x+r+8,y-r-4);ctx.restore()}
  if(isSel||isHov){ctx.save();const rr=r+11,a0=isSel?(performance.now()/2400)%(Math.PI*2):0;
   ctx.strokeStyle=isSel?col(0):'rgba(255,255,255,.55)';ctx.lineWidth=isSel?2:1.4;
   for(let q=0;q<4;q++){const a=a0+q*Math.PI/2;ctx.beginPath();ctx.arc(x,y,rr,a-.38,a+.38);ctx.stroke()}
   if(isSel){ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1;for(let q=0;q<4;q++){const a=a0+q*Math.PI/2;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(rr+2),y+Math.sin(a)*(rr+2));ctx.lineTo(x+Math.cos(a)*(rr+6),y+Math.sin(a)*(rr+6));ctx.stroke()}}
   ctx.restore()}
  plate(lt,x,y+r+15,lc,o>=0?col(o):null,isSel||isHov);if(lens==='res'&&!gas)resRow(x,y+r+36,[['ore',p.dOre]])}
 // fleets as stacks
 stacks=[];lastPos.clear();const gk=glideK(),gm=new Map(),staDraw=[];
 for(const s of G.ships){if(!visS.has(s.id))continue;if(SV&&!inSysV(s,gk))continue;if(isSta(s)){if(SV)staDraw.push(s);continue}const sy=shSys(s),anc=!SV&&sy!=null?'S'+sy:SV&&s.at!=null?'p'+s.at:null;const key=(anc||Math.round(s.x)+','+Math.round(s.y))+'|'+s.owner+'|'+(s.grp||0);if(!gm.has(key)){const g=[];g.anc=anc;gm.set(key,g)}gm.get(key).push(s)}
 const oi={},on_={},fo={},sc=Math.min(1.15,Math.max(.62,.45+cam.z*.45));for(const arr of gm.values())if(arr.anc)on_[arr.anc]=(on_[arr.anc]|0)+1;ctx.font='700 10px "IBM Plex Sans",sans-serif';
 // estaciones: hexágono abajo a la izquierda del planeta, con un punto por nivel
 for(const s of staDraw){const p=P(s.at),[px,py]=w2s(p.x,p.y),rr=pr(p)+9*sc,x=px-rr*.75,y=py+rr*.75,c_=col(s.owner);
  ctx.save();ctx.translate(x,y);ctx.scale(sc*1.15,sc*1.15);ctx.fillStyle='#0a1020';ctx.strokeStyle=c_;ctx.lineWidth=2;ctx.fill(SP.est);ctx.stroke(SP.est);
  ctx.fillStyle=c_;for(let i=0;i<(s.slv||1);i++){ctx.beginPath();ctx.arc(-3.2+i*3.2,0,1.3,0,7);ctx.fill()}ctx.restore();
  if(s.hp<s.mhp*.99){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-9,y+10*sc,18,3);ctx.fillStyle=s.hp<s.mhp*.4?'#ff7b6b':'#7be08f';ctx.fillRect(x-9,y+10*sc,18*s.hp/s.mhp,3)}}
 for(const arr of gm.values()){const s0=arr[0],best=arr.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];let x,y,a=0;
  if(arr.anc){const A=arr.anc[0]==='p'?P(+arr.anc.slice(1)):SY(+arr.anc.slice(1)),i=oi[arr.anc]=(oi[arr.anc]??-1)+1,[px,py]=w2s(A.x,A.y),rr=(arr.anc[0]==='p'?pr(A):starPx(A)+6)+11*sc+5,an=-Math.PI/4+i*Math.min(1.15,2*Math.PI/on_[arr.anc]);x=px+Math.cos(an)*rr;y=py+Math.sin(an)*rr}
  else{[x,y]=w2s(s0.x,s0.y);const fk=Math.round(s0.x/6)+','+Math.round(s0.y/6),j=fo[fk]=(fo[fk]??-1)+1;if(j){const aj=j*2.1;x+=Math.cos(aj)*16*sc*Math.ceil(j/3);y+=Math.sin(aj)*16*sc*Math.ceil(j/3)}}
  const [wx,wy]=s2w(x,y);for(const s of arr)lastPos.set(s.id,[wx,wy]);
  const fr=gk<1&&glide.from.get(s0.id);if(fr){const wp=(MPATH.get(s0.id)||[]).filter(Boolean),pts=[[fr[0],fr[1]],...wp.slice(0,-1),[wx,wy]],q=lerpPath(pts,gk);[x,y]=w2s(q[0],q[1])}
  const dsh=arr.find(s=>s.dest!=null);if(dsh){const nx=routeOf(dsh).pts.find(q=>q&&Math.hypot(q[0]-dsh.x,q[1]-dsh.y)>.3);if(nx)a=Math.atan2(nx[1]-dsh.y,nx[0]-dsh.x)}
  const on=arr.some(s=>ids.has(s.id));
  const c_=col(s0.owner),spImg=tintedShip(best.type,c_);
  ctx.save();ctx.translate(x,y);
  if(on){ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,15*sc,0,7);ctx.stroke()}
  ctx.rotate(a);
  if(spImg){const d=(SHIPSZ[best.type]||30)*sc;ctx.shadowColor=c_;ctx.shadowBlur=6;ctx.drawImage(spImg,-d/2,-d/2,d,d);ctx.shadowBlur=0}
  else{ctx.scale(sc,sc);ctx.fillStyle=c_;ctx.fill(SP[best.type]);ctx.lineWidth=1.3/sc;ctx.strokeStyle='rgba(4,6,14,.95)';ctx.stroke(SP[best.type])}
  ctx.restore();
  if(arr.length>1){const bx=x+11*sc,by=y-10*sc;ctx.fillStyle='#04060e';ctx.beginPath();ctx.arc(bx,by,7.5,0,7);ctx.fill();ctx.strokeStyle=col(s0.owner);ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(arr.length,bx,by+.5);ctx.textBaseline='alphabetic'}
  // etiqueta de clase bajo la flota: qué naves son y si son de guerra, tropas o civiles
  if(SV||on||cam.z>=1.1){const ct=compTxt(arr);ctx.font='700 9.5px "IBM Plex Sans",sans-serif';const tw=ctx.measureText(ct.t).width+8,tx=x+(arr.length>1?20:14)*sc,ty=y+(arr.length>1?4:0);
   ctx.fillStyle='rgba(4,8,18,.82)';ctx.fillRect(tx,ty-6,tw,12);ctx.fillStyle=ROLEC[ct.r];ctx.fillRect(tx,ty-6,2,12);ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(ct.t,tx+5,ty+.5);ctx.textBaseline='alphabetic';ctx.font='700 10px "IBM Plex Sans",sans-serif'}
  if(arr.some(s=>s.adm)){ctx.font='700 11px "IBM Plex Sans",sans-serif';ctx.textAlign='center';label('★',x-11*sc,y-9*sc,'#f4c14e');ctx.font='700 10px "IBM Plex Sans",sans-serif'}
  stacks.push({x,y,ids:arr.map(s=>s.id),owner:s0.owner})}
 drawFx();
 if(UOPT.fx==='alta'&&SV)drawVignette();
}
// animación ambiental (destellos, rutas, selección) a ~20 fps cuando los efectos están en alto
let ambT=0;(function amb(t){requestAnimationFrame(amb);if(UOPT.fx!=='alta'||!G||document.hidden||t-ambT<50)return;ambT=t;if(document.querySelector('.ov:not([hidden])'))return;draw()})(0);
function hit(sx,sy){let b=null,bd=15;for(const t of stacks){const d=Math.hypot(t.x-sx,t.y-sy);if(d<bd){bd=d;b={k:'st',t}}}if(b)return b;
 if(!sysV()){bd=20;for(const S of G.sys){const [x,y]=w2s(S.x,S.y),d=Math.hypot(x-sx,y-sy);if(d<bd){bd=d;b={k:'sys',id:S.id}}}return b}
 bd=20;for(const id of SY(SYSM).pl){const p=P(id),[x,y]=w2s(p.x,p.y),d=Math.hypot(x-sx,y-sy)-pr(p);if(d<bd){bd=d;b={k:'p',id:p.id}}}if(b)return b;
 {const S=SY(SYSM),u=obU();if(S.ob&&sysKnown(S.id)){bd=u*2+8;S.ob.forEach((ob,i)=>{const q=obPos(S,ob),[x,y]=w2s(q.x,q.y),d=Math.hypot(x-sx,y-sy);if(d<bd){bd=d;b={k:'ob',id:obKey(S.id,i)}}});if(b)return b}}
 bd=13;for(const S of [SY(SYSM)]){const [cx,cy]=w2s(S.x,S.y);
  if(Math.hypot(cx-sx,cy-sy)<Math.max(9,sunR(S)))return{k:'sys',id:S.id};
  for(const j of jumpList(S.id)){const [x,y]=w2s(j.pt.x,j.pt.y),d=Math.hypot(x-sx,y-sy);if(d<bd){bd=d;b={k:'jp',from:S.id,id:j.id}}}}
 return b}
const hKey=h=>!h?'':h.k==='st'?'st'+h.t.ids.join():h.k+(h.from??'')+'|'+h.id;
function selectHit(h){view='sel';if(h.k==='p'){sel={k:'p',id:h.id};return}if(h.k==='ob'){sel={k:'o',id:h.id};return}
 const ids=h.t.ids,cur=selIds(),same=cur.length===ids.length&&ids.every(i=>cur.includes(i));
 if(ids.length>1&&same&&sel.k==='g')sel={k:'s',id:ids[0]};
 else if(ids.length>1&&sel&&sel.k==='s'&&ids.includes(sel.id)){const n=ids.indexOf(sel.id)+1;sel=n<ids.length?{k:'s',id:ids[n]}:{k:'g',ids}}
 else sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids}}
function tap(x,y,btn){closeCtx();const h=hit(x,y),mv=movers();
 if(h&&h.k==='sys'){const S=SY(h.id),pb=primaryBody(h.id);
  if(mv.length&&!mv.every(s=>s.at===pb)){if(btn===2){orderMove(mv,pb);render()}else openCtxSys(x,y,h.id);return}
  if(btn===2)return;if(!sysV())openSys(S.id);sel={k:'p',id:pb};view='sel';render();return}
 if(h&&h.k==='jp'){if(btn===2&&mv.length){orderMove(mv,primaryBody(h.id));render();return}openSys(h.id,true);return}
 if(h&&h.k==='ob'){if(btn===2)return;selectHit(h);render();return}
 if(h&&h.k==='p'&&mv.length&&!mv.every(s=>s.at===h.id)){if(btn===2){orderMove(mv,h.id);render()}else openCtx(x,y,h.id);return}
 if(btn===2)return;
 if(!h){sel=null;if(view==='sel')view=null;render();return}
 selectHit(h);if(mobile())outl=false;render()}
function tipFor(h){if(!h)return '';
 if(h.k==='ob'){const S=SY(Math.floor(h.id/10)),ob=S.ob[h.id%10];return `<b>${SOBJ[ob.k].n}</b><br><span style="color:var(--dim)">${ob.o>=0?(ob.o===0?'Tu estación de extracción':'Estación de '+emp(ob.o)):'Sin explotar'} · ${yTxt(obYield(ob.o>=0?ob.o:0,ob.k))}/t</span>`}
 if(h.k==='sys'){const S=SY(h.id),v=sysSum(S),mv=movers();return `<b>${S.name}</b>${svOf(S)&&v.known?`<br><span style="color:#ffc65a">${svOf(S).n} · ${svOf(S).d}</span>`:''}<br><span style="color:var(--dim)">${STARS[S.cls].n} · ${S.pl.length} cuerpo${S.pl.length>1?'s':''}</span><br>${v.known?S.pl.map(id=>{const p=P(id),k=G.known[id],o=p.owner===0?0:k?k.o:-1;return dot(o)+p.name+(isGas(p)?' · gas':'')}).join('<br>'):'Sin explorar'}<br><span class="${mv.length?'good':''}" style="${mv.length?'':'color:var(--dim)'}">${mv.length?'Clic: elegir destino · clic derecho: mover':sysV()?'Clic: seleccionar':'Clic: abrir el sistema'}</span>`}
 if(h.k==='jp'){const w=wormOf(h.from)===h.id;return `<b>${w?'Agujero de gusano':'Punto de salto'}</b><br>Hacia ${sysKnown(h.id)?SY(h.id).name:'un sistema sin explorar'}<br><span style="color:var(--dim)">Clic: ir a ese sistema${movers().length?' · clic derecho: enviar':''}</span>`}
 if(h.k==='st'){const ss=h.t.ids.map(id=>G.ships.find(s=>s.id===id)).filter(Boolean),o=h.t.owner;return `<b>${ss.length>1?'Flota de '+ss.length+' naves':o===0?ss[0].name:T[ss[0].type].n}</b><br>${dot(o)}${o===0?'Tuya':emp(o)}<br><span style="color:var(--dim)">${[...new Set(ss.map(s=>T[s.type].n))].join(', ')}</span>`}
 const p=P(h.id),k=G.known[p.id];
 if(p.owner!==0&&!k){let t=`<b>${p.name}</b> <span style="color:var(--dim)">· Sin explorar</span><br><span style="color:var(--dim)">Envía un explorador o nave cerca para descubrir si es habitable y sus recursos.</span>`;
  const mv=movers();if(mv.length&&!mv.every(s=>s.at===p.id)){const tr=trip(mv,p);t+=`<br><span class="${tr.ok?'good':'bad'}">Clic derecho: mover · ${tripTxt(tr)}</span>`}
  return t}
 const o=p.owner===0?0:k.o,hb=Math.round(hab(p,0)*100),pt=PTYPES[p.ptype],kf=knownFeats(p);
 let t=`<b>${p.name}</b> <span style="color:var(--dim)">· ${pt.n}</span><br>${dot(o)}${isGas(p)?'No habitable':o<0?'Libre':emp(o)}`;
 if(!isGas(p))t+=`<br>${p.temp}° · habitable para ti <span class="${hb>=60?'good':hb<25?'bad':'warn'}">${hb} %</span>`;
 if(p.owner===0&&p.spec)t+=`<br><span style="color:${SPECS[p.spec].col}">Enfoque: ${SPECS[p.spec].n}</span>`;
 if(kf.length)t+=`<br><span style="color:var(--dim)">${kf.map(x=>PFEATS[x].n).join(' · ')}</span>`;
 if(k&&k.o>=0)t+=`<br>${k.pop}k habitantes · defensas ${k.def}`;
 const mv=movers();if(mv.length&&!mv.every(s=>s.at===p.id)){const tr=trip(mv,p);t+=`<br><span class="${tr.ok?'good':'bad'}">Clic derecho: mover · ${tripTxt(tr)}</span>`}
 return t}
function showTip(x,y){const t=$('#tip');const html=tipFor(hov);if(!html||!$('#ctx').hidden){t.hidden=true;return}t.innerHTML=html;t.hidden=false;const w=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.min(cw-w-8,x+16)+'px';t.style.top=Math.min(ch-h-8,y+16)+'px'}
let zAcc=1;
function zoomAt(sx,sy,f){
 if(SYSM!=null){const nz=sysZ*f;if(nz<.8&&sysZ<=.8)return;sysZ=Math.max(.8,Math.min(3.2,nz));const fit=sysFit();const [wx,wy]=s2w(sx,sy);cam.z=fit*sysZ;cam.x=wx-(sx-cw/2)/cam.z;cam.y=wy-(sy-ch/2)/(cam.z*tlt());clampSys();closeCtx();draw();drawMini();return}
 // en la galaxia, seguir acercando sobre una estrella abre su sistema
 if(f>1&&cam.z>=ZGAL*.999)return;
 zAcc=1;const [wx,wy]=s2w(sx,sy);cam.z=Math.min(ZGAL,Math.max(.3,cam.z*f));cam.x=wx-(sx-cw/2)/cam.z;cam.y=wy-(sy-ch/2)/(cam.z*tlt());closeCtx();draw();drawMini()}
// dentro de un sistema la cámara no se aleja de la estrella
function clampSys(){if(SYSM==null)return;const S=SY(SYSM),m=RJ*.9;cam.x=Math.max(S.x-m,Math.min(S.x+m,cam.x));cam.y=Math.max(S.y-m,Math.min(S.y+m,cam.y))}
const ptr=new Map();let drag=null,pinch=null;
const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const pd=()=>{const [a,b]=[...ptr.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y)||1,x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
cv.addEventListener('pointerdown',e=>{if(!G)return;cv.setPointerCapture(e.pointerId);const q=pos(e);ptr.set(e.pointerId,q);$('#tip').hidden=true;
 if(ptr.size===1)drag={x:q.x,y:q.y,cx:cam.x,cy:cam.y,moved:false,btn:e.button};else{drag=null;pinch=pd()}});
cv.addEventListener('pointermove',e=>{if(!G)return;const q=pos(e);
 if(!ptr.has(e.pointerId)){if(e.pointerType==='mouse'){const h=hit(q.x,q.y),ch_=hKey(h)!==hKey(hov);hov=h;if(ch_)draw();showTip(q.x,q.y)}return}
 ptr.set(e.pointerId,q);
 if(ptr.size===2&&pinch){const n=pd();zoomAt(n.x,n.y,n.d/pinch.d);pinch=n;return}
 if(drag&&drag.btn===0){const dx=q.x-drag.x,dy=q.y-drag.y;if(Math.hypot(dx,dy)>6&&!drag.moved){drag.moved=true;closeCtx();cv.style.cursor='grabbing'}if(drag.moved){cam.x=drag.cx-dx/cam.z;cam.y=drag.cy-dy/(cam.z*tlt());clampSys();draw();drawMini()}}});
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
 mctx.fillStyle=rgba(col(0),.08);mctx.beginPath();for(const [x,y,r] of sensors(0)){mctx.moveTo(x*k+r*k,y*k);mctx.arc(x*k,y*k,r*k,0,7)}mctx.fill('nonzero');
 for(const S of G.sys){const v=sysSum(S);mctx.fillStyle=v.o>=0?col(v.o):v.known?'#8d97b0':'#3a4460';mctx.beginPath();mctx.arc(S.x*k,S.y*k,v.o>=0?3:1.9,0,7);mctx.fill()}
 const vw=cw/cam.z*k,vh=ch/(cam.z*tlt())*k;mctx.strokeStyle='rgba(255,255,255,.75)';mctx.lineWidth=1;mctx.strokeRect(cam.x*k-vw/2,cam.y*k-vh/2,vw,vh)}
let mdrag=false;const mjump=e=>{if(SYSM!=null){SYSM=null;cam.z=Math.min(cam.z,1.1)}const r=mini.getBoundingClientRect();cam.x=(e.clientX-r.left)/r.width*W;cam.y=(e.clientY-r.top)/r.height*H;closeCtx();draw();drawMini()};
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
 ['lanes','Navegación',Object.entries(LANES_OPT).map(([k,v])=>[k,v])],
 ['crisis','Crisis final',Object.entries(CRISIS_OPT).map(([k,v])=>[k,v])],
 ['legend','Mundos legendarios',Object.entries(LEGEND_OPT).map(([k,v])=>[k,v])],
 ['rivals','Imperios rivales',[1,2,3,4,5].map(n=>[n,String(n)])],
 ['diff','Dificultad',Object.entries(DIFF).map(([k,v])=>[k,v.n])]];
opt.vic=Object.assign({},DEFVIC,opt.vic,{conq:true});opt.limit=+opt.limit||200;
const CUST_COLS=['#4fd8ef','#ff6b5b','#f4c14e','#7be08f','#a68bff','#ff8fd0','#ff9340','#efe6cf'];
const CUST_TRAITS=[
 {id:'atk+',k:'atk',v:1.18,c:2,l:'+18 % ataque (2 pts)'},
 {id:'hp+',k:'hp',v:1.18,c:2,l:'+18 % casco (2 pts)'},
 {id:'sci+',k:'sci',v:1.2,c:2,l:'+20 % ciencia (2 pts)'},
 {id:'mine+',k:'mine',v:1.2,c:1,l:'+20 % minería (1 pt)'},
 {id:'tax+',k:'tax',v:1.15,c:1,l:'+15 % ingresos (1 pt)'},
 {id:'grow+',k:'grow',v:1.2,c:1,l:'+20 % crecimiento (1 pt)'},
 {id:'spd+',k:'spd',v:1.2,c:1,l:'+20 % velocidad (1 pt)'},
 {id:'def+',k:'def',v:1.25,c:1,l:'+25 % defensas (1 pt)'},
 {id:'ship+',k:'ship',v:.9,c:2,l:'−10 % coste naves (2 pts)'},
 {id:'atk-',k:'atk',v:.85,c:-1,l:'−15 % ataque (+1 pt)'},
 {id:'sci-',k:'sci',v:.88,c:-1,l:'−12 % ciencia (+1 pt)'},
 {id:'tax-',k:'tax',v:.88,c:-1,l:'−12 % ingresos (+1 pt)'},
 {id:'grow-',k:'grow',v:.88,c:-1,l:'−12 % crecimiento (+1 pt)'},
 {id:'def-',k:'def',v:.85,c:-1,l:'−15 % defensas (+1 pt)'}];
let cust={n:'Viltrumitas',emp:'Imperio Viltrumita',col:'#4fd8ef',temp:50,tol:40,ts:['atk+','spd+','grow-']};
const custPts=()=>2-cust.ts.reduce((a,id)=>{const t=CUST_TRAITS.find(x=>x.id===id);return a+(t?t.c:0)},0);
function buildCustomRace(){const b={};for(const id of cust.ts){const t=CUST_TRAITS.find(x=>x.id===id);if(t)b[t.k]=t.v}
 return{n:(cust.n||'Personalizada').trim().slice(0,20),emp:(cust.emp||'Imperio Estelar').trim().slice(0,28),col:cust.col,temp:cust.temp,tol:cust.tol,b,d:'Especie personalizada.',art:'el',lead:'Comandante Supremo',pers:'diplomatico'}}
function renderCustom(){const box=$('#customb');box.hidden=pickRace!=='custom';if(box.hidden)return;
 const pts=custPts();
 box.innerHTML=`<div class="th" style="margin-bottom:10px"><b style="color:var(--gold)">Creador de imperio propio</b><span class="${pts<0?'bad':'good'}">Puntos disponibles: <b>${pts}</b></span></div>
 <div class="cgrid"><div><label>Nombre de la especie</label><input id="cn" type="text" maxlength="20" value="${escH(cust.n)}"></div>
 <div><label>Nombre del imperio</label><input id="ce" type="text" maxlength="28" value="${escH(cust.emp)}"></div>
 <div><label>Color del imperio</label><div class="sws">${CUST_COLS.map(c=>`<button data-cc="${c}" style="background:${c}" aria-pressed="${cust.col===c}" aria-label="${c}"></button>`).join('')}</div></div>
 <div><label>Clima ideal: <b id="ctempl">${cust.temp}° (${climate(cust.temp)})</b> · Tolerancia ±${cust.tol}°</label><input id="ctemp" type="range" min="10" max="90" step="5" value="${cust.temp}"><div class="seg" style="margin-top:6px">${[30,40,50].map(v=>`<button data-ctol="${v}" aria-pressed="${cust.tol===v}">±${v}°</button>`).join('')}</div></div></div>
 <label>Rasgos (elige ventajas y compénsalas con debilidades si quieres más puntos)</label>
 <div class="ctraits">${CUST_TRAITS.map(t=>{const on=cust.ts.includes(t.id),bad=t.c<0;return `<button data-ct="${t.id}" aria-pressed="${on}" class="${on?(bad?'danger':'pri'):''}">${t.l}</button>`}).join('')}</div>`;
 $('#bfound').disabled=pts<0}
function renderRaces(){$('#races').innerHTML=RACES.map((r,i)=>`<button class="rc" data-r="${i}" aria-pressed="${i===pickRace}" style="border-color:${i===pickRace?r.col:'var(--line)'}">${portrait(i,68)}<b style="color:${r.col}">${r.n}${r.lvl?' <span class="good" style="font-size:11px;font-weight:600">★ Sencilla</span>':''}</b><small>${r.emp} · clima ideal ${r.temp}° (±${r.tol}°)</small><small>${r.d}<br><span style="color:var(--ink)">${traits(r)}</span></small></button>`).join('')+
 `<button class="rc" data-r="custom" aria-pressed="${pickRace==='custom'}" style="border-color:${pickRace==='custom'?'var(--gold)':'var(--line)'}"><div class="port" style="width:68px;height:68px;--c:var(--gold);display:grid;place-items:center;font:700 28px Oxanium,sans-serif;color:var(--gold)">✦</div><b style="color:var(--gold)">Imperio propio</b><small>Crea tu propia especie y elige sus rasgos</small><small>Nombre, color, clima ideal y sistema de puntos equilibrado.</small></button>`;
 if(pickRace!=='custom')$('#bfound').disabled=false;renderCustom()}
function renderSetup(){renderRaces();
 $('#opts').innerHTML=OPTS.map(([k,n,vs])=>`<div class="og"><h3>${n}</h3><div class="seg" role="group" aria-label="${n}">${vs.map(([v,l,sub])=>`<button data-o="${k}" data-v="${v}" aria-pressed="${String(opt[k])===String(v)}">${l}${sub?`<small>${sub}</small>`:''}</button>`).join('')}</div>${k==='diff'?`<p class="note">${DIFF[opt.diff].d}</p>`:''}</div>`).join('');
 $('#vics').innerHTML=Object.entries(VIC).map(([k,v])=>`<button class="vt" data-vic="${k}" aria-pressed="${!!opt.vic[k]}" ${k==='conq'?'disabled':''}><b>${v.n}</b><small>${k==='eco'?`Acumula ${fmt(({s:8000,m:12000,l:16000})[opt.size])} créditos (según el tamaño de la galaxia).`:v.d}</small></button>`).join('')+
  (opt.vic.score?`<div class="og"><h3>Límite de turnos</h3><div class="seg" role="group" aria-label="Límite de turnos">${[100,200,300].map(n=>`<button data-o="limit" data-v="${n}" aria-pressed="${opt.limit===n}">${n} turnos</button>`).join('')}</div></div>`:'');
 $('#setwarn').hidden=!(G&&!G.over)}
function openSetup(){$('#seedi').value='';renderSetup();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);$('#racec').hidden=false;$('#racec .card').scrollTop=0;$('#bfound').focus({preventScroll:true})}
$('#races').addEventListener('click',e=>{const b=e.target.closest('.rc');if(!b)return;pickRace=b.dataset.r==='custom'?'custom':+b.dataset.r;renderRaces()});
$('#customb').addEventListener('click',e=>{const cc=e.target.closest('[data-cc]');if(cc){cust.col=cc.dataset.cc;renderCustom();return}
 const tl=e.target.closest('[data-ctol]');if(tl){cust.tol=+tl.dataset.ctol;renderCustom();return}
 const ct=e.target.closest('[data-ct]');if(ct){const id=ct.dataset.ct,tr=CUST_TRAITS.find(x=>x.id===id);if(cust.ts.includes(id))cust.ts=cust.ts.filter(x=>x!==id);else{cust.ts=cust.ts.filter(x=>CUST_TRAITS.find(y=>y.id===x)?.k!==tr.k);cust.ts.push(id)}renderCustom()}});
$('#customb').addEventListener('input',e=>{if(e.target.id==='cn')cust.n=e.target.value;else if(e.target.id==='ce')cust.emp=e.target.value;else if(e.target.id==='ctemp'){cust.temp=+e.target.value;const el=$('#ctempl');if(el)el.textContent=`${cust.temp}° (${climate(cust.temp)})`}});
$('#opts').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const k=b.dataset.o;opt[k]=k==='rivals'?+b.dataset.v:b.dataset.v;renderSetup()});
$('#vics').addEventListener('click',e=>{const b=e.target.closest('[data-vic]');if(b){opt.vic[b.dataset.vic]=!opt.vic[b.dataset.vic];renderSetup();return}const l=e.target.closest('[data-o=limit]');if(l){opt.limit=+l.dataset.v;renderSetup()}});
$('#seedr').onclick=()=>{$('#seedi').value=newSeed()};
$('#bfound').onclick=()=>{const first=!G;if(pickRace==='custom'&&custPts()<0)return;opt.seed=$('#seedi').value.trim().toUpperCase().slice(0,16);try{localStorage.setItem(OPTKEY,JSON.stringify(Object.assign({},opt,{seed:''})))}catch(e){}
 const runOpt=pickRace==='custom'?Object.assign({},opt,{custom:buildCustomRace()}):opt;
 newGame(pickRace==='custom'?0:pickRace,runOpt);startCam(home());opt.seed='';genBg();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);outl=!mobile();$('#toasts').innerHTML='';render();if(first)openHelp()};
$('#rcancel').onclick=showTitle;
function titleArt(){const b=$('#tart');if(b.dataset.ok)return;b.dataset.ok=1;
 if(hasArt('portada')){b.innerHTML=`<img class="tcover" src="${ART.portada}" alt="">`;return}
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
function showTitle(){setAuto(false);evActive=false;evFold=false;$('#evdock').hidden=true;document.querySelectorAll('.ov').forEach(o=>o.hidden=true);titleArt();$('#tcont').hidden=!G;
 if(G)$('#tcontd').textContent=`${emp(0)} · turno ${G.turn}${G.over?' · partida terminada':''}`;const wk=weekly(),got=achGot();$('#tweekd').textContent=wk.r.n+(wk.rec&&wk.rec.best?` · tu mejor: ${wk.rec.best} pts`:'');$('#tachd').textContent=`${ACH.filter(a=>got[a.k]).length} de ${ACH.length}`;$('#titlec').hidden=false;(G?$('#tcont'):$('#tnew')).focus()}
function helpKeys(){const K=a=>`<kbd>${kn(a)}</kbd>`;$('#helpk').innerHTML=`${K('end')} fin del turno · ${K('auto')} avance automático · ${K('map')} abrir o cerrar el mapa galáctico · ${K('idle')} siguiente nave sin órdenes · <kbd>Esc</kbd> deseleccionar o volver a la galaxia · ${K('up')}${K('left')}${K('down')}${K('right')} o flechas mover el mapa · ${K('zin')} ${K('zout')} zoom · ${K('home')} mundo natal · ${K('hold')} mantener posición · ${K('doc')} doctrinas · ${K('dip')} diplomacia/consejo · ${K('mkt')} mercado · ${K('sci')} ciencia · ${K('emp')} imperio · ${K('log')} diario · ${K('vic')} victoria · ${K('opt')} opciones · ${K('l1')}–${K('l6')} vistas del mapa. Puedes cambiar las teclas en <b>Opciones › Controles</b>.`}
function openHelp(){helpKeys();const V=G?G.opt.vic:opt.vic;$('#helpi').textContent=(G?`${G.f.length>2?(G.f.length-1)+' imperios rivales compiten':'Un imperio rival compite'} contigo por ${G.planets.length} planetas.`:'Varios imperios rivales compiten contigo por los planetas de la galaxia.')+` Formas de ganar: ${Object.keys(VIC).filter(k=>V[k]).map(k=>VIC[k].n.toLowerCase()).join(', ')}. Consulta tu progreso en la puntuación de la barra superior.`;$('#help').hidden=false}
$('#tcont').onclick=()=>{$('#titlec').hidden=true;render();if(G.over)showEnd();else showEvent()};
$('#tnew').onclick=openSetup;$('#tweek').onclick=startWeekly;$('#tach').onclick=openAch;$('#tsaves').onclick=()=>openSaves();$('#thelp').onclick=openHelp;$('#tcred').onclick=()=>{$('#cred').hidden=false};
$('#bsave').onclick=()=>openSaves();
function applyLoaded(g){G=g;initMeta();for(const s of G.ships)if(s.cap===undefined)s.cap=null;
 save();genBg();const h=home();startCam(h);sel={k:'p',id:h.id};view='sel';outl=!mobile();
 document.querySelectorAll('.ov').forEach(o=>o.hidden=true);evActive=false;evFold=false;$('#evdock').hidden=true;$('#toasts').innerHTML='';updVis();render();if(G.over)showEnd();else showEvent()}
function openSaves(msg,cls){setAuto(false);
 const fmtD=ts=>ts?new Date(ts).toLocaleString('es-ES',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
 const slots=[1,2,3].map(i=>{const info=slotInfo(i),r=info&&RACES[info.race];
  return `<div class="slot"><div class="si"><b>Ranura ${i}${r?` · <span style="color:${r.col}">${r.emp}</span>`:' · vacía'}</b><small>${info?`Turno ${info.t} · ${info.pl} planeta${info.pl===1?'':'s'}${info.over?' · terminada':''}${info.at?' · '+fmtD(info.at):''}`:'Sin partida guardada'}</small></div><div class="btns">${G?`<button data-ssave="${i}">Guardar</button>`:''}${info?`<button class="pri" data-sload="${i}">Cargar</button><button data-sdel="${i}">Borrar</button>`:''}</div></div>`}).join('');
 $('#saveb').innerHTML=`<h2>Partidas guardadas</h2><p>Tu partida actual se guarda sola en cada turno. Usa las ranuras locales o guarda un archivo <b>.json</b> en tu nube (Drive, OneDrive, iCloud…).</p>
 ${msg?`<p class="res ${cls||''}" style="margin-bottom:10px">${msg}</p>`:''}
 <div class="slots">${slots}</div>
 <h3 style="margin-top:4px">Archivo JSON (copia en la nube)</h3>
 <p class="note" style="margin:0 0 8px">Descarga tu partida como archivo <code>.json</code> para guardarla en Google Drive, OneDrive, iCloud o llevarla a otro dispositivo, y cárgala de nuevo cuando quieras.</p>
 <div class="btns" style="margin-bottom:12px">${G?'<button class="pri" data-sjson>Descargar .json</button>':''}<button data-sfile>Cargar archivo .json</button><input type="file" id="savefile" accept=".json,application/json,.txt" hidden></div>
 <h3 style="margin-top:4px">Texto rápido (portapapeles)</h3>
 <textarea class="savetx" id="savetx" placeholder="Pulsa «Generar texto» para exportar la partida actual, o pega aquí un código IV2: o JSON para importarlo." spellcheck="false"></textarea>
 <div class="btns">${G?'<button data-sexp>Generar y copiar texto</button>':''}<button data-simp>Importar texto</button><button data-close>Cerrar</button></div>`;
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
 {n:'Tiempos de hierro',d:'Sin Crisis; solo se gana por conquista, dominio o puntos.',o:{crisis:'off',rivals:4,vic:{conq:true,dom:true,sci:false,dip:false,eco:false,score:true}}},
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
 const fmtD=ts=>new Date(ts).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'});
 $('#achb').innerHTML=`<div class="wkly"><div><small>Desafío de la semana ${wk.w} · cambia cada lunes</small><b>${wk.r.n}</b><p>${wk.r.d} Juegas con <span style="color:${r.col}">${r.emp}</span>; la galaxia es la misma para todos esta semana.</p>
  <p class="note">${wk.rec?`Partidas: ${wk.rec.played||0} · mejor puntuación: ${wk.rec.best||'—'}${wk.rec.won?' · ¡ganado!':''}`:'Aún no lo has jugado.'}</p></div><button class="pri" id="achw">Jugar el desafío</button></div>
  <h3>Logros · ${n} de ${ACH.length}</h3><div class="achl">${ACH.map(a=>`<div class="ach${got[a.k]?' on':''}"><b>${got[a.k]?'★':'☆'} ${a.n}</b><span>${a.d}</span>${got[a.k]?`<small>${fmtD(got[a.k])}</small>`:''}</div>`).join('')}</div>`;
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
 {t:'Tu mundo natal',d:()=>`Selecciona ${homeP().name} en la lista de la izquierda o tocándolo en el mapa.`,hl:()=>[`#ol [data-sp="${homeP().id}"]`,'#mtog'],ok:()=>sel&&sel.k==='p'&&sel.id===homeP().id},
 {t:'El panel del planeta',d:()=>'Se divide en pestañas: Resumen (población, impuestos, mineral), Edificios, Astillero y Más (superficie y proyectos). Pasa el ratón por cualquier cifra o botón para ver su detalle y su coste.',hl:['#pane .ptabs'],tab:'res'},
 {t:'Construye',d:()=>'Las minas dan mineral, las fábricas créditos y los laboratorios ciencia. Cada tarjeta muestra cuánto gana la siguiente y su coste con el icono de cada recurso (en rojo, lo que te falta). Construye dos edificios cualesquiera.',hl:['#pane .tiles'],tab:'edi',start:()=>({n:homeP().mines+homeP().fac+homeP().labs}),ok:s=>homeP().mines+homeP().fac+homeP().labs>=s.n+2},
 {t:'Astillero',d:()=>`En la pestaña Astillero cada nave indica para qué sirve, su daño, casco, velocidad, coste y mantenimiento. Más adelante podrás crear tus propias naves de guerra con el Diseñador (tecla ${kn('dsg')}). Construye un Explorador.`,hl:['#pane .shl'],tab:'ast',start:()=>({n:myS().length}),ok:s=>myS().length>s.n},
 {t:'La barra superior',d:()=>'Pasa el ratón sobre tus créditos: verás de dónde vienen y en qué se gastan. Lo mismo con ciencia, mineral, población y flota.',hl:['#res [data-tt="cr"]','#res']},
 {t:'Investiga',d:()=>'Abre la ciencia en la barra superior: ahí eliges qué rama investigar y puedes encolar la siguiente. Cada nivel mejora tus naves, tu industria o los climas que toleras.',hl:['#res [data-v="sci"]'],ok:()=>view==='sci'},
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
  if(!tuto.sc&&e.closest('#side,#ol')){e.scrollIntoView({block:'nearest'});}
  const r=e.getBoundingClientRect(),x=Math.min(innerWidth-2,Math.max(1,r.left+r.width/2)),y=Math.min(innerHeight-2,Math.max(1,r.top+Math.min(r.height/2,20)));
  box.style.pointerEvents='none';const t=document.elementFromPoint(x,y);box.style.pointerEvents='';return !!t&&(e.contains(t)||t.contains(e))};
 const el=sels.map(s=>document.querySelector(s)).find(seen);tuto.sc=true;
 if(!el){hl.hidden=true;return}const r=el.getBoundingClientRect(),cl=el.closest('#side,#outl'),c=cl?cl.getBoundingClientRect():{top:0,bottom:innerHeight,left:0,right:innerWidth};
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
 b.title=auto.on?'Pausar el avance automático (Intro)':(autoWhy?`Detenido: ${autoWhy}. `:'')+'Avanzar turnos solo (Intro)';
 const sp=$('#autos');sp.textContent=ASPD[auto.spd][1];sp.title=`Velocidad: un turno cada ${String(ASPD[auto.spd][0]/1000).replace('.',',')} s`;sp.setAttribute('aria-label',sp.title);
 b.disabled=sp.disabled=off;$('#endw').classList.toggle('run',auto.on)}
function setAuto(on,why,hot){auto.on=!!on&&!!G&&!G.over;clearTimeout(autoT);autoT=null;
 if(auto.on){autoWhy='';autoHot=null;autoSnap=alertSnap();schedule()}else{autoWhy=why||'';if(hot)autoHot=hot}
 if(G)renderAlerts();renderAuto()}
const schedule=()=>{clearTimeout(autoT);autoT=setTimeout(autoTick,ASPD[auto.spd][0])};
function autoTick(){if(!auto.on)return;
 if(!G||G.over||!$('#titlec').hidden||!$('#racec').hidden||!$('#endc').hidden){setAuto(false);return}
 if(evActive){setAuto(false,'un suceso espera tu decisión');return}
 // con otra ventana abierta, el menú contextual o la pestaña oculta, espera sin avanzar
 if([...document.querySelectorAll('.ov')].some(o=>!o.hidden)||!$('#ctx').hidden||document.hidden){schedule();return}
 nextTurn()}
function nextTurn(){if(!G||G.over)return;if(evActive){setEvFold(false);return}const from=new Map(lastPos),mark=G.log[0];
 playSfx('turn');fxHold=performance.now()+(auto.on?Math.min(480,ASPD[auto.spd][0]*.45):GLIDE_T*.85);endTurn();fxHold=0;startGlide(from);if(!auto.on)return;
 if(G.over){setAuto(false);return}
 if(evActive||!$('#evc').hidden){setAuto(false,'un suceso espera tu decisión');return}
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
 const E=EV[e.k],c=evCtx(e),eak=EVART[e.k],title=typeof E.t==='function'?E.t(c):E.t;
 $('#evart').innerHTML=E.art==='dip'?`<div class="evdip" style="--c:${col(e.o)}">${portrait(G.f[e.o].race,92)}<div class="evdn"><b>${RC(e.o).emp}</b><small>${RC(e.o).lead} · ${PERS[RC(e.o).pers].n}</small></div></div>`:eak&&hasArt(eak)?`<div class="evban"><img src="${ART[eak]}" alt=""></div>`:c.p?`<div class="evp">${planetSvg(c.p,104)}</div>`:ANOMART;
 $('#evt').textContent=title;$('#evd').textContent=E.d(c);
 syncEvBar(title,c.p,E.art==='dip');
 $('#evo').innerHTML=E.o.map((o,i)=>{const ok=!o.ok||o.ok(c),l=typeof o.l==='function'?o.l(c):o.l,h=typeof o.h==='function'?o.h(c):o.h;return `<button class="opt" data-ev="${i}" ${ok?'':'disabled'}><b>${l}</b>${h?`<small>${h}</small>`:''}</button>`}).join('');
 if(!wasOpen)playSfx('alert');
 box.hidden=false;$('#evo button:not(:disabled)')?.focus()}
$('#evmin').onclick=()=>{playSfx('click');setEvFold(true)};
$('#evgo').onclick=focusEvPlanet;
$('#evdk-go').onclick=focusEvPlanet;
$('#evdk-open').onclick=()=>{playSfx('click');setEvFold(false)};
$('#evdt').onclick=()=>{playSfx('click');setEvFold(false)};
$('#evo').addEventListener('click',ev=>{const b=ev.target.closest('[data-ev]');if(!b||b.disabled)return;const v=b.dataset.ev;
 if(v==='old'){G.events.shift();save();showEvent();render();return}
 if(v==='next'){showEvent();render();return}
 const e=G.events[0];if(!e)return;const c=evCtx(e),res=EV[e.k].o[+v].f(c);G.events.shift();G.stats.ev++;checkMissions();pruneSel();save();
 $('#evo').innerHTML=`<p class="res"></p><button class="pri" data-ev="next">Continuar</button>`;$('#evo .res').textContent=res;$('#evo button').focus();render()});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{b.closest('.ov').hidden=true});
$('#batc').addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c){$('#batc').hidden=true;return}
 const g=e.target.closest('[data-batgo]');if(g){$('#batc').hidden=true;const pl=P(+g.dataset.batgo);center(pl);sel={k:'p',id:pl.id};view='sel';render()}});
let findFilter='all';
function openFind(){if(!G)return;setAuto(false);findFilter='all';$('#findc').hidden=false;const inp=$('#findi');inp.value='';
 document.querySelectorAll('#findf button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ff==='all'));renderFind('');inp.focus()}
function renderFind(q){const s=String(q||'').trim().toLowerCase(),res=[];
 if(findFilter!=='ship')for(const p of G.planets){const kn=p.owner===0||!!G.known[p.id];
  const isLeg=kn&&typeof LEG_FEATS!=='undefined'&&(p.feats||[]).some(fk=>LEG_FEATS.has(fk));
  const hasGate=kn&&G.f.some(f=>f.alive&&f.gate&&f.gate.p===p.id);
  if(findFilter==='leg'&&!isLeg)continue;
  if(findFilter==='gate'&&!hasGate)continue;
  if(findFilter==='my'&&p.owner!==0)continue;
  const tags=[p.name,kn?PTYPES[p.ptype].n:'sin explorar',kn?knownFeats(p).map(k=>PFEATS[k].n).join(' '):'',isLeg?'legendario':'',hasGate?'puerta estelar':'',p.owner===0&&p.spec?SPECS[p.spec].n:'',p.megaDone?MEGAS[p.megaDone].n:''].join(' ').toLowerCase();
  if(!s||tags.includes(s)){const sub=(isLeg?'★ Legendario · ':'')+(hasGate?'Puerta Estelar · ':'')+(!kn?'Sin explorar':p.owner===0?`${PTYPES[p.ptype].n} · tuyo · ${fmt(p.pop)}k`:p.owner>0?`${PTYPES[p.ptype].n} · ${emp(p.owner)}`:`${PTYPES[p.ptype].n} · ${isGas(p)?'gas':Math.round(hab(p,0)*100)+'% hab.'}`);
   res.push({k:'p',id:p.id,o:kn?p.owner:-1,name:p.name,sub,pri:hasGate?-1:isLeg?-.5:p.owner===0?0:kn?1:2})}}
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
document.addEventListener('click',e=>{if(!G)return;if(!e.target.closest('#ctx')&&e.target!==cv)closeCtx();
 const t=e.target.closest('[data-a],[data-sp],[data-ss],[data-sg],[data-fold],[data-v],[data-nav],[data-al],[data-p],[data-bat],[data-lens],[data-sort],[data-dtab],[data-ptab],[data-ltab],[data-doctab],[data-ob]');if(!t||t.disabled||t.tagName==='INPUT'||t.closest('.ov'))return;const d=t.dataset;
 if(d.sp!=null){closeCtx();sel={k:'p',id:+d.sp};view='sel';if(t.closest('#outl,.list'))center(P(+d.sp));if(t.closest('.sysnav')&&sysV())center(P(+d.sp));if(mobile()&&t.closest('#outl'))outl=false;playSfx('click');render()}
 else if(d.ss!=null){sel={k:'s',id:+d.ss};view='sel';const s=selShips()[0];if(s&&t.closest('#outl,.list'))center(s);if(mobile()&&t.closest('#outl'))outl=false;playSfx('click');render()}
 else if(d.sg!=null){const gids=d.sg.split(',').map(Number).filter(id=>G.ships.some(x=>x.id===id));if(gids.length){sel=gids.length===1?{k:'s',id:gids[0]}:{k:'g',ids:gids};view='sel';const s=selShips()[0];if(s)center(s);if(mobile()&&t.closest('#outl'))outl=false;playSfx('click');render()}}
 else if(d.ob!=null){sel={k:'o',id:+d.ob};view='sel';const S=SY(Math.floor(+d.ob/10));if(S&&SYSM!==S.id)openSys(S.id);playSfx('click');render()}
 else if(d.fold){fold[d.fold]=!fold[d.fold];playSfx('click');renderOutl()}
 else if(d.dtab){dipTab=d.dtab;playSfx('click');render()}
 else if(d.ptab){plTab=d.ptab;playSfx('click');render()}
 else if(d.ltab){logTab=d.ltab;playSfx('click');render()}
 else if(d.doctab){docTab=d.doctab;playSfx('click');render()}
 else if(d.v||d.nav){const nv=d.v||d.nav;view=view===nv?null:nv;playSfx('click');render()}
 else if(d.al){playSfx('click');alertAct(d.al)}
 else if(d.bat!=null){t.classList.contains('toast')&&t.remove();playSfx('click');openBattle(+d.bat)}
 else if(d.p!=null){const p=P(+d.p);center(p);sel={k:'p',id:p.id};view='sel';t.classList.contains('toast')&&t.remove();playSfx('click');render()}
 else if(d.lens){lens=d.lens;playSfx('click');render()}
 else if(d.sort){if(plSort.k===d.sort)plSort.dir*=-1;else{plSort.k=d.sort;plSort.dir=d.sort==='name'?1:-1}playSfx('click');render()}
 else act(d)});
const pane=$('#pane');
pane.addEventListener('input',e=>{const k=e.target.dataset.xf;if(k){const ss=selShips(),sh=ss.length===1?ss[0]:null;if(!sh||sh.at==null)return;const x=xf(sh);x[k]=+e.target.value;const lb=$('#xv-'+k);if(lb)lb.innerHTML=xvText(k,+e.target.value,sh,P(sh.at));const b=pane.querySelector('[data-a="un"]');if(b&&k==='col')b.textContent='Colonizar con '+e.target.value+'k';return}if(e.target.dataset.a!=='tax'||!sel)return;const p=P(sel.id);p.tax=+e.target.value;$('#taxh').textContent=`Impuestos ${p.tax} %`;$('#taxn').textContent=taxNote(p)});
pane.addEventListener('change',e=>{const ds=e.target.dataset.dslot;if(ds&&DSG){const [k,i]=ds.split(':');DSG[k][+i]=e.target.value||null;const n=$('#pane [data-dsn]');if(n)DSG.n=n.value;renderSide();return}
 if(e.target.dataset.a==='tax'){save();render()}else if(e.target.dataset.a==='mktp'){mktPid=+e.target.value;render()}});
// tecla normalizada: la reasignación usa e.key en minúsculas
const normK=e=>e.key===' '||e.key==='Spacebar'?' ':e.key.toLowerCase();
document.addEventListener('keydown',e=>{
 if(keyCap){e.preventDefault();e.stopPropagation();const k=normK(e);
  if(k==='escape'){keyCap=null;renderOpts();return}
  if(['shift','control','alt','meta','capslock','contextmenu'].includes(k))return;
  const prev=keyAct(k);if(prev&&prev!==keyCap)KEYS[prev]=KEYS[keyCap];KEYS[keyCap]=k;keyCap=null;saveKeys();renderOpts();if(G)render();return}
 if(!G)return;const open=[...document.querySelectorAll('.ov')].filter(o=>!o.hidden);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){if(!open.length||open[0].id==='findc'){e.preventDefault();openFind()}return}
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
 else if(['sci','emp','log','dip','vic','doc','mkt','dsg'].includes(a)){view=view===a?null:a;render()}
 else if(a[0]==='l'&&a.length===2){lens=['pol','hab','res','dip','feat','trade'][+a[1]-1];render()}});
// M: de un sistema a la galaxia y de la galaxia al sistema bajo el ratón, al seleccionado o al último abierto
function toggleMap(){if(SYSM!=null){leaveSys();return}
 const sid=hov&&hov.k==='sys'?hov.id:sel&&sel.k==='p'?P(sel.id).sys:lastSys!=null?lastSys:home().sys;openSys(sid)}
/* ---------- panel de opciones ---------- */
let optTab='juego';
function openOpts(){keyCap=null;optTab=optTab||'juego';renderOpts();$('#optc').hidden=false}
function renderOpts(){const b=$('#optb');if(!b)return;
 $('#optt').innerHTML=[['juego','Juego'],['graf','Gráficos'],['son','Sonido'],['ctl','Controles']].map(([k,n])=>`<button data-otab="${k}" aria-pressed="${optTab===k}">${n}</button>`).join('');
 const seg=(key,list)=>`<div class="seg">${list.map(([v,n,d])=>`<button data-oset="${key}" data-v="${v}" aria-pressed="${UOPT[key]===v}">${n}${d?`<small>${d}</small>`:''}</button>`).join('')}</div>`;
 const rng=(key,n)=>`<label class="orng"><span>${n}</span><input type="range" min="0" max="100" step="5" value="${Math.round(UOPT[key]*100)}" data-orng="${key}"><b>${Math.round(UOPT[key]*100)} %</b></label>`;
 let h='';
 if(optTab==='juego')h=`<h3 class="sub">Idioma del juego</h3><div class="seg langs" data-notr>${Object.entries(LANGS).map(([k,n])=>`<button data-lang="${k}" aria-pressed="${LANG===k}">${n}</button>`).join('')}</div>${LANG!=='es'?`<p class="note">La interfaz está traducida; algunos sucesos y textos largos siguen en español por ahora.</p>`:''}
  <h3 class="sub">Animación del fin del turno</h3>${seg('anim',[['rapida','Rápida','0,5 s'],['normal','Normal','1 s'],['lenta','Lenta','1,8 s'],['off','Sin animación','']])}
  <h3 class="sub">Desplazar el mapa con el borde de la pantalla</h3>${seg('edge',[[false,'No',''],[true,'Sí','al llevar el ratón al borde']])}
  <p class="note">El avance automático tiene su propia velocidad en el botón de ajustes junto a «Auto».</p>`;
 else if(optTab==='graf')h=`<h3 class="sub">Efectos visuales</h3>${seg('fx',[['alta','Altos','galaxia pintada, brillos y rutas animadas'],['baja','Bajos','más rápido en equipos modestos']])}
  <h3 class="sub">Perspectiva del mapa</h3>${seg('incl',[[false,'Cenital','vista desde arriba'],[true,'Inclinada','la galaxia y los sistemas se ven en ángulo']])}
  <h3 class="sub">Nombres en el mapa galáctico</h3>${seg('labels',[['todas','Todos los sistemas explorados',''],['importantes','Solo los habitados','']])}`;
 else if(optTab==='son')h=`<h3 class="sub">Volumen</h3>${rng('sfxV','Efectos')}${rng('musV','Música')}<p class="note">Los botones de la barra superior activan o silencian la música y los efectos.</p>`;
 else{h=`<p class="note">Pulsa una tecla para cambiarla y luego la nueva. <kbd>Esc</kbd> cancela. Si la tecla ya estaba en uso, las dos se intercambian. Las flechas siempre mueven el mapa.</p><div class="klist">`;
  for(const [a,n] of KACT){if(a==='g'){h+=`<h3 class="sub">${n}</h3>`;continue}
   h+=`<div class="krow"><span>${n}</span><button data-kb="${a}" class="${keyCap===a?'on':''}">${keyCap===a?'Pulsa una tecla…':keyLabel(KEYS[a])}</button></div>`}
  h+=`</div><button data-kreset>Restablecer teclas</button>`}
 b.innerHTML=h}
function applyOpts(){GLIDE_T=ANIMT[UOPT.anim];if(G){tKey='';draw()}}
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
  if(k==='cr'){const pl=mp.reduce((a,p)=>a+income(p),0),tr=tradeNet(0).tot;let st=0,sh=0,n=0;for(const x of G.ships){if(x.owner!==0)continue;if(isSta(x))st+=upkOf(x);else{sh+=upkOf(x);n++}}
   const cap=navCap(0),over=n>cap?sh*(n-cap)/n:0,net=pl+tr-st-over;
   return `<h4>Créditos por turno</h4>${row('Impuestos y fábricas ('+mp.length+' planetas)',sg(pl))}${row('Comercio',sg(tr))}${row('Estaciones orbitales',sg(-st))}${row(`Flota sobre la capacidad (${n}/${cap})`,sg(-over),over>0?'bad':'')}<div class="ttr tot"><span>Neto</span><b class="${net<0?'bad':'good'}">${sg(net)}</b></div><h5>Mayores ingresos</h5>${top(mp,income,v=>sg(v))}<p class="ttn">Clic para abrir el resumen del imperio.</p>`}
  if(k==='sci'){const rp=rpOf(0),c=f.res?tcost(f.tech[f.res]):0;
   return `<h4>Investigación por turno</h4>${row('Total',sg(rp))}${row('En reserva',fmt(f.rp))}${f.res?row('Rama en curso',`${TECH[f.res].n} ${f.tech[f.res]+1}`)+row('Coste',fmt(c))+row('Turnos restantes',rp>0?Math.max(1,Math.ceil((c-f.rp)/rp)):'—'):'<p class="ttn bad">No hay investigación en curso.</p>'}${(f.rq||[]).length?row('En cola',f.rq.map(x=>TECH[x].n).join(' → ')):''}<h5>Mayores laboratorios</h5>${top(mp,research,v=>sg(v))}`}
  if(k==='ore'){const ex=mp.reduce((a,p)=>a+oreProd(p),0);
   return `<h4>Mineral</h4>${row('Almacenado en tus planetas',fmt(mp.reduce((a,p)=>a+p.ore,0)))}${row('Extracción por turno',sg(ex))}${row('Veta restante total',fmt(mp.reduce((a,p)=>a+p.dOre,0)))}<h5>Mayores minas</h5>${top(mp,oreProd,v=>sg(v))}<p class="ttn">Al agotarse una veta, las minas siguen produciendo al 30 % (extracción profunda). Puedes comprar o vender mineral en Diplomacia → Mercado.</p>`}
  if(k==='cry'){const ds=mp.filter(p=>p.dCry>0);return `<h4>Cristal</h4>${row('En reserva',fmt(f.cry||0))}${row('Extracción por turno',sg(cryRate(0)))}${row('Precio actual en mercado',mktPrice('cry',false)+' cr/u')}${row('Veta restante en tus planetas',fmt(ds.reduce((a,p)=>a+p.dCry,0)))}<h5>Vetas propias</h5>${top(ds,p=>p.dCry,v=>fmt(v))||'<p class="ttn">Ninguno de tus planetas tiene veta.</p>'}<p class="ttn">Mineral estratégico para cruceros, destructores, acorazados y estaciones de nivel 3. Se extrae en planetas con veta, con Colectores en gigantes gaseosos, o en Diplomacia → Mercado.</p>`}
  if(k==='pop')return `<h4>Población</h4>${row('Total',fmt(mp.reduce((a,p)=>a+p.pop,0))+'k')}${row('Capacidad máxima',fmt(mp.reduce((a,p)=>a+maxPop(p),0))+'k')}<h5>Mayores colonias</h5>${top(mp,p=>p.pop,v=>fmt(v)+'k')}`;
  if(k==='fleet'){const sh=myS().filter(x=>!isSta(x)),cap=navCap(0),by={};for(const x of sh)by[x.type]=(by[x.type]||0)+1;
   return `<h4>Planetas y flota</h4>${row('Planetas',mp.length)}${row('Naves',`${sh.length} de ${cap} libres`,sh.length>cap?'bad':'')}<h5>Composición</h5>${Object.entries(by).map(([t,n])=>row(T[t].n,'×'+n)).join('')||'<p class="ttn">Sin naves.</p>'}<p class="ttn">Capacidad naval = 4 + 1 por planeta. Las naves por encima pagan un 3 % de su precio por turno; las estaciones pagan siempre.</p>`}
  if(k==='coh'){const n=(f.doc||[]).length;return `<h4>Cohesión</h4>${row('Acumulada',fmt(f.coh||0))}${row('Por turno',(cohRate(0)>=0?'+':'')+cohRate(0).toFixed(1))}${n<12?row('Siguiente rasgo',fmt(docCost(n))):''}${row('Rasgos adoptados',n+'/12')}<p class="ttn">Se gasta en Doctrinas y Edictos. Clic para abrir.</p>`}
  if(k==='score'){const r=ranking(),i=r.findIndex(x=>x.o===0),m=score(0);
   return `<h4>Puntuación · puesto ${i+1}.º de ${r.length}</h4>${[['Planetas',m.pl],['Población',m.pop],['Ciencia',m.sci],['Flota',m.fl],['Economía',m.eco],['Reliquias',m.rel],['Amenazas',m.thr],['Socios',m.soc],['Vasallos',m.vas||0],['Objetivos',m.mis]].map(([a,b])=>row(a,fmt(b))).join('')}<div class="ttr tot"><span>Total</span><b>${fmt(m.tot)}</b></div>${G.opt.vic.score?`<p class="ttn">Turno ${G.turn} de ${G.opt.limit}.</p>`:''}`}
  return ''}
 function hide(){TT.hidden=true;cur=null}
 function place(el){const r=el.getBoundingClientRect(),w=TT.offsetWidth,h=TT.offsetHeight,vw=innerWidth,vh=innerHeight;
  let x=Math.min(vw-w-8,Math.max(8,r.left)),y=r.bottom+6;if(y+h>vh-8)y=Math.max(8,r.top-h-6);TT.style.left=x+'px';TT.style.top=y+'px'}
 document.addEventListener('pointerover',e=>{if(!G||e.pointerType!=='mouse')return;const el=e.target.closest&&e.target.closest('[data-tt],[title],[data-title]');
  if(!el||el===cur||el.closest('#tt'))return;if(!el)return hide();
  let html='';if(el.dataset.tt)html=ttTop(el.dataset.tt);else{if(el.hasAttribute('title')){el.dataset.title=el.getAttribute('title');el.removeAttribute('title')}const t=el.dataset.title;if(t)html=`<p>${t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c])}</p>`}
  if(!html)return hide();cur=el;TT.innerHTML=html;TT.hidden=false;place(el)});
 document.addEventListener('pointerout',e=>{if(cur&&(!e.relatedTarget||!cur.contains(e.relatedTarget)))hide()});
 document.addEventListener('pointerdown',hide);
 document.addEventListener('keydown',hide);
 new MutationObserver(()=>{if(cur&&!document.body.contains(cur))hide()}).observe(document.body,{childList:true,subtree:true});
}

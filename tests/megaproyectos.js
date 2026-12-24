// Megaproyectos por fases: decisiones, usos, carrera por las obras únicas, sabotaje, socios, conquista, partidas antiguas y traducciones (FALTAN=1 las lista).
const { src } = require('./comun');
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path');
const load = lang =>
  new Function(
    'document',
    'localStorage',
    'LG',
    'FALTAN',
    [
      'i18n.js',
      'logic',
      'meta',
      'sucesos.js',
      'federaciones.js',
      'flotas.js',
      'precursores.js',
      'situaciones.js',
      'companias.js',
      'deudas.js',
      'megaproyectos.js',
    ]
      .map(src)
      .join('\n') +
      `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}
const TX_=new Set(),RND=Math.random;let rec=true;save=()=>{};showEnd=()=>{};
return function(assert){
 const txt=x=>{assert(typeof x==='string'&&!/[{}]|undefined|NaN|null/.test(x),String(x));if(x&&rec)TX_.add(x);return x},val=(x,c)=>typeof x==='function'?x(c):x;
 log=m=>txt(m);moment=m=>txt(m);const pn0=pushNotif;pushNotif=(a,b,t,s,...r)=>{txt(t);if(s)txt(s)};
 const quiet=f=>{const r=rec;rec=false;const v=f();rec=r;return v};
 const start=(seed,o={})=>quiet(()=>{newGame(0,{seed,rivals:3,size:'m',crisis:'off',...o});G.events=[];for(const i of [1,2,3]){delete G.dip[i].ct;Object.assign(G.dip[i],{met:true,state:'paz',op:0,trust:0})}for(const f of G.f){Object.assign(f,{cr:20000,gas:999,mo:999,coh:300});f.tech={fis:8,ing:8,bio:8}}for(const p of G.planets)if(p.owner>=0)Object.assign(p,{ore:20000,yard:true,pop:90});return capitalOf(0)});
 const rnd=(v,f)=>{Math.random=()=>v;try{return f()}finally{Math.random=RND}};
 const go=(n=1,v=.99)=>rnd(v,()=>{for(let i=0;i<n;i++){G.turn++;megaStep()}});
 const card=id=>megaSits().map(x=>{[x.n,x.b,x.d,x.e].forEach(txt);assert(x.v>=0&&x.v<=100);return x}).find(x=>x.id===id);
 const ev=k=>G.events.find(e=>e.k===k);
 const ask=(k,i)=>{const e=ev(k);assert(e,'falta '+k);G.events=G.events.filter(x=>x!==e);const c={e,o:e.o,p:P(e.p)},E=EV[k];txt(val(E.t,c));txt(val(E.d,c));for(const o of E.o){txt(val(o.l,c));txt(val(o.h,c))}const o=E.o[i];if(o.ok&&!o.ok(c))return false;txt(o.f(c));return true};
 const until=(p,f)=>{let n=0;while(p.mega&&!p.mega.wait&&n++<30)go();return n};
 // cada obra con sus dos usos, de principio a fin
 for(const k in MEGAS)for(const v of ['a','b']){const p=start('K'+k+v),M=MEGAS[k];[M.n,M.d,MEGV[k][v].n,MEGV[k][v].d].forEach(txt);
  if(k==='puente'){for(const w of [...G.worms])if(w.includes(p.sys))G.worms.splice(G.worms.indexOf(w),1);const S=G.sys.filter(s=>s.id!==p.sys&&sysOwnS(s.id)<0&&wormOf(s.id)==null&&!isGas(P(s.pl[0])))[0];Object.assign(P(S.pl[0]),{owner:0,pop:40});OWNV++}
  assert.equal(megaWhy(p,k),'');const cr=G.f[0].cr,c=megCost(k);assert(startMega(p,k));assert.equal(cr-G.f[0].cr,c.cr);assert(txt(megaWhy(p,k)));card('meg:'+p.id);
  assert.equal(until(p),M.t/4);assert.equal(megProg(p),25);assert.equal(megStage(p),1);assert.equal(card('meg:'+p.id).v,25);const t=G.turn;go(5);assert.equal(megProg(p),25,'espera la decisión');assert(ask('mega_1',0));
  until(p);assert.equal(megStage(p),2);assert(ask('mega_2_'+k,v==='a'?0:1));assert.equal(p.mega.v,v);until(p);assert(ask('mega_3',0));assert.equal(megStage(p),3);until(p);
  assert.equal(p.megaDone,k);assert.equal(p.mv,v);assert(!p.mega);assert.equal(megStage(p),4);assert(!card('meg:'+p.id));const tot=cr-G.f[0].cr;assert(Math.abs(tot-M.cr)<30,k+' cuesta '+tot);
  const b=MEGV[k][v].b;for(const q in b)assert(Math.abs(relB(0,q)-b[q])<1e-9,k+q);assert(baseScore(0).meg>0);if(k==='puente'){assert.equal(wormOf(p.sys),p.brg.b);assert(sysNeighbors(p.sys).includes(p.brg.b));if(v==='a')assert.equal(sysOwnS(p.brg.b),0)}
  if(k==='recolector'){const q={...p,megaDone:null};if(v==='a')assert.equal(Math.round(income(p)-income(q)),100);else assert.equal(Math.round(research(p)-research(q)),55)}
  if(k==='megaast')assert.equal(buildLim(p)-buildLim({...p,megaDone:null}),v==='a'?1:0);
  JSON.parse(JSON.stringify(G))}
 // turnos dobles, socio, encendido con fallo y sin él, inauguración, parar y seguir
 {const p=start('D');startMega(p,'corona');until(p);const s=stab(p);assert(ask('mega_1',1));assert.equal(p.mega.t,2);assert(stab(p)<=s-9);until(p);assert(ask('mega_2_corona',2),'parar');assert(p.mega.wait);go(4);assert(p.mega.wait);assert(megaDo(p,'b'));assert.equal(megaDo(p,'b'),false);until(p);
  const cp=structuredClone(G),id=p.id;assert(ask('mega_3',1));assert.equal(p.mega.t,1);go(1,.1);assert(!p.megaDone);assert.equal(p.mega.f,3);assert.equal(p.mega.ya,false);go(3,.1);assert.equal(p.megaDone,'corona');
  G=structuredClone(cp);const q=P(id),op=G.dip[1].op,coh=G.f[0].coh;assert(ask('mega_3',2));until(q);assert.equal(q.megaDone,'corona');assert.equal(G.dip[1].op,op+8);assert.equal(G.f[0].coh,coh+80);
  G=structuredClone(cp);G.f[0].cr=10;assert.equal(ask('mega_3',0),false);assert(megOpts(P(id)).every(x=>txt(x.why)))}
 {const p=start('S');startMega(p,'archivo');until(p);assert.equal(megMate(p),null);assert.equal(ask('mega_1',2),false);G.dip[2].op=40;G.dip[3].op=30;assert.equal(megMate(p),2);megOpts(p).forEach(x=>{txt(x.l);txt(x.h)});const c1=megCost('archivo').cr,cr=G.f[0].cr,c2=G.f[2].cr;assert(megaDo(p,'soc'));assert.equal(cr-G.f[0].cr,c1/2);assert.equal(c2-G.f[2].cr,750);assert.deepEqual(p.mega.ms,[2]);until(p);megaDo(p,'a');until(p);megaDo(p,'seg');until(p);assert(Math.abs(relB(2,'sci')-.14/3)<1e-9);assert(!relB(3,'sci'));G.dip[2].state='war';megaCalc();assert(!relB(2,'sci'),'en guerra no hay reparto')}
 // carrera: quien termina primero se la queda y el otro elige qué hacer con lo suyo
 {const p=start('R'),q=capitalOf(2);startMega(p,'corona');go(3);assert(startMega(q,'corona'));assert(card('meg:'+q.id));p.mega.sv=true;Object.assign(q.mega,{f:3,left:1,v:'a'});go();assert.equal(q.megaDone,'corona');assert(!p.mega);assert(ev('mega_late').cr>0);assert(txt(megaWhy(p,'corona')));const cp=structuredClone(G),cr=G.f[0].cr;assert(ask('mega_late',0));assert(G.f[0].cr>cr);G=structuredClone(cp);const s=stab(P(p.id));assert(ask('mega_late',1));assert(stab(P(p.id))>=Math.min(100,s+7));
  start('R2');const a=capitalOf(0),b=capitalOf(1);startMega(b,'archivo');startMega(a,'archivo');a.mega.sv=true;Object.assign(a.mega,{f:3,left:1,v:'b'});const c=G.f[1].cr;go();assert.equal(a.megaDone,'archivo');assert(!b.mega);assert(G.f[1].cr>c)}
 // sabotaje del jugador y contra el jugador
 {const p=start('X'),q=capitalOf(1);startMega(q,'puente')||startMega(q,'corona');assert.equal(megSabWhy(q),'');const l=q.mega.left;rnd(.3,()=>assert(megaAct(q,'sab')));assert(megHeld(q));assert.equal(G.dip[1].op,-25);txt(megSabWhy(q));go(3);assert.equal(q.mega.left,l);go(3);assert(q.mega.left<l);assert(txt(megSabWhy(q)).startsWith('Espera')||!megSabWhy(q));G.f[0].msT=0;rnd(.99,()=>assert(megaAct(q,'sab')));assert(!megHeld(q));G.f[0].msT=0;G.f[0].cr=0;txt(megSabWhy(q));assert.equal(megaAct(q,'sab'),false);
  for(let i=0;i<3;i++){const p=start('Y'+i);G.dip[1].state='war';startMega(p,'corona');G.turn+=2;p.mega.t0-=3;go(1,.01);assert(ev('mega_sab'),'sabotaje');assert(ask('mega_sab',i));if(i)assert(megHeld(p));else{assert(p.mega.sv);G.turn+=20;p.mega.sT=0;go(1,.01);assert(!ev('mega_sab'))}}}
 // cooperar en la obra de otro
 {const p=start('C'),q=capitalOf(1);startMega(q,'archivo');assert(txt(megCoopWhy(q)));G.dip[1].op=30;assert.equal(megCoopWhy(q),'');q.mega.sT=99;go(1,.05);assert(ev('mega_inv'));const cr=G.f[0].cr;assert(ask('mega_inv',0));assert.equal(cr-G.f[0].cr,600);assert.deepEqual(q.mega.ms,[0]);txt(megCoopWhy(q));txt(megSabWhy(q));for(let i=0;i<60&&q.mega;i++)go();assert.equal(q.megaDone,'archivo');assert(relB(0,'sci')>0);
  start('C2');const z=capitalOf(3);startMega(z,'corona');G.dip[3].op=30;z.mega.sT=99;go(1,.05);assert(ask('mega_inv',1));assert.equal(z.mega.ms.length,0);G.dip[3].state='war';txt(megCoopWhy(z));G.dip[3].met=false;txt(megCoopWhy(z))}
 // conquistar una obra a medias, y quedarse el uso de una terminada
 {const p=start('L'),q=capitalOf(1);startMega(q,'corona');Object.assign(q.mega,{f:2,v:'b',left:2,t:4});quiet(()=>{conquerPlanet(q,0)});assert.equal(q.owner,0);assert.equal(q.mega.f,1);assert.equal(q.mega.ms.length,0);until(q);assert(ev('mega_2_corona'));q.mega=null;q.megaDone='archivo';q.mv='a';megaCalc();assert(relB(0,'sci')>.1);quiet(()=>givePlanet(q,1));megaCalc();assert(!relB(0,'sci'))}
 // partidas antiguas: una obra empezada con el sistema anterior conserva lo hecho
 for(const [left,f] of [[8,0],[5,1],[4,2],[1,3]]){const p=start('O'+left);p.mega={k:'matriz',left};p.brg=undefined;quiet(()=>initMeta());assert.equal(p.mega.f,f);assert(p.mega.left>=1&&p.mega.left<=2);p.mega=null;p.megaDone='recolector';delete p.mv;assert(income(p)-income({...p,megaDone:null})>99)}
 // la IA los construye enteros sola, con todas las reglas, y el tutorial y el modo sin jugador no fallan
 if(LG==='es'){let n=0,u=0;for(let g=0;g<3;g++){start('IA'+g);for(const f of G.f)Object.assign(f,{cr:4000});quiet(()=>{for(let i=0;i<45&&!G.over;i++){endTurn();if(i%9===4)for(const p of G.planets)if(p.owner===0&&p.mega?.wait)megaDo(p,megOpts(p).find(x=>!x.why)?.k);G.events=[];if(i%15===0)G=JSON.parse(JSON.stringify(G))}});n+=G.planets.filter(p=>p.megaDone&&p.owner>0).length;u+=G.planets.filter(p=>p.megaDone&&MEGAS[p.megaDone].uni).length;for(const k of ['puente','corona','archivo'])assert(G.planets.filter(p=>p.megaDone===k).length<2)}assert(n>2,'la IA termina obras: '+n);console.log('la IA termina',n,'obras,',u,'únicas');quiet(()=>{newTutorial();megaStep();assert.deepEqual(megaSits(),[])})}
 rec=true;MEGA_PH.forEach(txt);['Construís juntos una obra enorme','Saboteasteis su gran obra','No hay un sistema adecuado','Llegan ingenieros con otras costumbres y otras herramientas. A la semana ya discuten como viejos amigos.','Los Clanes Tharn: pagan la mitad del resto y disfrutan de un tercio de la ventaja','Los Clanes Tharn descubren que fuiste tú: −25 de opinión.','No es tuyo','Falta un astillero','Este planeta ya tiene uno','Hacen falta 14 niveles de ciencia','Solo una obra única a la vez','Este sistema ya tiene un agujero de gusano','Ya tienes uno','Faltan recursos','Ya tienen socio','Sois aliados','Estáis en guerra','Está casi terminada','Construyes la misma obra','Ya no hay obras','Créditos insuficientes','Las obras de Zeta II son ahora tuyas: Corona Solar.','Obras paradas: 3 t','Lleva a Zeta','Ver Zeta II','Sabotear las obras','600 créditos · un tercio de la ventaja','150 créditos · 60 % de pararlas 5 turnos · 35 % de que te descubran','Empezar los cimientos'].forEach(txt);[...src_ui].forEach(txt);
 if(LG!=='es'){const vals=new Set(TRD[LG].values()),ok=x=>{x=x.trim();return !x||/^[+−\\d%  t.,]+$/.test(x)||TRD[LG].has(x)||vals.has(x)||TRP[LG].some(([rx])=>!/^\\^\\(\\.\\+\\?\\)(: | · )\\(\\.\\+\\?\\)\\$$/.test(rx.source)&&rx.test(x))},sp=x=>x.split(' · ').every(z=>ok(z)||z.split(': ').every(ok)),bad=[...new Set([...TX_].flatMap(t=>t.split(' · ')))].filter(t=>!sp(t));if(FALTAN){if(LG==='en')console.log(bad.join('\\n'))}else assert.deepEqual(bad,[],LG+' '+bad.length)}
 return TX_.size}`.replace('[...src_ui]', JSON.stringify(ui)),
  )(
    { documentElement: {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {}, removeItem() {} },
    lang,
    process.env.FALTAN,
  );
// textos fijos de la interfaz
const f = path.join(__dirname, '..', 'src', 'ui-megaproyectos.js'),
  ui = fs.existsSync(f) ? [...fs.readFileSync(f, 'utf8').matchAll(/tr\('([^'\\`]{3,})'\)/g)].map(m => m[1]) : [];
let n;
for (const l of process.env.FALTAN ? ['es', 'en'] : ['es', 'en', 'pt', 'fr', 'de']) n = load(l)(assert);
console.log('OK megaproyectos: fases, usos, carrera, sabotaje, socios, conquista, partidas antiguas y', n, 'textos en 5 idiomas');

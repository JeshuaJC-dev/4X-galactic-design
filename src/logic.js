const $=s=>document.querySelector(s);
const KEY='imperios-vacio-v2',OPTKEY='imperios-vacio-opciones',MAXL=8;let W=1400,H=1000;
const RACES=[
 {n:'Humanos',u:'dipl',emp:'Unión Terrana',col:'#4fd8ef',temp:50,tol:27,t:['adap','noma'],lvl:1,d:'Adaptables e inquietos: arraigan en climas muy variados y sus naves llegan antes que nadie. Sin defectos: la mejor opción para empezar.'},
 {n:'Kessari',u:'guer',emp:'Hegemonía Kessari',col:'#ff6b5b',temp:78,tol:54,t:['beli','fabr','tosc','este'],d:'Reptiles de mundos desérticos, con una cultura guerrera: temibles en el campo de batalla y hábiles en la forja, pero desprecian el estudio.'},
 {n:'Vey',u:'enj',emp:'Colmena Vey',col:'#a68bff',temp:25,tol:48,t:['prol','aust','derr','frag'],d:'Insectoides de mundos fríos que se multiplican sin descanso. Sus tripulaciones viven con casi nada, pero sus naves son endebles y su colmena gasta todo lo que gana.'},
 {n:'Solanos',u:'grem',emp:'Gremio Solano',col:'#f4c14e',temp:62,tol:41,t:['merc','mine','docl','conf'],d:'Mercaderes e ingenieros mineros de mundos templados y cálidos. Prefieren pagar a luchar y descuidan sus defensas.'},
 {n:'Lumini',u:'cri',emp:'Concordia Lumini',col:'#ff8fd0',temp:18,tol:64,t:['erud','fabr','muro','frag'],d:'Seres cristalinos de mundos helados, obsesionados con el saber y hábiles artesanos. Sus ciudades son fortalezas, pero sus naves se quiebran con facilidad.'},
 {n:'Tharn',u:'saq',emp:'Clanes Tharn',col:'#6fe08a',temp:86,tol:38,t:['noma','mine','aust','conf','revo'],d:'Nómadas de mundos volcánicos, exploradores incansables: viven de lo que encuentran y apenas fortifican sus mundos.'},
 {n:'Jesuitas',u:'mis',emp:'Orden Jesuita',col:'#efe6cf',temp:45,tol:57,t:['erud','unid','long','greg','frag'],d:'Una orden de eruditos y misioneros que funda colegios y observatorios en cada mundo que alcanza. Sus maestros viven siglos, pero sus naves son frágiles.'},
 {n:'Ondari',u:'flo',emp:'Confluencia Ondari',col:'#4a7dff',temp:48,tol:27,t:['greg','deli','docl'],d:'Anfibios de mundos oceánicos: muy exigentes con el clima y poco dados a la guerra, pero sus ciudades rebosan de gente.'},
 {n:'Grakk',u:'lito',emp:'Dominio Grakk',col:'#c8894a',temp:95,tol:52,t:['mine','cora','greg','tosc'],d:'Gigantes de roca que se alimentan de minerales y blindan sus naves con su propia piel. Llenan sus mundos de colonias y desdeñan la ciencia.'},
 {n:'Syllar',u:'tel',emp:'Red Syllar',col:'#b6e340',temp:35,tol:55,t:['vigi','erud','fabr','unid','docl'],d:'Una mente colectiva telepática que percibe lo que ocurre a años luz. Poco dada a la guerra.'},
 {n:'Varuun',u:'flota',emp:'Armada Varuun',col:'#2ec4a6',temp:70,tol:35,t:['nava','noma','derr','conf','este'],d:'Nacidos en flotas generacionales: construyen naves más baratas y veloces que nadie, pero el dinero se les va en ellas y descuidan sus mundos.'},
 {n:'Myrr',u:'mic',emp:'Micelio Myrr',col:'#c93a5a',temp:58,tol:46,t:['muro','unid','greg','lent','efim'],d:'Una red de hongos que convierte cada colonia en una fortaleza viva. Unida como nadie, pero lenta, y ningún individuo dura mucho.'}];
['la','la','la','el','la','los','la','la','el','la','la','el'].forEach((a,i)=>RACES[i].art=a);
// Rasgos de especie: c es su coste en puntos en el imperio propio (negativo: defecto que devuelve puntos) y b sus efectos.
// stab y tol se suman; el resto multiplica (ship y upk son costes: menos de 1 es mejor; lead, experiencia de los líderes civiles).
const TRAITS={erud:{n:'Eruditos',c:2,b:{sci:1.45}},
 beli:{n:'Sanguinarios',c:2,b:{atk:1.25}},
 cora:{n:'Piel de coraza',c:2,b:{hp:1.25}},
 nava:{n:'Ingenieros navales',c:2,b:{ship:.9}},
 greg:{n:'Gregarios',c:1,b:{pop:1.15}},
 merc:{n:'Mercaderes natos',c:2,b:{tax:1.05,trade:1.15}},
 fabr:{n:'Manos hábiles',c:2,b:{fac:1.2}},
 mine:{n:'Mineros natos',c:1,b:{mine:1.4}},
 prol:{n:'Prolíficos',c:2,b:{grow:1.25}},
 noma:{n:'Nómadas',c:1,b:{spd:1.25,scan:1.25}},
 muro:{n:'Constructores de murallas',c:1,b:{def:1.35}},
 unid:{n:'Pueblo unido',c:1,b:{stab:15}},
 vigi:{n:'Vigías',c:1,b:{scan:1.5}},
 long:{n:'Longevos',c:1,b:{lead:2}},
 aust:{n:'Tripulaciones austeras',c:1,b:{upk:.7}},
 adap:{n:'Adaptables',c:1,b:{tol:15}},
 frag:{n:'Frágiles',c:-1,b:{hp:.85}},
 docl:{n:'Reacios a luchar',c:-1,b:{atk:.88}},
 tosc:{n:'Desdeñan el saber',c:-1,b:{sci:.85}},
 derr:{n:'Derrochadores',c:-1,b:{tax:.92}},
 lent:{n:'Lentos',c:-1,b:{spd:.8}},
 este:{n:'Poco fértiles',c:-1,b:{grow:.85}},
 conf:{n:'Confiados',c:-1,b:{def:.75}},
 revo:{n:'Revoltosos',c:-1,b:{stab:-6}},
 deli:{n:'Delicados',c:-1,b:{tol:-12}},
 efim:{n:'Vida breve',c:-1,b:{lead:.5}}};
const ADDB=['stab','tol'],LOWB=['ship','upk'],goodB=(k,v)=>ADDB.includes(k)?v>0:LOWB.includes(k)?v<1:v>1;
const mixTraits=ids=>{const b={};for(const id of ids)for(const [k,v] of Object.entries(TRAITS[id].b))b[k]=ADDB.includes(k)?(b[k]||0)+v:+((b[k]||1)*v).toFixed(3);return b};
for(const r of RACES)r.b=mixTraits(r.t);
const PIR=-2,MON=-3,CRI=-4,MAQ=-5,isNeut=o=>o<-1;
const NEUT={[-2]:{n:'Piratas',emp:'Piratas del Vacío',col:'#ff9340',art:'los'},[-3]:{n:'Bestias',emp:'Bestias del Vacío',col:'#d95bff',art:'las'},[-4]:{n:'Crisis',emp:'Crisis Galáctica',col:'#ff2e63',art:'la'},[-5]:{n:'Relojeros',emp:'Relojeros',col:'#e9edf5',art:'los'}};
const vb=(o,s,p,rev)=>o===CRI?s:o<-1?p:(RC(o).art==='los'&&(rev||o===0||(G.dip&&G.dip[o]&&G.dip[o].met))?p:s),ag=o=>o===CRI?'a':o<-1?(o===MON?'as':'os'):({la:'a',el:'o',los:'os'})[RC(o).art];
const empA=o=>o<-1?NEUT[o].art+' '+NEUT[o].emp:RC(o).art+' '+RC(o).emp,EmpA=o=>{const s=empA(o);return s[0].toUpperCase()+s.slice(1)};
const BL={tax:'ingresos',atk:'ataque',sci:'ciencia',grow:'crecimiento',mine:'minería',spd:'velocidad',scan:'sensores',hp:'casco de naves',def:'defensas planetarias',pop:'población máxima',fac:'fábricas',ship:'coste de naves',stab:'estabilidad',trade:'comercio',lead:'experiencia de líderes',upk:'mantenimiento de naves',tol:'tolerancia al clima'};
// mecánica única de cada especie (RACES[i].u); RU(o) da la del imperio o null (las especies propias no tienen)
const UNIQ={dipl:{c:1,n:'Diplomáticos',d:'+20 de opinión en cada primer contacto y sus acuerdos comerciales rinden el doble.'},
 guer:{c:1,n:'Sangre guerrera',d:'Sus naves ganan experiencia el doble de rápido y cada planeta conquistado deja un botín de créditos.'},
 enj:{c:2,n:'Enjambre',d:'Sus colonias nuevas nacen con hasta 10k colonos extra, pero los planetas casi llenos pierden 10 de estabilidad.'},
 grem:{c:1,n:'Gremio mercante',d:'Compran un 15 % más barato y venden un 15 % más caro en el mercado galáctico, y sus rutas comerciales rinden un 20 % más.'},
 cri:{c:1,n:'Cristalinos',d:'Extraen el doble de cristal de sus planetas y convierten el cristal sobrante en investigación.'},
 saq:{c:1,n:'Saqueadores',d:'Encuentran más anomalías, los pecios les rinden el doble y sus flotas saquean los planetas que asedian.'},
 mis:{c:1,n:'Misiones',d:'Los demás imperios los aprecian más cada turno y los planetas que conquistan ganan +15 de estabilidad durante 25 turnos.'},
 flo:{c:2,n:'Ciudades flotantes',d:'+10 % de población máxima en mundos oceánicos y continentales.'},
 lito:{c:2,n:'Litófagos',d:'Habitan mundos áridos, volcánicos y yermos (45 % de habitabilidad como mínimo) y crecen un 20 % más rápido comiendo mineral.'},
 tel:{c:1,n:'Telepatía',d:'Detectan flotas al doble de su alcance de sensores, conocen a todos los imperios desde el principio y combaten con +10 % de ataque en sus propios sistemas.'},
 flota:{c:2,n:'Flota hogar',d:'Sus naves se reparan un 10 % por turno en cualquier lugar y sus colonizadores cuestan la mitad.'},
 mic:{c:1,n:'Micelio',d:'Sus planetas con 50k habitantes se extienden solos a los planetas libres de su sistema.'}};
const RU=o=>o>=0&&G&&G.f&&G.f[o]?RC(o).u||null:null;
// estilo de las naves de cada especie, en el orden de RACES; la especie propia elige el suyo (custom.sh)
const SHIPK=['a','b','vey','sol','lum','tha','jes','ond','gra','syl','var','myr'];
function shipSty(o){return o<0||!G?'b':o===0&&G.custom?(SHIPK.includes(G.custom.sh)?G.custom.sh:'a'):SHIPK[G.f[o].race]||'a'}
const uniqHTML=r=>r&&r.u&&UNIQ[r.u]?`<span class="uniq"><b>${UNIQ[r.u].n}</b> <span>${UNIQ[r.u].d}</span></span>`:'';
const LITHO=['arido','volcanico','yermo'];
const bTxt=b=>Object.entries(b).map(([k,v])=>ADDB.includes(k)?`${v>0?'+':'−'}${Math.abs(v)}${k==='tol'?'°':''} ${BL[k]}`:`${v>1?'+':'−'}${Math.round(Math.abs(v-1)*100)} % ${BL[k]}`).join(' · ');
// los imperios propios de partidas antiguas no tienen t, solo b
const traits=r=>r.t?`<span class="trs">${r.t.map(id=>{const t=TRAITS[id];return `<span class="trt ${t.c>0?'good':'bad'}"><b>${t.n}</b> <span>${bTxt(t.b)}</span></span>`}).join('')}</span>`:Object.entries(r.b).map(([k,v])=>`<span class="${goodB(k,v)?'good':'bad'}">${bTxt({[k]:v})}</span>`).join(' · ');
const tolOf=r=>r.tol+(r.b.tol||0);
const TECH={
 fis:{n:'Física',d:'+12 % ataque y +9 % velocidad por nivel. Desbloquea cruceros (1), destructores (3) y acorazados (5).'},
 ing:{n:'Ingeniería',d:'+12 % minería, +8 % fábricas y +12 % casco y defensas por nivel. Desbloquea estaciones nv. 2 (2), nv. 3 (4) y acorazados (4).'},
 bio:{n:'Sociedad',d:'+6° de tolerancia térmica, +8 % crecimiento y +8 % comercio y cohesión por nivel. Nivel 3: desbloquea la terraformación.'}};
const TECH_MAX=()=>Object.keys(TECH).length*MAXL;

/* ---------- árbol de ciencia ----------
   75 tecnologías en tres ramas de cinco líneas (fila = i%5) y cinco eras (columna). Los identificadores dependen de la posición en SCI_NAMES: no reordenar.
   SCI_TREE[rama][i] = {q:[todas estas],a:[al menos una],x:pareja que se cierra al elegirla,b:{bonos},u:{ub|cp|mod|ed|ru: lo que desbloquea}}
   f.science {v:3,done[],active,bank,plus,goal,auto}: plus son descubrimientos regalados sin carta y goal, la tecnología hacia la que se investiga sola. */
const SCI_LEVELS=[0,3,6,9,12,15,18,20,22],SCI_GATE=3;
const SCI_RARITY={std:{n:'Estándar',col:'#4fb4d8'},key:{n:'Clave',col:'#f4c14e'},fork:{n:'Cruce',col:'#b388ff'},danger:{n:'Peligrosa',col:'#ff6577'}};
const SCI_NAMES={"fis": ["Óptica orbital", "Láser coherente", "Fusión confinada", "Navegación relativista", "Interferometría espacial", "Red de observatorios", "Lentes de plasma", "Reactores de helio", "Cartografía de saltos", "Matrices de escucha", "Cómputo fotónico", "Haces de partículas", "Confinamiento de antimateria", "Motores de curvatura", "Tomografía estelar", "Laboratorios de vacío", "Lanzas de fotones", "Núcleos de punto cero", "Geometría hiperespacial", "Sensores de neutrinos", "Red de cálculo cuántico", "Artillería de singularidad", "Horizontes cautivos", "Tránsito métrico", "Observación del continuo"], "ing": ["Prospección profunda", "Robótica industrial", "Aleaciones orbitales", "Astilleros modulares", "Bastiones magnéticos", "Taladros térmicos", "Cadenas automatizadas", "Cerámicas de impacto", "Diques de ensamblaje", "Escudos estratificados", "Extracción resonante", "Fabricación molecular", "Estructuras celulares", "Construcción en enjambre", "Fortificaciones adaptativas", "Minería del manto", "Forjas autónomas", "Blindaje regenerativo", "Diques gravitatorios", "Bastiones de fase", "Fractura planetaria", "Forjas de materia", "Cascos metamórficos", "Astilleros de continuo", "Defensa de horizonte"], "bio": ["Cultivos orbitales", "Hábitats sellados", "Protocolos comerciales", "Educación científica", "Administración colonial", "Medicina adaptativa", "Ciudades biosféricas", "Mercados interestelares", "Academias planetarias", "Censos interplanetarios", "Terapias genómicas", "Ecosistemas diseñados", "Contratos de tránsito", "Memoria colectiva", "Institutos de coordinación", "Simbiosis dirigida", "Ecologías sintéticas", "Redes de intercambio", "Inteligencia distribuida", "Gobierno policéntrico", "Evolución acelerada", "Biosferas perpetuas", "Economía de abundancia", "Conciencia expandida", "Administración del continuo"]};
const SCI_TREE={
 fis:[{b:{sci:.03}},{b:{atk:.03}},{b:{fac:.02}},{b:{spd:.03}},{b:{scan:.06}},
  {q:[0],x:7,b:{sci:.05},u:{ub:'observa'}},{q:[1],b:{atk:.04}},{q:[2],x:5,b:{upk:.1,fac:.03},u:{cp:'reactor'}},{q:[3],b:{spd:.04,scan:.04}},{q:[4],b:{scan:.1}},
  {a:[5,7],b:{sci:.05}},{q:[6],x:13,b:{atk:.06},u:{ed:'asalto'}},{a:[7,5],b:{hp:.03,spd:.03}},{q:[8],x:11,b:{spd:.1,ship:.03},u:{cp:'curva'}},{q:[9],b:{scan:.1,sci:.03}},
  {q:[10],b:{sci:.1}},{q:[11],b:{atk:.07},u:{cp:'foton'}},{q:[12],b:{hp:.04},u:{cp:'fase'}},{q:[13],b:{spd:.08,trade:.04},u:{ed:'salto'}},{q:[14],b:{sci:.05},u:{mod:'neu'}},
  {a:[15,17],b:{sci:.14}},{a:[16,18],b:{atk:.06},u:{cp:'singular'}},{q:[17],b:{sci:.06,fac:.04}},{a:[18,16],b:{spd:.08,upk:.08}},{q:[19],b:{scan:.15,sci:.04}}],
 ing:[{b:{mine:.04}},{b:{fac:.02}},{b:{hp:.03}},{b:{ship:.02}},{b:{def:.04}},
  {q:[0],x:6,b:{mine:.08},u:{ub:'refineria'}},{q:[1],x:5,b:{fac:.05},u:{ub:'complejo'}},{q:[2],b:{hp:.04}},{q:[3],b:{ship:.03}},{q:[4],b:{def:.04},u:{ub:'bastion'}},
  {a:[5,6],b:{mine:.07}},{a:[6,5],b:{fac:.04}},{q:[7],x:13,b:{hp:.06},u:{cp:'celdas'}},{q:[8],x:12,b:{ship:.06}},{q:[9],b:{def:.05},u:{mod:'pro'}},
  {q:[10],b:{mine:.15}},{q:[11],b:{fac:.04},u:{ed:'forjas'}},{q:[12],b:{hp:.06},u:{cp:'regen'}},{q:[13],b:{ship:.05},u:{ru:'Cada astillero puede botar una nave más por turno.'}},{q:[14],b:{def:.06}},
  {a:[15,16],b:{mine:.15,fac:.05}},{q:[16],b:{fac:.05},u:{ru:'Cada 30 fábricas producen 1 de cristal por turno.'}},{a:[17,18],b:{hp:.06},u:{ru:'Modernizar naves cuesta la mitad.'}},{a:[18,17],b:{ship:.04},u:{ru:'Las naves de guerra nuevas salen con rango de veterana.'}},{q:[19],b:{def:.08},u:{ru:'+25 % de guarnición en todos tus planetas.'}}],
 bio:[{b:{grow:.04}},{b:{pop:.02}},{b:{trade:.04}},{b:{sci:.02}},{b:{admin:4}},
  {q:[0],b:{grow:.05}},{q:[1],b:{pop:.02}},{q:[2],x:8,b:{trade:.07,tax:.02},u:{ub:'mercado'}},{q:[3],x:7,b:{sci:.04},u:{ub:'academia'}},{q:[4],b:{admin:8}},
  {q:[5],b:{grow:.06},u:{ub:'clinica'}},{q:[6],b:{pop:.02,tol:6}},{q:[7],b:{trade:.06},u:{ed:'transito'}},{q:[8],b:{sci:.04,coh:.1},u:{ed:'memoria'}},{q:[9],b:{admin:10},u:{ed:'coordina'}},
  {q:[10],b:{grow:.15,pop:.03}},{q:[11],b:{pop:.03},u:{ru:'Terraformar cuesta un 30 % menos.'}},{a:[12,13],b:{trade:.05,tax:.01}},{a:[13,12],x:19,b:{sci:.06}},{q:[14],x:18,b:{stab:5,admin:12}},
  {a:[15,16],b:{pop:.06,grow:.12}},{q:[16],b:{pop:.03,tol:6}},{q:[17],b:{tax:.03,trade:.05}},{a:[18,19],b:{coh:.15,sci:.03}},{a:[19,18],b:{admin:20,stab:3}}]};
// tecnologías peligrosas: −2 de estabilidad y, cada turno, SCI_RISK_P de sufrir un accidente
const SCI_RISK_P=.015,SCI_RISK={
 fis_15:{d:'Una burbuja de vacío engulle parte de los laboratorios de un planeta.',w:p=>p.labs,f:p=>{p.labs=Math.floor(p.labs*.8)}},
 fis_20:{d:'La red se bloquea y pierdes la investigación en reserva.',f:(p,f)=>{for(const k in f.science.bank)f.science.bank[k]=0}},
 ing_15:{d:'Un seísmo sepulta parte de las minas de un planeta.',w:p=>p.mines,f:p=>{p.mines=Math.floor(p.mines*.8)}},
 ing_20:{d:'La corteza se abre: un planeta pierde habitantes y calma.',w:p=>p.mines,f:p=>{p.pop=Math.max(5,p.pop*.88);(p.tm=p.tm||[]).push({s:-15,t:G.turn+6})}},
 bio_15:{d:'Los simbiontes se rebelan: una plaga diezma un planeta.',w:p=>p.pop,f:p=>{p.pop=Math.max(5,p.pop*.88)}},
 bio_20:{d:'Mutaciones y protestas: −10 de estabilidad en todo el imperio durante 6 turnos.',f:(p,f)=>{(f.tm=f.tm||[]).push({s:-10,t:G.turn+6})}}};
const SCI_CARDS=Object.fromEntries(Object.entries(SCI_NAMES).flatMap(([branch,names])=>names.map((n,i)=>{
 const t=SCI_TREE[branch][i],era=Math.floor(i/5)+1,id=branch+'_'+i,ids=l=>(l||[]).map(j=>branch+'_'+j);
 return[id,{id,n,branch,era,track:i%5,row:branch==='fis'?[0,2,1,3,4][i%5]:i%5,rarity:SCI_RISK[id]?'danger':t.x!=null?'fork':t.u?'key':'std',req:ids(t.q),any:ids(t.a),x:t.x!=null?branch+'_'+t.x:null,b:t.b,u:t.u||null,cost:[70,150,280,470,720][era-1]}]})));
const SCI_LIST=Object.fromEntries(Object.keys(SCI_NAMES).map(k=>[k,Object.values(SCI_CARDS).filter(c=>c.branch===k)]));
const SCI_CACHE=new WeakMap();
// resumen de lo descubierto por un imperio: conjunto, suma de bonos, peligrosas y número por rama
function sciOf(o){if(o<0||!G||!G.f||!G.f[o])return null;const f=G.f[o],done=f.science&&f.science.done;if(!done)return null;let c=SCI_CACHE.get(f);
 if(!c||c.done!==done||c.n!==done.length){c={done,n:done.length,set:new Set(done),b:{},dg:0,ct:{fis:0,ing:0,bio:0}};for(const id of done){const t=SCI_CARDS[id];if(!t)continue;c.ct[t.branch]++;if(t.rarity==='danger')c.dg++;for(const k in t.b)c.b[k]=(c.b[k]||0)+t.b[k]}SCI_CACHE.set(f,c)}return c}
const hasSci=(o,id)=>{const c=sciOf(o);return !!c&&c.set.has(id)};
const scienceBonus=(o,key)=>sciOf(o)?.b[key]||0;
const scienceCount=(o,k)=>(sciOf(o)?.ct[k]||0)+(G.f[o].science?.plus?.[k]||0);
// una tecnología está cerrada si se eligió la otra del cruce o si ya no queda camino hasta ella
function scienceClosed(o,id){const c=SCI_CARDS[id];if(!c||hasSci(o,id))return false;if(c.x&&hasSci(o,c.x))return true;return c.req.some(q=>scienceClosed(o,q))||(c.any.length>0&&c.any.every(q=>scienceClosed(o,q)))}
function scienceEligible(o,c){return !hasSci(o,c.id)&&!(c.x&&hasSci(o,c.x))&&c.req.every(q=>hasSci(o,q))&&(!c.any.length||c.any.some(q=>hasSci(o,q)))&&scienceCount(o,c.branch)>=(c.era-1)*SCI_GATE}
const scienceOpen=(o,k)=>SCI_LIST[k].filter(c=>scienceEligible(o,c));
function scienceIdle(o){const s=G.f[o].science;return !!s&&Object.keys(TECH).some(k=>!s.active[k]&&scienceOpen(o,k).length>0)}
function syncScience(f){f.res=Object.keys(TECH).find(k=>f.science.active[k])||null}
// completa los descubrimientos que exige el nivel de una rama; los cruces y las peligrosas nunca se deciden solos
function fillScience(f,k){const s=f.science,o=f.id,need=SCI_LEVELS[f.tech[k]];
 while(scienceCount(o,k)<need){const c=scienceOpen(o,k).filter(c=>!c.x&&c.rarity!=='danger'&&s.active[k]!==c.id).sort((a,b)=>a.cost-b.cost)[0];if(c)s.done.push(c.id);else s.plus[k]=(s.plus[k]||0)+need-scienceCount(o,k)}}
function initScience(f){
 const legacy=!f.science||!(f.science.v>=2),oldRes=f.res;
 if(legacy)f.science={v:3,done:[],active:{},bank:{fis:0,ing:0,bio:0},plus:{},goal:null,auto:false};
 const s=f.science;s.v=3;delete s.offers;delete s.draw;s.done=[...new Set((Array.isArray(s.done)?s.done:[]).filter(id=>SCI_CARDS[id]))];
 for(const field of ['active','bank','plus'])if(!s[field]||typeof s[field]!=='object'||Array.isArray(s[field]))s[field]={};
 s.auto=s.auto===true;if(!SCI_CARDS[s.goal]||scienceClosed(f.id,s.goal)||s.done.includes(s.goal))s.goal=null;
 for(const k of Object.keys(TECH)){
  f.tech[k]=Math.max(0,Math.min(MAXL,Math.trunc(f.tech[k]||0)));
  if(!Number.isFinite(s.bank[k])||s.bank[k]<0)s.bank[k]=0;
  if(!Number.isSafeInteger(s.plus[k])||s.plus[k]<0)s.plus[k]=0;
  fillScience(f,k);
  f.tech[k]=Math.max(f.tech[k],SCI_LEVELS.filter(n=>n<=scienceCount(f.id,k)).length-1);
  const c=SCI_CARDS[s.active[k]];if(!c||c.branch!==k||!scienceEligible(f.id,c))s.active[k]=null;
 }
 if(legacy)for(const k of [oldRes,...(Array.isArray(f.rq)?f.rq:[])])if(TECH[k]&&!s.active[k])s.active[k]=scienceOpen(f.id,k).find(c=>!c.x&&c.rarity!=='danger')?.id||null;
 f.rq=[];
 syncScience(f);
}
function grantScienceLevel(o,k){const f=G.f[o];if(!TECH[k]||f.tech[k]>=MAXL)return false;f.tech[k]++;initScience(f);return true}
function chooseScience(o,id){const c=SCI_CARDS[id],f=G.f[o];if(!c||!f?.alive)return false;
 const s=f.science;if(s.active[c.branch]||!scienceEligible(o,c))return false;
 s.active[c.branch]=id;syncScience(f);return true;
}
// lo que falta por descubrir para llegar a una tecnología, ella incluida; en los cruces prefiere el camino más barato
function sciencePath(o,id,seen=new Set()){const c=SCI_CARDS[id];if(!c||hasSci(o,id)||seen.has(id))return seen;if(scienceClosed(o,id))return seen;seen.add(id);
 for(const q of c.req)sciencePath(o,q,seen);
 if(c.any.length&&!c.any.some(q=>hasSci(o,q)||seen.has(q))){const best=c.any.filter(q=>!scienceClosed(o,q)).map(q=>({q,n:sciencePath(o,q,new Set()).size})).sort((a,b)=>a.n-b.n)[0];if(best)sciencePath(o,best.q,seen)}
 return seen}
function setScienceGoal(o,id){const s=G.f[o].science;if(id!==null&&(!SCI_CARDS[id]||hasSci(o,id)||scienceClosed(o,id)))return false;s.goal=id;stepGoal(o);return true}
// la ciencia avanza sola hacia la meta: elige la siguiente del camino y, si falta abrir una era, la más barata que no decida nada importante
// siguiente paso hacia la meta en una rama
function goalNext(o,k,path){const mine=path.filter(c=>c.branch===k);if(!mine.length)return null;
 return mine.filter(c=>scienceEligible(o,c)).sort((a,b)=>a.cost-b.cost)[0]||scienceOpen(o,k).filter(c=>!c.x&&c.rarity!=='danger').sort((a,b)=>a.cost-b.cost)[0]||null}
// recorrido completo hasta una tecnología, con las que hacen falta para abrir cada era
function scienceRoute(o,id){const s=G.f[o].science,was=s.done,k=SCI_CARDS[id].branch,out=[];s.done=was.slice();try{while(!hasSci(o,id)&&out.length<25){const c=goalNext(o,k,[...sciencePath(o,id)].map(x=>SCI_CARDS[x]));if(!c)break;out.push(c);s.done.push(c.id)}}finally{s.done=was}return out}
function stepGoal(o){const f=G.f[o],s=f.science;if(!s.goal)return;if(hasSci(o,s.goal)||scienceClosed(o,s.goal)){s.goal=null;return}
 const path=[...sciencePath(o,s.goal)].map(id=>SCI_CARDS[id]);for(const k of Object.keys(TECH)){if(s.active[k])continue;const c=goalNext(o,k,path);if(c)chooseScience(o,c.id)}}
// imperios que decide la IA: todos menos el jugador, salvo que una simulación le ponga f.bot
const isBot=o=>o>0||!!(o===0&&G.f[0].bot);
// qué valora cada imperio: su forma de ser y los rasgos de su especie
const SCI_W={agresivo:{atk:3,hp:2.2,ship:1.6,spd:1,def:.6},cientifico:{sci:3,scan:.6,admin:1.4},mercader:{trade:3,tax:2.6,fac:1.6,upk:1},diplomatico:{stab:2,coh:2,trade:1.6,pop:1.4,def:1.2},expansionista:{grow:2.6,pop:2.2,mine:1.6,spd:1.2,admin:1.6}};
const SCI_K={sci:1.6,tax:1.8,mine:1.1,fac:1.1,pop:1.5,grow:.8,atk:1.4,hp:1.4,ship:1.6,trade:.7,def:.7,spd:.5,scan:.15,upk:.8,coh:.4};
function scienceValue(o,c){const r=RC(o),w=SCI_W[r.pers]||{};let v=6;
 for(const k in c.b){const n=k==='admin'?c.b[k]*.25:k==='stab'?c.b[k]*.8:k==='tol'?c.b[k]*.4:c.b[k]*100*(SCI_K[k]??1);v+=n*(w[k]||1)*((r.b[k]||1)>1&&!ADDB.includes(k)?1.25:1)}
 if(c.u)v+=c.u.ub?5:3;if(c.rarity==='danger')v-=4;return v/c.cost}
// el jugador con investigación automática decide él los cruces y las peligrosas; la IA lo elige todo
function autoScience(o,all=isBot(o)){const s=G.f[o].science;for(const k of Object.keys(TECH))if(!s.active[k]){
 const c=scienceOpen(o,k).filter(c=>all||(!c.x&&c.rarity!=='danger')).map(c=>({c,v:scienceValue(o,c)*(all&&c.x?.75+.5*seeded((G.opt.seed||'SCI')+'|cruce|'+o+'|'+c.id)():1)})).sort((a,b)=>b.v-a.v)[0];if(c)chooseScience(o,c.c.id)}}
// La dispersión encarece las cartas y permite competir a imperios compactos.
function empireSprawl(o){
 const ps=G.planets.filter(p=>p.owner===o),systems=new Set(ps.map(p=>p.sys));
 const size=ps.length*8+systems.size*4+ps.reduce((a,p)=>a+p.pop,0)*.06;
 const capacity=45+governmentBonus(o,'admin')+scienceBonus(o,'admin')+edictB(o,'admin')+(hasDoc(o,'exp1')?15:0);
 return{size,capacity,mult:1+Math.max(0,size-capacity)*.012};
}
function scienceCost(o,id){const c=SCI_CARDS[id];return c?Math.round(c.cost*empireSprawl(o).mult*(hasDoc(o,'dis1')?.92:1)):0}
function scienceProduction(o){
 const out={fis:0,ing:0,bio:0};
 for(const p of G.planets)if(p.owner===o){
  const w={fis:1+(p.ptype==='helado'?.5:0)+(hasUb(p,'centro')?.4:0),ing:1+(p.spec==='industrial'||p.spec==='minero'?.6:0)+Math.min(.5,p.fac*.01),bio:1+(p.ptype==='oceanico'||p.ptype==='continental'?.4:0)+(p.bioSt==='apr'?.5:0)};
  const total=w.fis+w.ing+w.bio,r=research(p);for(const k of Object.keys(TECH))out[k]+=r*w[k]/total;
 }
 for(const a of G.ships)if(a.owner===o&&a.mods&&a.mods.includes('neu'))for(const k in out)out[k]+=NEU_SCI*(a.slv||1)/3;
 for(const k of Object.keys(TECH))out[k]*=scientistMult(o,k);
 return out;
}
const sciGives=c=>!c.u?'':c.u.ub?`Edificio: ${UBLD[c.u.ub].n}`:c.u.cp?`Pieza de nave: ${COMP[c.u.cp].n}`:c.u.mod?`Módulo de estación: ${STAMOD[c.u.mod].n}`:c.u.ed?`Edicto: ${EDICTS[c.u.ed].n}`:'';
function completeScience(o,id){const f=G.f[o],s=f.science,c=SCI_CARDS[id];if(!c||s.done.includes(id))return;
 const before=o===0?BUILDABLE.filter(k=>unl(o,k)):[];
 s.done.push(id);f.tech[c.branch]=Math.max(f.tech[c.branch],SCI_LEVELS.filter(n=>n<=scienceCount(o,c.branch)).length-1);
 s.active[c.branch]=null;stepGoal(o);syncScience(f);if(isBot(o))botTpls(o);
 if(o===0){log('Tecnología completada: '+c.n+'.','g');pushNotif('sci',c.branch,c.n,'Investigación completada',{v:'sci'});
  if(c.u&&!c.u.ru){log(sciGives(c)+'.','g');pushNotif('sci','star',sciGives(c),c.n,{v:c.u.cp?'dsg':c.u.ed?'doc':'sci'})}
  if(c.x)moment(`Eliges ${c.n} y se cierra el camino de ${SCI_CARDS[c.x].n}.`);
  for(const k of BUILDABLE)if(unl(o,k)&&!before.includes(k)){log('Nuevo diseño de nave disponible: '+T[k].n+'.','g');pushNotif('sci','ship','Casco: '+T[k].n,'Desbloqueado en astilleros',{v:'dsg'})}
  if(SCI_LIST[c.branch].every(x=>hasSci(o,x.id)||scienceClosed(o,x.id)))moment('Completas la rama de '+TECH[c.branch].n+'.','g');
 }
}
// accidentes de las tecnologías peligrosas
function scienceRisk(f){const c=sciOf(f.id);if(!c||!c.dg||(typeof isTuto==='function'&&isTuto()))return;
 for(const id in SCI_RISK)if(c.set.has(id)&&Math.random()<SCI_RISK_P){const r=SCI_RISK[id],ps=G.planets.filter(p=>p.owner===f.id&&!isGas(p)),p=r.w?ps.sort((a,b)=>r.w(b)-r.w(a))[Math.random()*Math.min(3,ps.length)|0]:null;if(r.w&&!p)continue;
  r.f(p,f);if(f.id===0){log(`Accidente de ${SCI_CARDS[id].n}${p?' en '+p.name:''}: ${r.d}`,'r',p?p.id:undefined);pushNotif('war',SCI_CARDS[id].branch,'Accidente: '+SCI_CARDS[id].n,p?p.name:'Todo el imperio',p?{p:p.id}:{v:'sci'})}return}}
function stepScience(f){
 if(!f.science)initScience(f);const s=f.science,pick=()=>{stepGoal(f.id);if(isBot(f.id)||s.auto)autoScience(f.id)};pick();
 const rates=scienceProduction(f.id),extra=Math.max(0,f.rp||0)/3;f.rp=0;
 for(const k of Object.keys(TECH)){
  s.bank[k]+=rates[k]*(f.id?DF().sci:1)+extra;
  const id=s.active[k];if(id&&s.bank[k]>=scienceCost(f.id,id)){s.bank[k]-=scienceCost(f.id,id);completeScience(f.id,id)}
 }
 if(hasSci(f.id,'ing_21'))f.cry=(f.cry||0)+G.planets.reduce((a,p)=>a+(p.owner===f.id?p.fac:0),0)/30;
 scienceRisk(f);pick();
}


/* ---------- identidad política y consejo civil ---------- */
const ETHICS={"mil": {"n": "Belicista", "opp": "pac", "effect": "atk"}, "pac": {"n": "Pacifista", "opp": "mil", "effect": "stab"}, "xen": {"n": "Xenófilo", "opp": "ais", "effect": "trade"}, "ais": {"n": "Xenófobo", "opp": "xen", "effect": "def"}, "mat": {"n": "Laico", "opp": "esp", "effect": "sci"}, "esp": {"n": "Religioso", "opp": "mat", "effect": "coh"}, "igu": {"n": "Igualitario", "opp": "aut", "effect": "grow"}, "aut": {"n": "Autoritario", "opp": "igu", "effect": "mine"}};
const AUTHORITIES={"dem": {"n": "Asamblea", "effect": "coh", "no": "aut", "elec": true}, "oli": {"n": "Tecnocracia", "effect": "sci"}, "imp": {"n": "Dinastía", "effect": "def", "no": "igu"}, "corp": {"n": "Consorcio", "effect": "trade"}, "ges": {"n": "Mente unida", "effect": "grow"},
 "rep": {"n": "República", "effect": "tax", "elec": true}, "dic": {"n": "Dictadura", "effect": "fac", "fx": {"mine": .12, "fac": .12, "grow": -.03}}, "sup": {"n": "Supremacía", "effect": "atk", "no": "xen"}, "jun": {"n": "Junta militar", "effect": "def", "coup": true, "fx": {"atk": .08, "tax": -.05}}};
const CIVICS={"academias": {"n": "Academias abiertas", "effect": "sci", "eth": "mat", "auth": null}, "arsenales": {"n": "Arsenales ciudadanos", "effect": "atk", "eth": "mil", "auth": null}, "mediacion": {"n": "Cuerpos de mediación", "effect": "stab", "eth": "pac", "auth": null}, "intercambio": {"n": "Casas de intercambio", "effect": "trade", "eth": "xen", "auth": null}, "custodios": {"n": "Custodios de frontera", "effect": "def", "eth": "ais", "auth": null}, "santuarios": {"n": "Santuarios de memoria", "effect": "coh", "eth": "esp", "auth": null}, "cooperativas": {"n": "Cooperativas orbitales", "effect": "fac", "eth": "igu", "auth": null}, "cuotas": {"n": "Cuotas extractivas", "effect": "mine", "eth": "aut", "auth": null}, "cartografia": {"n": "Servicio cartográfico", "effect": "scan", "eth": null, "auth": null}, "navegantes": {"n": "Escuelas de navegantes", "effect": "spd", "eth": null, "auth": null}, "colonos": {"n": "Pactos de colonos", "effect": "grow", "eth": null, "auth": null}, "astilleros": {"n": "Contratos de astillero", "effect": "ship", "eth": null, "auth": null}, "archivo": {"n": "Archivo administrativo", "effect": "admin", "eth": null, "auth": null}, "dividendos": {"n": "Dividendos sociales", "effect": "tax", "eth": null, "auth": "corp"}, "simbiosis": {"n": "Simbiosis coral", "effect": "grow", "eth": null, "auth": "ges"}, "redundancia": {"n": "Redundancia neural", "effect": "sci", "eth": null, "auth": "ges"}};
const GOV_PROFILES=[{mil:0,xen:1,igu:2},{mil:2,aut:1},{gestalt:'hive'},{xen:1,aut:1,mat:1},{mat:2,pac:1},{mil:1,xen:1,igu:1},{esp:2,pac:1},{xen:2,igu:1},{mil:1,aut:2},{gestalt:'hive'},{mil:2,mat:1},{gestalt:'hive'}];
function civicSlots(o){return techSum(o)>=15?3:2}
function civicCompatible(id,g){const c=CIVICS[id];return !!c&&(!c.eth||(g.ethics[c.eth]||0)>0)&&(!c.auth||g.authority===c.auth)}
function validIdentity(g,slots=2){
 if(!g||!AUTHORITIES[g.authority]||!g.ethics||!Array.isArray(g.civics)||new Set(g.civics).size!==g.civics.length||g.civics.length!==slots)return false;
 if(g.gestalt){if(!['hive','machine'].includes(g.gestalt)||g.authority!=='ges'||Object.values(g.ethics).some(v=>v!==0))return false}
 else {if(g.authority==='ges'||Object.keys(g.ethics).some(k=>!ETHICS[k])||Object.values(g.ethics).some(v=>!Number.isInteger(v)||v<0||v>2)||Object.values(g.ethics).reduce((a,b)=>a+b,0)!==3)return false;
  if(Object.keys(ETHICS).some(k=>g.ethics[k]>0&&g.ethics[ETHICS[k].opp]>0))return false;
  const no=AUTHORITIES[g.authority].no;if(no&&g.ethics[no])return false}
 return g.civics.every(id=>civicCompatible(id,g));
}
function defaultIdentity(race){const profile=GOV_PROFILES[race%GOV_PROFILES.length],gestalt=profile.gestalt||null,ethics=gestalt?{}:Object.fromEntries(Object.entries(profile).filter(([,v])=>v>0));
 const g={v:1,ethics,gestalt,authority:gestalt?'ges':race===3?'corp':ethics.igu===2?'dem':ethics.igu?'rep':ethics.aut===2?'dic':ethics.mil===2?(ethics.aut?'imp':'sup'):'oli',civics:[],leaders:[],branches:[],reform:-100,serial:0};
 g.civics=Object.keys(CIVICS).filter(id=>civicCompatible(id,g)).slice(0,2);return g;
}
function initGovernment(f){if(!f.gov||!validIdentity(f.gov,f.gov.civics?.length)||f.gov.civics.length<2||f.gov.civics.length>3){const custom=f.id===0&&G.opt.identity;f.gov=custom&&validIdentity(custom)?Object.assign(defaultIdentity(f.race),JSON.parse(JSON.stringify(custom))):defaultIdentity(f.race)}
 const g=f.gov;if(!Array.isArray(g.leaders))g.leaders=[];if(!Array.isArray(g.branches))g.branches=[];if(!Number.isFinite(g.serial))g.serial=0;if(!Number.isFinite(g.reform))g.reform=-100;
 g.leaders=g.leaders.filter(l=>l&&['sci','gov'].includes(l.role)&&Number.isInteger(l.id)&&Number.isFinite(l.xp)&&['analitico','organizador','mediador'].includes(l.trait)).slice(0,12);
 g.branches=[...new Set(g.branches.filter(o=>Number.isInteger(o)&&o>=0&&o<G.f.length&&o!==f.id))];
}
function governmentBonus(o,key){const g=G?.f[o]?.gov;if(!g)return 0;let sum=0;
 for(const [k,v] of Object.entries(g.ethics))if(ETHICS[k]?.effect===key)sum+=v*(key==='stab'?3:.04);
 if(AUTHORITIES[g.authority].effect===key)sum+=.03;
 if(g.gestalt==='machine'&&key==='hp')sum+=.06;if(g.gestalt==='machine'&&key==='grow')sum-=.03;if(g.gestalt==='hive'&&key==='grow')sum+=.03;
 for(const id of g.civics)if(CIVICS[id].effect===key)sum+=key==='stab'?5:key==='admin'?15:.06;
 const A=AUTHORITIES[g.authority];if(A.fx&&A.fx[key])sum+=A.fx[key];
 if(A.elec&&g.ruler&&ETHICS[g.ruler.k]?.effect===key)sum+=key==='stab'?5:RULER_B;
 if(g.authority==='sup'&&key==='coh'&&typeof hostile==='function'&&G.f.some(x=>x.alive&&x.id!==o&&hostile(o,x.id)))sum+=.05;
 return sum;
}
function leaderLevel(l){return Math.min(5,1+Math.floor(Math.sqrt(Math.max(0,l.xp)/20)))}
function civilLeader(o,role,target){return G.f[o]?.gov?.leaders.find(l=>l.role===role&&String(l.target)===String(target))}
function governorBonus(p,key){const l=civilLeader(p.owner,'gov',p.id);if(!l)return 0;return key==='stab'?(l.trait==='mediador'?leaderLevel(l)*2:leaderLevel(l)):l.trait==='organizador'&&key==='fac'?leaderLevel(l)*.02:0}
function scientistMult(o,k){const l=civilLeader(o,'sci',k);return l?1+leaderLevel(l)*.02+(l.trait==='analitico'?.03:0):1}
function recruitCivil(o,role,target){const f=G.f[o];if(!f?.alive||f.cr<80||!['sci','gov'].includes(role)||f.gov.leaders.length>=12||civilLeader(o,role,target))return false;
 if(role==='sci'?!TECH[target]:!P(+target)||P(+target).owner!==o)return false;
 const id=++f.gov.serial,R=seeded(G.opt.seed+'|leader|'+o+'|'+id),names=['Aren','Neris','Tovan','Selka','Orin','Velis','Daren','Iria'],traits=['analitico','organizador','mediador'];
 f.cr-=80;f.gov.leaders.push({id,n:names[Math.floor(R()*names.length)]+' '+(id+10),role,target:role==='gov'?+target:target,xp:0,trait:traits[Math.floor(R()*traits.length)]});return true;
}
function dismissCivil(o,id){const g=G.f[o].gov,l=g.leaders.find(l=>l.id===+id);if(!l)return false;g.leaders=g.leaders.filter(x=>x.id!==l.id);return true}
function assignCivil(o,id,target){const f=G.f[o],l=f.gov.leaders.find(l=>l.id===+id);if(!l||!f.alive)return false;
 if(target===''){l.target=null;return true}
 if(l.role==='sci'?!TECH[target]:!P(+target)||P(+target).owner!==o)return false;
 const other=civilLeader(o,l.role,target);if(other&&other!==l)return false;
 l.target=l.role==='gov'?+target:target;return true;
}
function reformCivics(o,ids){const f=G.f[o],g=f.gov;if(!f.alive||f.coh<100||G.turn-g.reform<20||!validIdentity({...g,civics:ids},civicSlots(o)))return false;
 if(ids.length===g.civics.length&&ids.every(id=>g.civics.includes(id)))return false;
 f.coh-=100;g.civics=[...ids];g.reform=G.turn;clearCaches();return true;
}
function factionReport(o){const f=G.f[o],g=f.gov;if(!g||g.gestalt||g.authority==='dic')return [];
 const ps=G.planets.filter(p=>p.owner===o),pop=ps.reduce((a,p)=>a+p.pop,0),wars=G.f.some(x=>x.alive&&x.id!==o&&hostile(o,x.id)),trade=tradePartners(o)>0;
 const conditions={mil:wars,pac:!wars,xen:trade,ais:o===0?!G.dip?.some(d=>d&&(d.open||d.ally)):!G.f.some(x=>x.id!==o&&getAid(o,x.id)?.state==='ali'),mat:ps.some(p=>p.labs>=8),esp:(f.doc||[]).length>=3,igu:ps.every(p=>p.tax<=10),aut:ps.reduce((a,p)=>a+p.ore,0)>=200};
 const demands={mil:'En guerra',pac:'En paz',xen:'Comercio exterior',ais:'Fronteras cerradas',mat:'Laboratorios activos',esp:'Doctrinas adoptadas',igu:'Impuestos moderados',aut:'Reservas de mineral'};
 const weights=Object.keys(ETHICS).map(k=>{let w=0;for(const p of ps)w+=p.pop*(1+(g.ethics[k]||0)*2+(k==='mat'?Math.min(1,p.labs/30):k==='aut'?Math.min(1,p.mines/40):k==='igu'?Math.max(0,10-p.tax)*.1:0));return{k,w:pop?w:0}}),total=weights.reduce((a,x)=>a+x.w,0);
 return weights.map(({k,w})=>({k,support:total?w/total:0,approval:conditions[k]?80:25,met:conditions[k],demand:demands[k]}));
}
function factionCohesion(o){return factionReport(o).reduce((sum,f)=>sum+f.support*(f.approval-50)*.08,0)}
function factionStability(o){return factionReport(o).reduce((sum,f)=>sum+f.support*(f.approval-50)*.12,0)}
function hasTradeBetween(a,b){if(a===b)return false;if(a===0||b===0)return !!G.dip?.[a||b]?.trade;const d=getAid(a,b);return !!d&&(d.state==='ali'||d.trade===true)}
function canOpenBranch(o,target){return G.f[o]?.gov?.authority==='corp'&&G.f[o].alive&&G.f[target]?.alive&&o!==target&&!hostile(o,target)&&hasTradeBetween(o,target)&&!G.f[o].gov.branches.includes(target)&&G.f[o].cr>=180}
function openBranch(o,target){if(!canOpenBranch(o,target))return false;G.f[o].cr-=180;G.f[o].gov.branches.push(target);return true}
function branchIncome(o){let value=0;for(const f of G.f)for(const target of f.gov?.branches||[])if(f.alive&&G.f[target]?.alive&&!hostile(f.id,target)&&hasTradeBetween(f.id,target)){
 const base=G.planets.filter(p=>p.owner===target).reduce((a,p)=>a+income(p),0);if(f.id===o)value+=base*.05;if(target===o)value+=base*.02}return value}
function civilUpkeep(o){return (G.f[o].gov?.leaders.length||0)*2}
// mecánicas únicas que actúan cada turno (Lumini, Myrr y Syllar)
function stepRaces(){for(const f of G.f){if(!f.alive)continue;stepMigration(f);stepRights(f);const u=RU(f.id);
 if(u==='cri'&&(f.cry||0)>40){const c=Math.min(4,f.cry-40);f.cry-=c;f.rp=(f.rp||0)+c*4}
 if(u==='tel'&&f.id===0&&G.dip)for(let i=1;i<G.f.length;i++){const d=G.dip[i];if(d&&!d.met&&G.f[i].alive){d.met=true;d.since=G.turn;if(RU(i)==='dipl')d.op=Math.min(100,d.op+20);log(`Vuestras mentes rozan las de ${empA(i)}: primer contacto telepático.`,'g')}}
 if(u==='mic'&&G.turn%4===f.id%4)for(const p of G.planets.filter(q=>q.owner===f.id&&q.pop>=50)){
  if(sysOwner(p)!==f.id)continue;const q=SY(p.sys).pl.map(P).find(x=>x&&x.owner<0&&!isGas(x)&&hab(x,f.id)>=.3&&!(staAt(x)&&staAt(x).owner!==f.id)&&!G.ships.some(s=>s.at===x.id&&s.owner!==f.id&&T[s.type].atk>0));
  if(!q||Math.random()>.6)continue;q.owner=f.id;OWNV++;q.pop=8;q.mix=null;q.tax=10;q.built=false;q.spec=null;q.gov=false;q.terra=false;p.pop-=8;expelFrom(q,f.id);
  if(f.id===0)log(`El micelio se extiende de ${p.name} a ${q.name}: nueva colonia.`,'g',q.id);break}}}
function stepGovernment(){const before=G.f[0].cr;for(const f of G.f){if(!f.alive)continue;const g=f.gov;for(const l of g.leaders){if(l.role==='gov'&&P(l.target)?.owner!==f.id)l.target=null;if(l.target!==null)l.xp+=(l.trait==='organizador'?1.2:1)*(RC(f.id).b.lead||1)}
 f.cr=Math.max(0,f.cr+branchIncome(f.id)-civilUpkeep(f.id));
 stepRegime(f);
 }return G.f[0].cr-before}
/* ---------- regímenes: elecciones, dictadura, supremacía y golpes de Estado ---------- */
const ELEC_EVERY=20,RULER_B=.08,OPP_MAX=100,COUP_T=8,JUN_MIN=30;
const RULER_NAMES=['Aren','Neris','Tovan','Selka','Orin','Velis','Daren','Iria','Kael','Mirra','Sabek','Luthe'],RULER_LAST=['Vessk','Ilan','Moradi','Tesh','Calder','Renn','Aldra','Okoro','Sarn','Delvi'];
const govOf=o=>G.f[o]?.gov,hasElections=o=>!!AUTHORITIES[govOf(o)?.authority]?.elec&&!govOf(o).gestalt;
/* candidatos: las tres facciones con más apoyo; el gobernante saliente arrastra su gestión */
function electionCands(o){const g=govOf(o),R=seeded(G.opt.seed+'|elec|'+o+'|'+G.turn);
 const c=factionReport(o).filter(x=>x.support>0).sort((a,b)=>b.support-a.support).slice(0,3).map(x=>{let v=x.support*100*(x.met?1.15:.85);
  if(g.ruler&&g.ruler.k===x.k)v*=g.ruler.ok>=g.ruler.d/2?1.25:.75;
  return {k:x.k,n:g.ruler&&g.ruler.k===x.k?g.ruler.n:RULER_NAMES[Math.floor(R()*RULER_NAMES.length)]+' '+RULER_LAST[Math.floor(R()*RULER_LAST.length)],v}});
 const tot=c.reduce((a,x)=>a+x.v,0)||1;c.forEach(x=>x.v=Math.max(1,Math.round(x.v/tot*100)));return c}
function electRuler(o,c,boost){const g=govOf(o);if(!c||!c.length||!hasElections(o))return null;
 const pool=c.map((x,i)=>({...x,v:x.v+(i===boost?20:0)})),tot=pool.reduce((a,x)=>a+x.v,0);let r=Math.random()*tot,w=pool[pool.length-1];
 for(const x of pool){r-=x.v;if(r<=0){w=x;break}}
 const re=!!(g.ruler&&g.ruler.n===w.n);g.ruler={n:w.n,k:w.k,t:G.turn,ok:0,d:0};clearCaches();
 return {n:w.n,k:w.k,p:Math.round(w.v/tot*100),re}}
/* cambia la autoridad conservando una identidad válida (los pilares incompatibles se sustituyen) */
function setAuthority(o,k){const f=G.f[o],g=f.gov,n=g.civics.length;if(!AUTHORITIES[k]||g.gestalt||AUTHORITIES[k].no&&g.ethics[AUTHORITIES[k].no])return false;
 g.authority=k;g.civics=g.civics.filter(id=>civicCompatible(id,g));
 for(const id of Object.keys(CIVICS)){if(g.civics.length>=n)break;if(!g.civics.includes(id)&&civicCompatible(id,g))g.civics.push(id)}
 g.ruler=null;g.next=AUTHORITIES[k].elec?G.turn+1:null;g.since=G.turn;g.unrest=0;
 if(k==='dic')g.opp=Math.max(g.opp||0,30);else{g.opp=0;g.pol=false}
 if(k!=='sup')for(const p of G.planets)if(p.owner===o)p.subj=null;
 clearCaches();return true}
const canDemo=o=>{const f=G.f[o],g=f.gov;return g.authority==='dic'&&(g.opp||0)<=30&&f.coh>=150};
const canJunElec=o=>{const f=G.f[o],g=f.gov;return g.authority==='jun'&&G.turn-(g.since||0)>=JUN_MIN&&f.coh>=100};
function regimeAction(o,a,arg){const f=G.f[o],g=f?.gov;if(!g||!f.alive)return false;
 if(a==='pol'&&g.authority==='dic'){g.pol=!g.pol;return true}
 if(a==='prop'&&g.authority==='dic'&&f.coh>=60&&(g.opp||0)>0){f.coh-=60;g.opp=Math.max(0,g.opp-15);return true}
 if(a==='purge'&&g.authority==='dic'&&!(g.purge>G.turn)){g.purge=G.turn+10;g.opp=Math.min(OPP_MAX,(g.opp||0)+20);for(const p of G.planets)if(p.owner===o)p.pop=Math.max(1,p.pop*.95);return true}
 if(a==='demo'&&canDemo(o)){f.coh-=150;return setAuthority(o,'rep')}
 if(a==='junelec'&&canJunElec(o)){f.coh-=100;return setAuthority(o,'rep')}
 if(a==='subj'){const p=P(+arg);if(!p||p.owner!==o||!p.subj)return false;p.subj={m:p.subj.m==='som'?'asi':'som',t:G.turn};return true}
 return false}
/* un planeta sublevado expulsa al gobierno: queda libre y su población se dispersa */
function revolt(p){const o=p.owner;OWNV++;
 Object.assign(p,{owner:-1,pop:0,mines:Math.floor(p.mines*.5),fac:Math.floor(p.fac*.5),labs:Math.floor(p.labs*.5),def:0,tax:10,spec:null,terra:false,exc:null,mega:null,queue:[],lastShip:null,gb:null,subj:null,riot:0,mix:null,emb:null});
 if(o===0){moment(`${p.name} se subleva y expulsa a tu gobierno.`,'r');log(`¡Rebelión en ${p.name}! El planeta se independiza y su población se dispersa.`,'r',p.id)}
 else if(G.dip?.[o]?.met)log(`Rebelión en ${p.name}: el planeta se independiza de ${emp(o)}.`,'',p.id)}
function stepRegime(f){const o=f.id,g=f.gov,A=AUTHORITIES[g.authority];if(!A||g.gestalt||(typeof isTuto==='function'&&isTuto()))return;
 const ps=G.planets.filter(p=>p.owner===o);if(!ps.length)return;
 if(A.elec){if(g.next==null)g.next=G.turn+ELEC_EVERY;
  if(g.ruler){g.ruler.d++;const m=factionReport(o).find(x=>x.k===g.ruler.k);if(m&&m.met)g.ruler.ok++}
  if(G.turn>=g.next){g.next=G.turn+ELEC_EVERY;const c=electionCands(o);
   if(c.length){if(!isBot(o))G.events.push({k:'eleccion',o:0,c});else electRuler(o,c,-1)}}}
 if(g.authority==='dic'){g.opp=Math.min(OPP_MAX,(g.opp||0)+.3+(g.pol?.3:0));if(g.pol)f.cr=Math.max(0,f.cr-ps.length)}
 if(o===0&&g.authority==='sup'&&G.turn%10===0&&G.dip)for(const d of G.dip)if(d&&d.met)d.op=Math.max(-60,d.op-2);
 if(!['dic','jun','sup'].includes(g.authority)){const avg=ps.reduce((a,p)=>a+stab(p),0)/ps.length;
  g.unrest=avg<35?(g.unrest||0)+1:Math.max(0,(g.unrest||0)-1);
  if(g.unrest>=COUP_T&&Math.random()<.12){g.unrest=0;
   if(!isBot(o))G.events.push({k:'golpe',o:0});
   else if(f.coh>=100&&Math.random()<.5){f.coh-=100;g.resist=G.turn+10}
   else{setAuthority(o,'jun');if(G.dip?.[o]?.met)log(`Golpe de Estado en ${emp(o)}: ahora gobierna una Junta militar.`,'')}}}
 const cap=capitalOf(o),opp=g.authority==='dic'?g.opp||0:0;
 for(const p of ps){if(p.subj&&g.authority!=='sup')p.subj=null;
  if(p.subj&&p.subj.m==='asi'&&G.turn-p.subj.t>=25){p.subj=null;if(o===0)log(`${p.name} se ha asimilado: ya forma parte de tu pueblo.`,'g',p.id);continue}
  const som=p.subj&&p.subj.m==='som';if(!som&&opp<40)continue;const s=stab(p);
  if(p!==cap&&!(o===0&&typeof sitOn==='function'&&sitOn())&&((opp>70&&s<20)||(som&&s<15))&&Math.random()<.03){revolt(p);continue}
  if(!(p.riot>G.turn)&&s<35&&Math.random()<(opp>=40?.04+(opp-40)/500:0)+(som?.06:0)){p.riot=G.turn+5;if(o===0)log(`Disturbios en ${p.name}: su producción cae a la mitad durante 5 turnos.`,'r',p.id)}}}
function governmentAI(o){const f=G.f[o],g=f.gov;rightsAI(o);if(G.turn%20===0&&f.cr>500){const missing=Object.keys(TECH).find(k=>!civilLeader(f.id,'sci',k));if(missing)recruitCivil(f.id,'sci',missing);else {const p=G.planets.find(p=>p.owner===f.id&&!civilLeader(f.id,'gov',p.id));if(p)recruitCivil(f.id,'gov',p.id)}}
 if(g.authority==='corp'&&f.cr>500)for(const t of G.f)if(canOpenBranch(f.id,t.id)){openBranch(f.id,t.id);break}
 if(g.authority==='dic'){if((g.opp||0)>60)regimeAction(o,'prop');if(!g.pol&&f.cr>400)g.pol=true;else if(g.pol&&f.cr<100)g.pol=false}
 if(g.authority==='sup')for(const p of G.planets)if(p.owner===o&&p.subj&&p.subj.m==='som'&&p.riot>G.turn)regimeAction(o,'subj',p.id);
 if(canJunElec(o)&&f.coh>250)regimeAction(o,'junelec');
 if(g.civics.length<civicSlots(f.id)&&f.coh>160){const id=Object.keys(CIVICS).find(id=>!g.civics.includes(id)&&civicCompatible(id,g));if(id)reformCivics(f.id,[...g.civics,id])}}


const T={
 exp:{n:'Explorador',spd:95,hp:12,atk:0,cr:40,ore:15,cargo:0,scan:160},
 col:{n:'Colonizador',spd:55,hp:20,atk:0,cr:60,ore:30,cargo:120,scan:80},
 car:{n:'Carguero',spd:60,hp:40,atk:0,cr:90,ore:45,cargo:400,scan:80},
 est:{n:'Estación orbital',fixed:true,spd:0,hp:180,atk:10,cr:180,ore:100,cargo:0,scan:110},
 tro:{n:'Transporte de tropas',spd:62,hp:35,atk:0,cr:70,ore:35,cargo:0,scan:80,troop:true},
 fra:{n:'Fragata',spd:75,hp:45,atk:9,cr:110,ore:60,cargo:0,scan:100},
 cru:{n:'Crucero',spd:62,hp:120,atk:22,cr:240,ore:140,cry:14,cargo:0,scan:110,req:{fis:1}},
 des:{n:'Destructor',spd:70,hp:160,atk:36,cr:340,ore:200,cry:32,gas:12,cargo:0,scan:120,req:{fis:3}},
 aco:{n:'Acorazado',spd:50,hp:380,atk:70,cr:600,ore:280,cry:85,gas:28,mo:15,cargo:0,scan:130,req:{fis:5,ing:4}},
 vil:{n:'Escuadra Viltrumita',special:true,spd:95,hp:320,atk:68,cr:420,ore:0,cargo:0,scan:130},
 cyb:{n:'Escuadrón Ciberpunk',special:true,spd:72,hp:210,atk:42,cr:260,ore:0,cargo:0,scan:115,troop:true},
 tit:{n:'Flota de Titanes',special:true,spd:58,hp:420,atk:62,cr:400,ore:0,cargo:0,scan:100,troop:true},
 sai:{n:'Cápsula Saiyajin',special:true,spd:105,hp:240,atk:58,cr:300,ore:0,cargo:0,scan:120},
 kyb:{n:'Estrella Kyber',special:true,spd:42,hp:850,atk:125,cr:900,ore:0,cargo:0,scan:150},
 halo:{n:'Centinela del Anillo',special:true,spd:78,hp:290,atk:52,cr:340,ore:0,cargo:0,scan:160},
 pir:{n:'Corsario pirata',npc:true,spd:72,hp:65,atk:14,cr:0,ore:0,cargo:0,scan:90},
 pbase:{n:'Base pirata',npc:true,spd:0,hp:280,atk:24,cr:0,ore:0,cargo:0,scan:120},
 mon:{n:'Leviatán del vacío',npc:true,spd:52,hp:220,atk:28,cr:0,ore:0,cargo:0,scan:90},
 cau:{n:'Nave del caudillo',npc:true,spd:0,hp:520,atk:46,cr:0,ore:0,cargo:0,scan:120},
 rel:{n:'Autómata relojero',npc:true,spd:58,hp:130,atk:26,cr:0,ore:0,cargo:0,scan:90},
 rel_n:{n:'Gran Reloj',npc:true,spd:0,hp:680,atk:50,cr:0,ore:0,cargo:0,scan:140},
 cri_s:{n:'Vanguardia abisal',npc:true,spd:66,hp:260,atk:48,cr:0,ore:0,cargo:0,scan:130},
 cri_q:{n:'Nexo de la Crisis',npc:true,spd:0,hp:950,atk:75,cr:0,ore:0,cargo:0,scan:160}};
const BUILDABLE=Object.keys(T).filter(k=>!T[k].npc&&!T[k].fixed&&!T[k].special);
const COST={mines:{cr:4,ore:0},fac:{cr:6,ore:1},labs:{cr:8,ore:2},def:{cr:22,ore:8},yard:{cr:250,ore:150},terra:{cr:320,ore:180}};
const TERRA_REQ=3;
const PTYPES={
 helado:{n:'Helado',art:'planeta-helado-1',b:{sci:1.1},d:'+10 % ciencia'},
 tundra:{n:'Tundra',art:'planeta-tundra-1',b:{mine:1.15,grow:1.1},d:'+15 % minería · +10 % crecimiento'},
 oceanico:{n:'Oceánico',art:'planeta-oceanico-1',b:{grow:1.15,pop:1.1,mine:.9},d:'+15 % crecimiento · +10 % pob. máx. · −10 % minería'},
 continental:{n:'Continental',art:'planeta-continental-1',b:{grow:1.1,tax:1.1},d:'+10 % crecimiento · +10 % ingresos'},
 arido:{n:'Árido',art:'planeta-arido-1',b:{tax:1.15,mine:1.1},d:'+15 % ingresos · +10 % minería'},
 volcanico:{n:'Volcánico',art:'planeta-volcanico-1',b:{mine:1.2,def:1.1},d:'+20 % minería · +10 % defensas'},
 yermo:{n:'Yermo',art:'planeta-yermo',b:{mine:1.25,pop:.85},d:'+25 % minería · −15 % pob. máx.'},
 gaseoso:{n:'Gigante gaseoso',art:'planeta-gaseoso-1',gas:true,b:{},d:'No habitable · rico en cristal'}};
const PFEATS={
 anillos:{n:'Anillos planetarios',b:{mine:1.15},d:'+15 % minería'},
 lunas:{n:'Lunas ricas',b:{tax:1.15,pop:1.15},d:'+15 % ingresos · +15 % pob. máx.'},
 magneto:{n:'Campo magnético',b:{def:1.25,scan:1.15},d:'+25 % defensas · +15 % sensores'},
 ruinas:{n:'Ruinas antiguas',hid:true,b:{sci:1.25},d:'+25 % ciencia'},
 geotermia:{n:'Geotermia activa',hid:true,b:{mine:1.2,fac:1.15},d:'+20 % minería · +15 % fábricas'},
 hogar:{n:'Mundo hogar abandonado',hid:true,rare:true,b:{tax:1.2,sci:1.2,pop:1.15},d:'+20 % ingresos · +20 % ciencia · +15 % pob. máx.'},
 toxica:{n:'Atmósfera tóxica',hid:true,bad:true,b:{pop:.8,grow:.85},d:'−20 % pob. máx. · −15 % crecimiento (se purifica al terraformar)'},
 fauna:{n:'Fauna peligrosa',hid:true,bad:true,b:{grow:.85,def:1.2},d:'−15 % crecimiento · +20 % defensas'},
 urbe:{n:'Urbe en ruinas',hid:true,rare:true,b:{fac:1.1},d:'+10 % fábricas · convertirlo en Mundo Ciudad cuesta la mitad'},
 eden:{n:'Edén dormido',hid:true,rare:true,b:{grow:1.15},d:'+15 % crecimiento · convertirlo en Mundo Vergel cuesta la mitad'},
 viltrum:{n:'Legado Viltrumita',rare:true,b:{def:1.35,ship:.85,grow:.85},d:'+35 % defensas · −15 % coste de naves · −15 % crecimiento'},
 nightcity:{n:'Metrópoli Cyberpunk',rare:true,b:{fac:1.3,tax:1.25,pop:1.15},d:'+30 % fábricas · +25 % ingresos · +15 % pob. máx.'},
 paradis:{n:'Murallas de Paradis',rare:true,b:{def:1.5,defCap:1.35},d:'+50 % defensas · +35 % límite de defensas'},
 arrakis:{n:'Dunas de Especia',rare:true,b:{tax:1.35,mine:1.2,grow:.9},d:'+35 % ingresos · +20 % minería · −10 % crecimiento'},
 vegeta:{n:'Gravedad ×10',rare:true,b:{ship:.82,fac:1.2,grow:.9},d:'−18 % coste de naves · +20 % fábricas · −10 % crecimiento'},
 cadia:{n:'Bastión de Cadia',rare:true,b:{def:1.6,defCap:1.4,ship:.9},d:'+60 % defensas · +40 % límite de defensas · −10 % coste de naves'},
 pandora:{n:'Red de Eywa',rare:true,b:{sci:1.25,grow:1.2,pop:1.15},d:'+25 % ciencia · +20 % crecimiento · +15 % pob. máx.'},
 ciudadela:{n:'Enclave de la Ciudadela',rare:true,b:{tax:1.3,sci:1.2,scan:1.3},d:'+30 % ingresos · +20 % ciencia · +30 % sensores'}};
const SPECS={
 minero:{n:'Minero',col:'#e8c37a',b:{mine:1.3,tax:.9},d:'+30 % minería · −10 % ingresos'},
 industrial:{n:'Industrial',col:'#f4a24e',b:{fac:1.3,mine:.9},d:'+30 % fábricas · −10 % minería'},
 cientifico:{n:'Científico',col:'#a68bff',b:{sci:1.25,tax:.9},d:'+25 % ciencia · −10 % ingresos'},
 fortaleza:{n:'Fortaleza',col:'#7be08f',b:{def:1.4,defCap:1.3,tax:.9},d:'+40 % fuerza y +30 % límite de defensas · −10 % ingresos'},
 astillero:{n:'Astillero',col:'#4fd8ef',b:{ship:.85,rep:1.15,mine:.9},d:'−15 % coste de naves · +15 % reparación · −10 % minería'}};
// Edificios únicos por planeta con ranuras limitadas según la población (1–3)
const UBLD={
 monumento:{n:'Foro cívico',col:'#f4c14e',cr:220,ore:80,b:{},st:10,coh:2.5,d:'+10 % estabilidad y +2,5 cohesión por turno.'},
 centro:{n:'Centro de investigación',col:'#a68bff',cr:240,ore:110,req:{fis:1},b:{sci:1.25},rp:4,d:'+25 % ciencia y +4 ciencia base en este planeta.'},
 bolsa:{n:'Bolsa de comercio',col:'#4fd8ef',cr:260,ore:90,req:{bio:1},b:{tax:1.15},tr:1.35,d:'+15 % impuestos y +35 % valor comercial del planeta.'},
 escudo:{n:'Escudo planetario',col:'#7be08f',cr:280,ore:140,cry:10,req:{ing:2},b:{def:1.35,defCap:1.25},gar:1.3,d:'+35 % defensas, +25 % límite, +30 % guarnición y mitad de desgaste por asedio.'},
 ascensor:{n:'Ascensor orbital',col:'#f4a24e',cr:320,ore:160,cry:12,req:{ing:2},b:{mine:1.2,fac:1.2,ship:.9},d:'+20 % minería y fábricas, y −10 % coste de naves en este planeta.'},
 logistica:{n:'Centro logístico',col:'#f4c14e',cr:220,ore:90,req:{ing:1},b:{},tr:1.15,log:80,d:'+80 capacidad logística por turno y +15 % valor comercial.'},
 arcologia:{n:'Arcología biosférica',col:'#6fe3c4',cr:260,ore:120,gas:10,req:{bio:2},b:{pop:1.25,grow:1.2},st:8,d:'+25 % población máx., +20 % crecimiento y +8 % estabilidad.'},
 observa:{n:'Observatorio profundo',col:'#8fb8ff',cr:230,ore:90,tec:'fis_5',b:{sci:1.15,scan:1.4},rp:3,d:'+15 % ciencia, +3 ciencia base y +40 % sensores en este planeta.'},
 refineria:{n:'Refinería térmica',col:'#e8c37a',cr:260,ore:80,tec:'ing_5',b:{mine:1.3},d:'+30 % minería en este planeta.'},
 complejo:{n:'Complejo fabril',col:'#ff9f43',cr:270,ore:140,tec:'ing_6',b:{fac:1.35},d:'+35 % fábricas en este planeta.'},
 bastion:{n:'Bastión subterráneo',col:'#9fb4c8',cr:240,ore:160,tec:'ing_9',b:{def:1.2,defCap:1.2},gar:1.5,st:5,d:'+50 % guarnición, +20 % defensas y límite, y +5 % estabilidad.'},
 mercado:{n:'Gran mercado',col:'#ffd76a',cr:280,ore:90,tec:'bio_7',b:{tax:1.1},tr:1.6,d:'+60 % valor comercial y +10 % impuestos del planeta.'},
 academia:{n:'Academia planetaria',col:'#c7a8ff',cr:250,ore:100,tec:'bio_8',b:{sci:1.18},st:4,d:'+18 % ciencia y +4 % estabilidad en este planeta.'},
 clinica:{n:'Clínica genómica',col:'#7ff0b0',cr:240,ore:90,gas:6,tec:'bio_10',b:{grow:1.35,pop:1.1},st:4,d:'+35 % crecimiento, +10 % población máx. y +4 % estabilidad.'}};
const hasUb=(p,k)=>Array.isArray(p.ub)&&p.ub.includes(k);
const ubMul=(p,k)=>{let m=1;for(const u of p.ub||[])m*=UBLD[u]?.[k]||1;return m};
const ubMax=p=>p.pop>=180?3:p.pop>=80?2:1;
const ubReqOk=(o,k)=>(!UBLD[k].tec||hasSci(o,UBLD[k].tec))&&Object.entries(UBLD[k].req||{}).every(([b,l])=>TL(o,b)>=l);
const ubReqTxt=k=>UBLD[k].tec?SCI_CARDS[UBLD[k].tec].n:Object.entries(UBLD[k].req||{}).map(([b,l])=>TECH[b].n+' '+l).join(' y ');
const ubCost=(o,k)=>{const u=UBLD[k],m=(hasDoc(o,'pro3')?.8:1)*(hasRelic(o,'forja')?.85:1);return{cr:Math.round(u.cr*m),ore:Math.round(u.ore*m),cry:u.cry?Math.round(u.cry*m):0,gas:u.gas?Math.round(u.gas*m):0,mo:u.mo?Math.round(u.mo*m):0}};
const canUb=(p,k)=>{const u=UBLD[k];if(!u||p.owner<0||isGas(p)||hasUb(p,k))return false;if((p.ub||[]).length>=ubMax(p))return false;return ubReqOk(p.owner,k)&&canAfford(p,ubCost(p.owner,k))};
function buildUb(p,k){if(!canUb(p,k))return false;const c=ubCost(p.owner,k),f=G.f[p.owner];f.cr-=c.cr;spendOre(p,c.ore);if(c.cry)f.cry-=c.cry;if(c.gas)f.gas=(f.gas||0)-c.gas;if(c.mo)f.mo=(f.mo||0)-c.mo;if(!p.ub)p.ub=[];p.ub.push(k);clearCaches();return true}
function demolishUb(p,k){if(!hasUb(p,k))return false;p.ub=p.ub.filter(x=>x!==k);clearCaches();return true}
// Biosferas: vida nativa con ventajas y desventajas; se pueden estudiar, aprovechar o erradicar
const BIOS={
 cristal:{n:'Bosques de cristal',col:'#9fe6ff',t:['helado','tundra','arido'],b:{mine:1.2,grow:.9},d:'Árboles minerales que concentran metales en sus vetas.'},
 colosos:{n:'Colosos abisales',col:'#5fb4ff',t:['oceanico'],b:{tax:1.2,def:.85},d:'Criaturas del tamaño de islas que atraen a viajeros de toda la galaxia, pero hunden alguna plataforma.'},
 esporas:{n:'Esporas oníricas',col:'#c99bff',t:['continental','tundra','oceanico'],b:{sci:1.2},st:-8,d:'Nubes de esporas que inspiran ideas brillantes… y pesadillas.'},
 arrecife:{n:'Arrecife vivo',col:'#6fe3c4',t:['oceanico','continental'],b:{pop:1.15,grow:1.1},d:'Un arrecife que filtra el agua y alimenta a todo lo que lo rodea.'},
 oxido:{n:'Microbios del óxido',col:'#e0915a',t:['arido','volcanico','yermo','tundra'],b:{mine:.8},study:2.5,d:'Bacterias que devoran metal. Una plaga para las minas, un tesoro para los biólogos.'},
 enjambre:{n:'Enjambre migratorio',col:'#e8d56f',t:['continental','arido','tundra'],b:{grow:1.15,fac:.9},d:'Nubes de insectos que fertilizan los campos y atascan las fábricas.'},
 magma:{n:'Vida de magma',col:'#ff7a4f',t:['volcanico'],b:{fac:1.2,grow:.9},d:'Organismos que viven en la lava y calientan las forjas sin coste.'},
 bosque:{n:'Bosque pensante',col:'#7be08f',t:['continental','oceanico','tundra'],rare:true,b:{sci:1.15,pop:1.1},st:5,d:'Una red de raíces que parece razonar. Sus habitantes viven en calma.'},
 medusas:{n:'Medusas de las nubes',col:'#ff9bd2',t:['gaseoso'],b:{tax:1.15},d:'Flotan en la atmósfera; su gas luminoso se vende muy caro.'}};
const BIO_ST={nat:'Salvaje',est:'En estudio',con:'Estudiada',apr:'Aprovechada'};
const BIO_COST={est:{cr:80,ore:0,t:5},apr:{cr:200,ore:60},err:{cr:120,ore:20}};
// Obstáculos: restan población máxima y espacio de construcción hasta despejarlos
const OBST={
 glaciar:{n:'Glaciar perpetuo',t:['helado','tundra'],req:['ing',1],cr:120,ore:50,tn:5,rw:{cr:150},d:'Bajo el hielo hay gas congelado que se vende bien.'},
 selva:{n:'Selva impenetrable',t:['continental','oceanico'],req:['bio',1],cr:100,ore:30,tn:4,rw:{rp:60},d:'Al abrirla se catalogan especies nuevas.'},
 volcan:{n:'Volcán desbocado',t:['volcanico','arido'],req:['ing',2],cr:170,ore:80,tn:6,rw:{ore:220},d:'Al sellarlo deja al aire vetas ricas.'},
 dunas:{n:'Dunas movedizas',t:['arido','yermo'],req:['ing',1],cr:110,ore:40,tn:4,rw:{cr:90},d:'Bajo la arena hay restos que se venden bien.'},
 cienaga:{n:'Ciénaga ácida',t:['tundra','oceanico','continental'],req:['bio',2],cr:140,ore:40,tn:5,rw:{rp:80},d:'Su química ácida es un misterio para la ciencia.'},
 grietas:{n:'Grietas sísmicas',t:['helado','tundra','continental','oceanico','arido','volcanico','yermo'],req:['ing',4],cr:200,ore:90,tn:6,rw:{ore:160},d:'Estabilizarlas expone minerales profundos.'},
 madriguera:{n:'Madrigueras de depredadores',t:['continental','tundra','arido'],req:['fis',1],cr:90,ore:30,tn:3,rw:{cr:60},d:'Pieles y trofeos para el mercado.'}};
const OBS_POP=.1,OBS_CAP=.15;
const obsM=(p,k)=>1-k*((p.obs||[]).length);
const surfKnown=p=>p.owner===0||!!(G&&G.visited&&G.visited[p.id]);
function bioMult(p,k){const bi=p.bio&&BIOS[p.bio];if(!bi||p.bioSt==='err')return 1;let v=k==='st'?bi.st||0:bi.b[k];if(v==null)return k==='st'?0:1;
 if(p.bioSt==='apr'&&(k==='st'?v>0:v>1))v=k==='st'?v*2:1+(v-1)*2;return v}
function genSurface(p,R){p.bio=null;p.bioSt='nat';p.bioT=0;p.obs=[];p.clr=null;p.errT=0;
 const ok=Object.keys(BIOS).filter(k=>BIOS[k].t.includes(p.ptype));
 if(ok.length&&R()<(isGas(p)?.25:.32)){const w=ok.map(k=>BIOS[k].rare?.35:1),tot=w.reduce((a,b)=>a+b,0);let r=R()*tot;p.bio=ok.find((k,i)=>(r-=w[i])<0)||ok[0]}
 if(isGas(p))return;const oo=Object.keys(OBST).filter(k=>OBST[k].t.includes(p.ptype));
 if(oo.length&&R()<.4){p.obs.push(oo[R()*oo.length|0]);if(R()<.25){const k=oo[R()*oo.length|0];if(!p.obs.includes(k))p.obs.push(k)}}}
const canClear=(p,k)=>{const o=OBST[k],f=p.owner>=0&&G.f[p.owner];return !!f&&!p.clr&&p.obs.includes(k)&&TL(p.owner,o.req[0])>=o.req[1]&&f.cr>=o.cr&&p.ore>=o.ore};
function startClear(p,k){if(!canClear(p,k))return false;const o=OBST[k];G.f[p.owner].cr-=o.cr;p.ore-=o.ore;p.clr={k,left:o.tn};return true}
const canBio=(p,a)=>{const f=p.owner>=0&&G.f[p.owner],c=BIO_COST[a];if(!f||!p.bio||p.bioSt==='err'||f.cr<c.cr||p.ore<c.ore)return false;
 return a==='est'?p.bioSt==='nat':a==='apr'?p.bioSt==='con':a==='err'?p.bioSt!=='est'&&TL(p.owner,'bio')>=1:false};
function bioAct(p,a){if(!canBio(p,a))return false;const c=BIO_COST[a],f=G.f[p.owner];f.cr-=c.cr;p.ore-=c.ore;
 if(a==='est'){p.bioSt='est';p.bioT=c.t}else if(a==='apr')p.bioSt='apr';else{const n=BIOS[p.bio].n;p.bio=null;p.bioSt='nat';p.errT=G.turn+10;if(p.owner===0)log(`Erradicas ${n.toLowerCase()} de ${p.name}. La población lo vive como una pérdida.`,'',p.id)}return true}
function stepSurface(p){const f=G.f[p.owner];
 if(p.clr&&--p.clr.left<=0){const k=p.clr.k,o=OBST[k],rw=o.rw;p.clr=null;p.obs=p.obs.filter(x=>x!==k);
  if(rw.cr)f.cr+=rw.cr;if(rw.rp)f.rp+=rw.rp;if(rw.ore)p.ore+=rw.ore;if(rw.fuel)p.fuel+=rw.fuel;
  if(p.owner===0){log(`${o.n} despejado en ${p.name}: ${Object.entries(rw).map(([r,v])=>`+${v} ${({cr:'cr',rp:'ciencia',ore:'mineral',fuel:'combustible'})[r]}`).join(', ')}.`,'g',p.id);pushNotif('col','ore',o.n+' despejado',p.name,{p:p.id});if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#e8c37a')}}
 if(p.bioSt==='est'&&--p.bioT<=0){const bi=BIOS[p.bio],rp=Math.round((60+12*techSum(p.owner))*(bi.study||1));p.bioSt='con';f.rp+=rp;
  if(p.owner===0){log(`Estudio de ${bi.n.toLowerCase()} en ${p.name} completado: +${rp} ciencia. Ya puedes aprovecharla.`,'g',p.id);pushNotif('sci','bio',bi.n+' estudiada',p.name+' · +'+rp+' ciencia',{p:p.id});if(typeof addFx==='function')addFx('pulse',p.x,p.y,bi.col)}}
 if(p.prim&&p.prim.st==='int'&&p.prim.t>0&&--p.prim.t<=0){p.prim.st='done';p.pop+=35;
  if(p.owner===0){log(`Los ${p.prim.n} se han integrado en ${p.name}: +35k población y +10 % crecimiento.`,'g',p.id);pushNotif('col','pop',p.prim.n+' integrados',p.name+' · +35k pob.',{p:p.id});if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#7be08f')}}}
const PRIM_N=['Korvani','Tarellianos','Velox','Mireni','Solkari','Othari','Nyxios','Drelianos','Kaldari','Zephiri'];
const PRIM_ERA=['Edad del Bronce','Edad del Hierro','Era Industrial','Era Atómica'];
const PRIM_ST={nat:'Sin contacto',pro:'Protegidos',int:'Integrando',done:'Integrados',exp:'Explotados'};
function genPrims(){if(!G)return;const R=seeded((G.opt&&G.opt.seed||'P')+'|prim');let ni=0;
 for(const p of G.planets){if(p.prim!==undefined)continue;p.prim=null;
  if(p.owner>=0||isGas(p)||p.ptype==='yermo'||R()>=.14)continue;
  p.prim={n:PRIM_N[(ni++)%PRIM_N.length],era:PRIM_ERA[R()*PRIM_ERA.length|0],st:'nat',t:0}}}
function primAct(p,a){const pr=p.prim;if(!pr||p.owner<0||pr.st==='done')return false;const f=G.f[p.owner];
 if(a==='pro'&&pr.st!=='pro'&&f.cr>=60){f.cr-=60;pr.st='pro';pr.t=0;return true}
 if(a==='int'&&pr.st!=='int'&&f.cr>=140){f.cr-=140;pr.st='int';pr.t=4;return true}
 if(a==='exp'&&pr.st!=='exp'&&f.cr>=40){f.cr-=40;pr.st='exp';pr.t=0;
  if(p.owner===0&&G.dip)for(const i of rivals())if(G.f[i].alive&&G.dip[i]&&G.dip[i].met&&(RC(i).pers==='diplomatico'||RC(i).pers==='cientifico'))G.dip[i].op=Math.max(-100,G.dip[i].op-10);
  return true}
 return false}
// un gigante gaseoso con hábitat orbital cuenta como mundo habitable
const gasBody=p=>!!(PTYPES[p.ptype]&&PTYPES[p.ptype].gas),isGas=p=>gasBody(p)&&p.wc!=='habitat';
const tempType=(t,id=0)=>t<20?'helado':t<40?'tundra':t<=60?(id%11<5?'oceanico':'continental'):t<=80?'arido':'volcanico';
function syncType(p){if(p.ptype==='gaseoso'||p.ptype==='yermo')return;if(p.temp>=40&&p.temp<=60&&(p.ptype==='oceanico'||p.ptype==='continental'))return;p.ptype=tempType(p.temp,p.id)}
const featKnown=(p,k)=>!PFEATS[k].hid||p.owner===0||!!(G&&G.visited&&G.visited[p.id]);
const knownFeats=p=>(p.feats||[]).filter(k=>PFEATS[k]&&featKnown(p,k));
const hiddenFeats=p=>(p.feats||[]).filter(k=>PFEATS[k]&&!featKnown(p,k));
const RPM={def:1,fac:1,ship:1};
function pm(p,k){let m=bioMult(p,k);{const S=G&&G.sys&&p.sys!=null?G.sys[p.sys]:null,sv=S&&S.sv&&SVAR[S.sv];if(sv&&sv.b[k])m*=sv.b[k]}if(RPM[k]&&p.owner>=0&&G&&G.f[p.owner])m*=k==='ship'?B(p.owner,k):BP(p,k);if(k==='def'&&hasRTech(p.owner,'escudo0'))m*=1.15;if(p.prim){if(p.prim.st==='done'&&k==='grow')m*=1.1;if(p.prim.st==='exp'&&(k==='mine'||k==='fac'))m*=1.25}const pt=PTYPES[p.ptype];if(pt&&pt.b[k])m*=pt.b[k];if(p.wc&&WCLS[p.wc].b[k])m*=WCLS[p.wc].b[k];for(const f of p.feats||[])if(PFEATS[f]&&PFEATS[f].b[k])m*=PFEATS[f].b[k];const sp=p.spec&&SPECS[p.spec];if(sp&&sp.b[k])m*=sp.b[k];for(const u of p.ub||[])if(UBLD[u]&&UBLD[u].b&&UBLD[u].b[k])m*=UBLD[u].b[k];return m}
const DOCTRINES={
 exp:{n:'Expansión',col:'#7be08f',perks:[
  {k:'exp1',n:'Pioneros',d:'+15 % crecimiento poblacional'},
  {k:'exp2',n:'Frontera abierta',d:'−20 % coste de colonizadores y +25 % velocidad de naves civiles'},
  {k:'exp3',n:'Logística estelar',d:'+15 % velocidad de las naves de guerra'}]},
 sup:{n:'Supremacía',col:'#ff6b5b',perks:[
  {k:'sup1',n:'Flota de choque',d:'+15 % ataque en todas las naves'},
  {k:'sup2',n:'Astilleros bélicos',d:'−15 % coste de naves de guerra'},
  {k:'sup3',n:'Muralla orbital',d:'+25 % fuerza y límite de defensas planetarias'}]},
 pro:{n:'Prosperidad',col:'#f4c14e',perks:[
  {k:'pro1',n:'Redes de extracción',d:'+20 % minería'},
  {k:'pro2',n:'Banca estelar',d:'+15 % ingresos por impuestos y fábricas'},
  {k:'pro3',n:'Ingeniería avanzada',d:'−20 % coste de edificios planetarios'}]},
 dis:{n:'Descubrimiento',col:'#a68bff',perks:[
  {k:'dis1',n:'Red de sensores',d:'+25 % alcance de sensores y −8 % coste de las tecnologías'},
  {k:'dis2',n:'Academias unificadas',d:'+15 % investigación'},
  {k:'dis3',n:'Bóvedas del saber',d:'+12 % investigación adicional y +35 % ciencia de anomalías'}]}};
const ASCENSIONS={
 sintetica:{n:'Ascensión Sintética',col:'#4fd8ef',d:'+25° de tolerancia térmica · +20 % fábricas y minería.'},
 biologica:{n:'Maestría Biológica',col:'#7be08f',d:'+25 % crecimiento · +20 % pob. máx. · terraformación a mitad de coste y doble de rápida (10°/t).'},
 energetica:{n:'Despertar Energético',col:'#d95bff',d:'+20 % ataque y velocidad de flotas · +30 % sensores · +20 % investigación.'}};
const ASC_NEED=4;
const LOAD_W={
 laser:{n:'Láser',d:'+25 % daño vs Blindaje · −15 % vs Escudos'},
 cinetica:{n:'Cinética',d:'+25 % daño vs Escudos · −15 % vs Blindaje'},
 misil:{n:'Misiles',d:'+20 % daño vs Escudos y Blindaje · −30 % vs Punto de defensa'}};
const LOAD_D={
 escudo:{n:'Escudos',d:'Resiste Láser (−15 %) · débil a Cinética (+25 %)'},
 blindaje:{n:'Blindaje',d:'Resiste Cinética (−15 %) · débil a Láser (+25 %)'},
 punto:{n:'Punto de defensa',d:'Intercepta Misiles (−30 %) · neutro vs Láser/Cinética'}};
const EDICTS={
 sobrecarga:{n:'Sobrecarga Industrial',up:3,d:'+25 % minería y fábricas · −10 % estabilidad · −3 cohesión/t'},
 fomento:{n:'Fomento Científico',up:3,d:'+20 % investigación · −15 % ingresos · −3 cohesión/t'},
 marcial:{n:'Ley Marcial',up:2,d:'+18 % estabilidad y +20 % defensas · −10 % crecimiento · −2 cohesión/t'},
 armada:{n:'Flota de Emergencia',up:3,d:'+15 % ataque y −15 % coste de naves · −15 % ciencia · −3 cohesión/t'},
 // los del árbol de ciencia (tec) llevan sus bonos en b, que ya aplica B
 asalto:{n:'Doctrina de asalto',up:3,tec:'fis_11',b:{atk:.12,def:-.2},d:'+12 % ataque de naves y tropas · −20 % defensas · −3 cohesión/t'},
 salto:{n:'Corredores de salto',up:2,tec:'fis_18',b:{spd:.2,tax:-.06},d:'+20 % velocidad de tus naves · −6 % impuestos · −2 cohesión/t'},
 forjas:{n:'Forjas sin descanso',up:3,tec:'ing_16',b:{fac:.2,ship:.08,stab:-8},d:'+20 % fábricas y −8 % coste de naves · −8 % estabilidad · −3 cohesión/t'},
 transito:{n:'Franquicia de tránsito',up:2,tec:'bio_12',b:{trade:.25,def:-.1},d:'+25 % comercio · −10 % defensas · −2 cohesión/t'},
 memoria:{n:'Archivo común',up:3,tec:'bio_13',b:{sci:.12,stab:4,grow:-.05},d:'+12 % ciencia y +4 % estabilidad · −5 % crecimiento · −3 cohesión/t'},
 coordina:{n:'Coordinación imperial',up:2,tec:'bio_14',b:{admin:30,tax:-.05},d:'+30 de capacidad administrativa · −5 % impuestos · −2 cohesión/t'}};
function edictB(o,k){const l=o>=0&&G&&G.f[o]&&G.f[o].edicts;if(!l||!l.length)return 0;let v=0;for(const e of l)v+=EDICTS[e]?.b?.[k]||0;return v}
const edictOk=(o,k)=>!EDICTS[k].tec||hasSci(o,EDICTS[k].tec);
const EDICT_ACT=30;
const RELICS={
 orbe:{n:'Orbe de los Arquitectos',col:'#a68bff',d:'+15 % investigación en todo el imperio.'},
 forja:{n:'Yunque Estelar',col:'#f4a24e',d:'−15 % coste de naves y edificios planetarios.'},
 corazon:{n:'Semilla Primordial',col:'#7be08f',d:'+15° tolerancia térmica y +15 % crecimiento.'},
 baliza:{n:'Baliza Cuántica',col:'#4fd8ef',d:'+35 % sensores y +15 % velocidad de flotas.'},
 corona:{n:'Sello del Cónclave',col:'#f4c14e',d:'+25 % peso diplomático y +3 cohesión/turno.'},
 nucleo:{n:'Núcleo de la Crisis',col:'#ff2e63',d:'+15 % ataque naval y +15 % investigación (trofeo de la Crisis).'}};
// Tecnologías raras: solo se descubren en anomalías, ruinas y excavaciones arqueológicas
const RTECH={
 antimat:{n:'Propulsión de antimateria',col:'#4fd8ef',d:'+20 % velocidad de todas tus naves.'},
 nanorep:{n:'Nanomáquinas de casco',col:'#7be08f',d:'Todas tus naves reparan +8 % de casco cada turno en cualquier lugar.'},
 plasma:{n:'Cañones de plasma oscuro',col:'#ff6b5b',d:'+15 % ataque de todas tus naves de guerra.'},
 cuant:{n:'Computación cuántica',col:'#a68bff',d:'+15 % investigación en todo el imperio.'},
 hipermin:{n:'Extractores de fase',col:'#f4a24e',d:'+20 % minería y extracción de cristal en tus planetas.'},
 escudo0:{n:'Escudos de punto cero',col:'#6fe3c4',d:'+15 % casco de naves y +15 % defensas planetarias.'}};
const hasRTech=(o,k)=>o>=0&&G&&G.f[o]&&Array.isArray(G.f[o].rtech)&&G.f[o].rtech.includes(k);
function grantRareTech(o,forced){const f=G&&G.f[o];if(!f)return null;if(!f.rtech)f.rtech=[];
 const pool=forced?[forced]:Object.keys(RTECH).filter(k=>!f.rtech.includes(k));
 const k=pool[0]?pool[Math.random()*pool.length|0]:null;
 if(k&&!f.rtech.includes(k)){f.rtech.push(k);return k}return null}
const EXC_COST={cr:120,ore:0},EXC_TURNS=4;
const MEGAS={
 matriz:{n:'Matriz de Sensores',cr:1200,ore:600,gas:20,mo:10,t:8,col:'#4fd8ef',d:'Revela toda la galaxia y todas las flotas enemigas en tiempo real.'},
 megaast:{n:'Megaastillero',cr:1100,ore:700,gas:20,mo:10,t:8,col:'#f4a24e',d:'Bota hasta 2 naves/turno en este planeta y −15 % coste en su astillero.'},
 recolector:{n:'Recolector Estelar',cr:1000,ore:500,gas:15,mo:8,t:8,col:'#f4c14e',d:'Espejos gigantes que recogen la luz de la estrella.'}};
const MEGA_REQ=10;
/* ---------- mundos especiales: obras en cuatro fases que transforman un planeta ----------
 p.wc es la clase terminada (clave de WCLS) y p.wk {k,left,t,o} la obra en curso (o = imperio que la paga). */
const WCLS={
 ciudad:{n:'Mundo Ciudad',col:'#ffc65a',cr:900,ore:500,cry:25,t:12,req:['ing',5],hab:.8,b:{pop:1.6,tax:1.25,fac:1.3,mine:.3},st:-4,feat:'urbe',d:'+60 % pob. máx., +25 % ingresos y +30 % fábricas. Pierde la biosfera y el 70 % de la minería, y consume 12 de mineral por turno.',ph:['Cimientos','Primeras torres','Bóvedas climáticas','Fusión de distritos']},
 vergel:{n:'Mundo Vergel',col:'#7be08f',cr:750,ore:150,gas:15,t:12,req:['bio',5],hab:1,b:{grow:1.25,pop:1.15,sci:1.1,fac:.7},st:10,feat:'eden',d:'Clima ideal para cualquier especie, +25 % crecimiento, +15 % pob. máx., +10 % ciencia y +10 de estabilidad. −30 % fábricas.',ph:['Semillas','Primeros brotes','Bosques jóvenes','Equilibrio']},
 habitat:{n:'Hábitat orbital',col:'#4fd8ef',cr:650,ore:350,cry:15,t:10,req:['ing',3],hab:.7,b:{pop:.5,sci:1.15,def:1.2},st:0,d:'Un anillo habitable alrededor de un gigante gaseoso: nueva colonia de hasta unos 140k, +15 % ciencia, +20 % defensas y minería de cristal y gas exótico.',ph:['Anclajes','Costillas del anillo','Presurización','Llegada de colonos']}};
const WC_ORE=12,WC_COL=20,WC_POP=150;
const MEGA_PH=['Cimientos','Armazón','Ensamblaje','Puesta en marcha'];
const phaseOf=w=>Math.max(0,Math.min(3,Math.floor((w.t-w.left)/w.t*4)));
// cada mundo de la misma clase que ya tengas encarece el siguiente un 50 %; las ruinas adecuadas lo dejan a la mitad
function wcCost(p,k,o){const c=WCLS[k],n=G.planets.filter(q=>q.owner===o&&q.wc===k).length,m=(1+.5*n)*(c.feat&&(p.feats||[]).includes(c.feat)?.5:1),q=v=>Math.round((v||0)*m);return{cr:q(c.cr),ore:q(c.ore),cry:q(c.cry),gas:q(c.gas),mo:0}}
// planeta que paga la obra: el propio o, en un hábitat, tu colonia más poblada del sistema
const wcPay=(p,k,o)=>k==='habitat'?SY(p.sys).pl.map(P).filter(q=>q.owner===o&&q.pop>=WC_COL*2).sort((a,b)=>b.pop-a.pop)[0]||null:p.owner===o?p:null;
const wcFits=(p,k)=>k==='habitat'?isGas(p)&&p.owner<0:!isGas(p)&&p.wc!=='habitat';
function wcWhy(p,k,o){const c=WCLS[k];if(!c||p.wc||p.wk||!wcFits(p,k))return 'No disponible aquí';
 if(TL(o,c.req[0])<c.req[1])return `Requiere ${TECH[c.req[0]].n} ${c.req[1]}`;
 if(G.planets.some(q=>q.wk&&q.wk.o===o))return 'Ya tienes otra obra en curso';
 if(k==='habitat'){if(sysOwnS(p.sys)!==o)return 'El sistema no es tuyo';if(G.ships.some(s=>s.at===p.id&&s.owner!==o&&T[s.type].atk>0&&hostile(o,s.owner)))return 'Hay naves hostiles en órbita'}
 const y=wcPay(p,k,o);if(!y)return k==='habitat'?'Necesitas una colonia de 40k en el sistema':'El planeta no es tuyo';
 if(k==='ciudad'&&p.pop<WC_POP)return `Requiere ${WC_POP}k de población`;
 if(k==='vergel'&&(p.terra||needsTerra(p)))return 'Termina antes la terraformación';
 return canAfford(y,wcCost(p,k,o))?'':'Faltan recursos'}
function startWorld(p,k,o){if(wcWhy(p,k,o))return false;const c=wcCost(p,k,o),y=wcPay(p,k,o),f=G.f[o];f.cr-=c.cr;spendOre(y,c.ore);f.cry=(f.cry||0)-c.cry;f.gas=(f.gas||0)-c.gas;p.wk={k,left:WCLS[k].t,t:WCLS[k].t,o};return true}
function finishWorld(p){const {k,o}=p.wk,c=WCLS[k];p.wk=null;
 if(k==='habitat'){const y=wcPay(p,k,o);if(!y){p.wk={k,left:1,t:c.t,o};return}const n=Math.min(WC_COL,y.pop-10),m=mixP(y);y.pop-=n;OWNV++;Object.assign(p,{wc:k,owner:o,pop:n,mix:normMix(m,o),emb:null,tax:10,mines:4,fac:4,labs:4,def:4,ore:0,built:0,spec:null,ub:[],obs:[],gov:o===0&&!!G.f[0].govNew,queue:[],lastShip:null});}
 else{p.wc=k;p.terra=false;if(k==='ciudad'){p.bio=null;p.obs=[];p.clr=null}if(k==='vergel')p.ptype='continental',p.feats=(p.feats||[]).filter(x=>x!=='toxica')}
 if(o===0){log(`${p.name} ya es un ${c.n}.`,'g',p.id);moment(`${p.name} se convierte en un ${c.n}.`,'g');if(typeof pushNotif==='function')pushNotif('gov','pl',c.n,p.name,{p:p.id});if(typeof addFx==='function')addFx('pulse',p.x,p.y,c.col);if(typeof playSfx==='function')playSfx('col')}
 else if(G.known[p.id]&&G.dip[o]?.met)log(`${p.name} ya es un ${c.n} (${emp(o)}).`,'',p.id)}
// avanza las obras (el asedio las detiene y perder el sistema las cancela) y cobra el mineral de los Mundos Ciudad
function stepWorlds(){for(const p of G.planets){
 if(p.wk){const w=p.wk,ok=G.f[w.o]?.alive&&(w.k==='habitat'?p.owner<0&&sysOwnS(p.sys)===w.o:p.owner===w.o);
  if(!ok){p.wk=null;if(w.o===0)log(`Se abandona la obra de ${p.name}.`,'r',p.id)}
  else if(!(p.owner>=0?besieged(p):SY(p.sys).pl.map(P).some(q=>q.owner===w.o&&besieged(q)))&&--w.left<=0)finishWorld(p)}
 if(p.wc==='ciudad'&&p.owner>=0){const had=p.hun;p.hun=oreAvail(p)<WC_ORE;if(!p.hun)spendOre(p,WC_ORE);else if(!had&&p.owner===0)log(`${p.name} se ha quedado sin mineral: −15 de estabilidad hasta que lo reciba.`,'r',p.id)}}}
const hasDoc=(o,k)=>o>=0&&G&&G.f[o]&&Array.isArray(G.f[o].doc)&&G.f[o].doc.includes(k);
const hasAsc=(o,k)=>o>=0&&G&&G.f[o]&&G.f[o].asc===k;
// federaciones (G.feds, ver federaciones.js): tipos, con la ventaja por nivel de cada uno, y consulta rápida
const FEDT={uni:{n:'Unión Galáctica',d:'Un bloque estable en el que todos opinan.',col:'#4fd8ef',b:{coh:.03,stab:1}},mar:{n:'Alianza Marcial',d:'Ejércitos que entrenan y luchan juntos.',col:'#ff6b5b',b:{atk:.02,ship:.02}},com:{n:'Liga Comercial',d:'Mercados comunes y aduanas abiertas.',col:'#f4c14e',b:{cr:.025}},sci:{n:'Red Científica',d:'Laboratorios que comparten todo lo que descubren.',col:'#b48cff',b:{sci:.03}}};
const fedOf=o=>G&&G.feds&&G.feds.length&&G.feds.find(f=>f.m.includes(o))||null,sameFed=(a,b)=>{const f=fedOf(a);return !!f&&a!==b&&f.m.includes(b)},fedB=(o,k)=>{const f=fedOf(o);return f?(FEDT[f.t].b[k]||0)*f.lv:0};
const hasLaw=k=>!!(G&&G.council&&Array.isArray(G.council.laws)&&G.council.laws.includes(k));
const hasEdict=(o,k)=>o>=0&&G&&G.f[o]&&Array.isArray(G.f[o].edicts)&&G.f[o].edicts.includes(k);
const hasRelic=(o,k)=>o>=0&&G&&G.f[o]&&Array.isArray(G.f[o].relics)&&G.f[o].relics.includes(k);
// bonos b de las reliquias de los precursores (las añade precursores.js)
const relB=(o,k)=>{const f=o>=0&&G&&G.f[o],l=f&&f.relics;let v=f&&f.mg&&f.mg[k]||0;if(!l||!l.length)return v;for(const r of l)v+=RELICS[r]?.b?.[k]||0;return v};
const hasMega=(o,k)=>o>=0&&G&&G.planets.some(p=>p.owner===o&&p.megaDone===k);
const buildLim=p=>1+(p.megaDone==='megaast'&&p.mv!=='b'?1:0)+(hasSci(p.owner,'ing_18')?1:0);
const canBuildHere=p=>p.yard&&(p.built|0)<buildLim(p);
function loadoutOf(o){
 if(o===CRI){const k=G&&G.crisis&&G.crisis.k;return k==='maquinas'?{w:'laser',d:'escudo'}:{w:'misil',d:'blindaje'}}
 if(o===MAQ)return{w:'laser',d:'blindaje'};
 if(o<0)return{w:'cinetica',d:'blindaje'};
 return(G&&G.f[o]&&G.f[o].loadout)||{w:'laser',d:'escudo'}}
function matchupMult(ao,do_){
 const w=loadoutOf(ao).w,d=loadoutOf(do_).d;
 if(w==='laser')return d==='blindaje'?1.25:d==='escudo'?.85:1;
 if(w==='cinetica')return d==='escudo'?1.25:d==='blindaje'?.85:1;
 if(w==='misil')return d==='punto'?.7:1.2;
 return 1}
/* ---------- plantillas de naves de guerra: casco con ranuras de armas, defensas y auxiliares ---------- */
// cada imperio guarda sus diseños en f.tpls [{id,n,h,w:[],d:[],a:[]}]; cada nave guarda una copia en s.ds
const HULLS={fra:{w:2,d:1,a:1,k:.6},cru:{w:3,d:2,a:1,k:1},des:{w:4,d:3,a:2,k:1.4},aco:{w:6,d:4,a:2,k:2.2}};
const COMP={
 laser:{s:'w',n:'Láser',m:1,d:'Fuerte contra Blindaje (+25 %), débil contra Escudos (−15 %).'},
 cinetica:{s:'w',n:'Cañón cinético',m:1,d:'Fuerte contra Escudos (+25 %), débil contra Blindaje (−15 %).'},
 misil:{s:'w',n:'Misiles',m:1,d:'+20 % contra Escudos, Blindaje y Placas; −30 % contra Punto de defensa.'},
 lanza:{s:'w',n:'Lanza de partículas',m:1.4,c:{cr:30,ore:10,cry:6},req:{fis:4},d:'+40 % de daño en su ranura, sin afinidades. Cuesta cristal.'},
 escudo:{s:'d',n:'Escudos',m:1,d:'Resiste el Láser (−15 %), débil a lo Cinético (+25 %).'},
 blindaje:{s:'d',n:'Blindaje',m:1,d:'Resiste lo Cinético (−15 %), débil al Láser (+25 %).'},
 punto:{s:'d',n:'Punto de defensa',m:1,d:'Intercepta Misiles (−30 %); neutro ante lo demás.'},
 placas:{s:'d',n:'Placas pesadas',m:1.35,c:{cr:15,ore:25},req:{ing:3},spd:-.04,d:'+35 % de casco en su ranura y −4 % de velocidad. Sin afinidades.'},
 motor:{s:'a',n:'Motor de fusión',c:{cr:20,ore:10},d:'+15 % de velocidad.'},
 sensor:{s:'a',n:'Sensores de largo alcance',c:{cr:15,ore:5},d:'+50 % de alcance de sensores.'},
 tiro:{s:'a',n:'Ordenador de tiro',c:{cr:25,ore:10},req:{fis:2},d:'+10 % de daño.'},
 nano:{s:'a',n:'Nanorreparadores',c:{cr:25,ore:10},req:{ing:2},d:'Repara un 10 % del casco por turno en cualquier lugar.'},
 // piezas del árbol de ciencia (tec); x multiplica los datos de la nave si va en un hueco auxiliar
 foton:{s:'w',n:'Lanza de fotones',m:1.25,c:{cr:25,ore:10,cry:5},tec:'fis_16',d:'+25 % de daño en su ranura y otro +25 % contra Blindaje. Sin puntos débiles.'},
 singular:{s:'w',n:'Cañón de singularidad',m:1.7,c:{cr:50,ore:20,cry:10},tec:'fis_21',spd:-.03,d:'+70 % de daño en su ranura, sin afinidades. −3 % de velocidad.'},
 fase:{s:'d',n:'Escudo de fase',m:1.2,c:{cr:25,ore:10,cry:5},tec:'fis_17',d:'+20 % de casco en su ranura. Resiste el Láser (−15 %) y no teme lo Cinético.'},
 regen:{s:'d',n:'Blindaje regenerativo',m:1.2,c:{cr:25,ore:20},tec:'ing_17',d:'+20 % de casco en su ranura. Resiste lo Cinético (−15 %) y la nave repara un 6 % por turno en cualquier lugar.'},
 reactor:{s:'a',n:'Reactor de helio',c:{cr:20,ore:10},tec:'fis_7',x:{atk:1.06,spd:1.08},d:'+6 % de daño y +8 % de velocidad.'},
 curva:{s:'a',n:'Motor de curvatura',c:{cr:30,ore:10,cry:3},tec:'fis_13',x:{spd:1.35},d:'+35 % de velocidad.'},
 celdas:{s:'a',n:'Casco celular',c:{cr:25,ore:25},tec:'ing_12',x:{hp:1.15},d:'+15 % de casco.'}};
const DSG_MAX=12;
const compOk=(o,k)=>!!COMP[k]&&(!COMP[k].tec||hasSci(o,COMP[k].tec))&&Object.entries(COMP[k].req||{}).every(([b,l])=>TL(o,b)>=l);
const isWarHull=t=>!!HULLS[t];
// diseño estándar: todas las armas y defensas siguen la doctrina táctica del imperio
function stdDesign(o,h){const lo=loadoutOf(o),H=HULLS[h];return{n:T[h].n+' estándar',h,w:Array(H.w).fill(lo.w),d:Array(H.d).fill(lo.d),a:Array(H.a).fill(null)}}
const tplOf=(o,id)=>id==null||o<0||!G.f[o]?null:(G.f[o].tpls||[]).find(t=>t.id===+id)||null;
// modificadores de un diseño sobre el casco base
function dsgMods(ds){if(!ds||!HULLS[ds.h])return null;const r={atk:1,hp:1,spd:1,scan:1,nano:false};
 const w=ds.w||[],d=ds.d||[],a=(ds.a||[]).filter(Boolean);
 if(w.length)r.atk=w.reduce((s,k)=>s+((COMP[k]||{}).m||1),0)/w.length;
 if(d.length)r.hp=d.reduce((s,k)=>s+((COMP[k]||{}).m||1),0)/d.length;
 r.spd=Math.max(.5,1+[...d,...w].reduce((s,k)=>s+((COMP[k]||{}).spd||0),0));
 for(const k of a){if(k==='motor')r.spd*=1.15;if(k==='sensor')r.scan*=1.5;if(k==='tiro')r.atk*=1.1;if(k==='nano')r.nano=true;const x=COMP[k]?.x;if(x)for(const q in x)r[q]*=x[q]}
 return r}
function dsgCost(ds){const c={cr:0,ore:0,cry:0};if(!ds||!HULLS[ds.h])return c;const k=HULLS[ds.h].k;
 for(const x of [...(ds.w||[]),...(ds.d||[]),...(ds.a||[])]){const cc=x&&COMP[x]&&COMP[x].c;if(cc){c.cr+=(cc.cr||0)*k;c.ore+=(cc.ore||0)*k;c.cry+=(cc.cry||0)*k}}return c}
const dsgReqOk=(o,ds)=>!ds||[...(ds.w||[]),...(ds.d||[]),...(ds.a||[])].every(k=>!k||compOk(o,k));
// clave de construcción: 'cru' (estándar) o 'cru@3' (plantilla 3)
// en la cola puede llevar al final la flota que la encargó: 'cru@3#5' (ver flotas.js)
const kBase=k=>String(k).split('#')[0],kFlt=k=>{const i=String(k).split('#')[1];return i==null?null:+i};
const kType=k=>String(k).split(/[@#]/)[0];
const kTid=k=>kBase(k).split('@')[1];
const kTpl=(o,k)=>{const i=kTid(k);return i==null?null:tplOf(o,i)};
const kName=(o,k)=>{const t=kTpl(o,k);return t?t.n:T[kType(k)].n};
function saveTpl(o,t){const f=G.f[o];if(!f.tpls)f.tpls=[];const H=HULLS[t.h];if(!H)return null;
 const fit=(arr,n,s,def)=>Array.from({length:n},(_,i)=>{const k=arr&&arr[i];return k&&COMP[k]&&COMP[k].s===s?k:def});
 const lo=loadoutOf(o),c={n:String(t.n||T[t.h].n).trim().slice(0,28)||T[t.h].n,h:t.h,w:fit(t.w,H.w,'w',lo.w),d:fit(t.d,H.d,'d',lo.d),a:fit(t.a,H.a,'a',null)};
 if(t.id!=null){const ex=f.tpls.find(x=>x.id===t.id);if(ex){Object.assign(ex,c);return ex}}
 if(f.tpls.length>=DSG_MAX)return null;f.tplN=(f.tplN||0)+1;const nt=Object.assign({id:f.tplN},c);f.tpls.push(nt);return nt}
// plantillas de la IA: aprovechan las piezas que ha descubierto (una por casco, con el nombre de la clase)
function botTpls(o){const f=G.f[o];if(!isBot(o)||!f.tpls&&!Object.values(COMP).some(c=>c.tec&&hasSci(o,c.tec)))return;const lo=loadoutOf(o),ok=l=>l.find(k=>compOk(o,k));
 for(const h of Object.keys(HULLS)){const H=HULLS[h],w=ok(['singular','foton']),d=ok(['regen','fase']),a=['celdas','reactor','tiro','nano'].filter(k=>compOk(o,k));if(!w&&!d&&!a.some(k=>COMP[k].tec))continue;
  const ex=(f.tpls||[]).find(t=>t.h===h);saveTpl(o,{id:ex?ex.id:null,n:T[h].n,h,w:Array.from({length:H.w},(_,i)=>w&&i%2===0?w:lo.w),d:Array.from({length:H.d},(_,i)=>d&&i%2===0?d:lo.d),a:a.slice(0,H.a)})}}
function delTpl(o,id){const f=G.f[o];if(!f.tpls)return;f.tpls=f.tpls.filter(t=>t.id!==id);for(const p of G.planets)if(p.owner===o&&p.queue)p.queue=p.queue.filter(k=>kTid(k)!=String(id));for(const p of G.planets)if(p.owner===o&&p.lastShip&&String(p.lastShip).split('@')[1]==String(id))p.lastShip=kType(p.lastShip);
 if(o===0)for(const x of G.flts||[])for(const k of Object.keys(x.want))if(kTid(k)==String(id)){const b=kType(k);x.want[b]=(x.want[b]||0)+x.want[k];delete x.want[k]}}
const dsSame=(a,b)=>JSON.stringify([a.h,a.w,a.d,a.a])===JSON.stringify([b.h,b.w,b.d,b.a]);
// la nave usa un diseño antiguo de una plantilla que has cambiado
function dsOld(s){if(!s.ds||s.ds.tid==null)return false;const t=tplOf(s.owner,s.ds.tid);return !!t&&!dsSame(t,s.ds)}
const snapDs=(t)=>t?{tid:t.id,n:t.n,h:t.h,w:t.w.slice(),d:t.d.slice(),a:t.a.slice()}:null;
// reparto de tipos de arma y de defensa de un bando (ponderado por ataque y casco)
function mixOf(ships,o,kind,extra){const m={};let tot=0;const lo=loadoutOf(o);
 for(const s of ships){const wgt=kind==='w'?shSt(s).atk:Math.max(1,s.hp);if(!wgt)continue;const arr=s.ds&&s.ds[kind]&&s.ds[kind].length?s.ds[kind]:[lo[kind]];
  const sm=arr.reduce((a,k)=>a+(kind==='w'?((COMP[k]||{}).m||1):1),0);for(const k of arr){const v=wgt*(kind==='w'?((COMP[k]||{}).m||1):1)/sm;m[k]=(m[k]||0)+v;tot+=v}}
 if(extra){m[lo[kind]]=(m[lo[kind]]||0)+extra;tot+=extra}
 if(!tot)return{[lo[kind]]:1};for(const k in m)m[k]/=tot;return m}
function wdMult(w,d){if(w==='foton')return d==='blindaje'?1.25:d==='fase'?.9:1;if(d==='fase')return w==='laser'?.85:w==='misil'?1.2:1;if(d==='regen')return w==='cinetica'?.85:w==='laser'?1.1:w==='misil'?1.2:1;if(w==='laser')return d==='blindaje'?1.25:d==='escudo'?.85:1;if(w==='cinetica')return d==='escudo'?1.25:d==='blindaje'?.85:1;if(w==='misil')return d==='punto'?.7:1.2;return 1}
function mixMult(wm,dm){let r=0;for(const w in wm)for(const d in dm)r+=wm[w]*dm[d]*wdMult(w,d);return r||1}
function toggleEdict(o,k){const f=G&&G.f[o];if(!f||!EDICTS[k])return false;if(!f.edicts)f.edicts=[];
 const i=f.edicts.indexOf(k);if(i>=0){f.edicts.splice(i,1);return true}
 if((f.coh||0)<EDICT_ACT||!edictOk(o,k))return false;f.coh-=EDICT_ACT;f.edicts.push(k);return true}
const canExc=p=>p.owner>=0&&!p.exc&&!p.excDone&&((p.feats||[]).includes('ruinas')||(p.feats||[]).includes('hogar'))&&canAfford(p,EXC_COST);
function startExc(p){if(!canExc(p))return false;G.f[p.owner].cr-=EXC_COST.cr;p.exc={left:EXC_TURNS};return true}
function grantRelic(o,forced){const f=G&&G.f[o];if(!f)return null;if(!f.relics)f.relics=[];
 const pool=forced?[forced]:['orbe','forja','corazon','baliza','corona'].filter(k=>!f.relics.includes(k));
 const k=pool[0]?pool[Math.random()*pool.length|0]:null;
 if(k&&!f.relics.includes(k)){f.relics.push(k);return k}return null}
let canMega=function(p,k){const m=MEGAS[k];if(!m||p.owner<0||!p.yard||p.mega||p.megaDone)return false;
 if(techSum(p.owner)<MEGA_REQ||hasMega(p.owner,k)||G.planets.some(q=>q.owner===p.owner&&q.mega&&q.mega.k===k))return false;
 return canAfford(p,{cr:m.cr,ore:m.ore,gas:m.gas||0,mo:m.mo||0})};
let startMega=function(p,k){if(!canMega(p,k))return false;const m=MEGAS[k],f=G.f[p.owner];f.cr-=m.cr;spendOre(p,m.ore);if(m.gas)f.gas=(f.gas||0)-m.gas;if(m.mo)f.mo=(f.mo||0)-m.mo;p.mega={k,left:m.t};return true};
function stab(p){if(p.owner<0||!G)return 50;const o=p.owner;
 let s=75+relB(o,'stab')-(p.mega&&p.mega.dob?10:0)+fedB(o,'stab')+governmentBonus(o,'stab')+factionStability(o)+governorBonus(p,'stab')+(10-p.tax)*1.5+Math.min(15,p.def*1.2);
 const gv=G.f[o].gov;if(gv){if(gv.authority==='dic')s+=(gv.pol?10:0)-Math.max(0,(gv.opp||0)-30)*.3;if(gv.purge>G.turn)s+=12;if(gv.resist>G.turn)s-=10}
 if(p.subj)s-=p.subj.m==='som'?20:5;
 if(p.mis>G.turn)s+=15;
 if(RU(o)==='enj'&&p.pop>maxPop(p)*.9)s-=10;
 if(p.mix)s-=mixUnrest(p);
 s-=(G.f[o].wx||0)*.08;if(p.occ)s-=5;
 if(p.tm)for(const m of p.tm)s+=m.s||0;if(G.f[o].tm)for(const m of G.f[o].tm)s+=m.s||0;
 if(p.spec==='fortaleza')s+=12;
 if(p.wc)s+=WCLS[p.wc].st-(p.hun?15:0);
 s+=scienceBonus(o,'stab')+edictB(o,'stab')-(sciOf(o)?.dg||0)*2;
 s+=bioMult(p,'st')+spB(p,'stab');for(const u of p.ub||[])if(UBLD[u]&&UBLD[u].st)s+=UBLD[u].st;if(p.prim){if(p.prim.st==='pro')s+=5;else if(p.prim.st==='done')s+=6;else if(p.prim.st==='exp')s-=10}if(p.errT>G.turn)s-=15;
 if(hab(p,o)<.35)s-=10;
 const wars=G.f.filter(f=>f.alive&&f.id!==o&&hostile(o,f.id)).length;
 s-=Math.min(18,wars*6);
 if(hasEdict(o,'marcial'))s+=18;
 if(hasEdict(o,'sobrecarga'))s-=10;
 return Math.max(0,Math.min(100,Math.round(s)))}
const stabMult=p=>{const s=stab(p);return (s>=75?1.1:s<40?.8:1)*(p.riot>G.turn?.5:1)*(p.subj?p.subj.m==='som'?1.25:.75:1)*(p.occ?.85:1)*(p.clk>0?.6:1)*(p.tm?p.tm.reduce((a,m)=>a*(1+(m.m||0)),1):1)};
const docCost=n=>Math.round(60*(n+1)**1.45);
function cohRate(o){if(o<0||!G||!G.f[o]||!G.f[o].alive)return 0;const ps=G.planets.filter(p=>p.owner===o);
 const pop=ps.reduce((a,p)=>a+p.pop,0),pz=o===0?rivals().filter(i=>G.f[i].alive&&G.dip&&G.dip[i]&&G.dip[i].met&&G.dip[i].state==='paz').length:0;
 const up=(G.f[o].edicts||[]).reduce((a,k)=>a+(EDICTS[k]?EDICTS[k].up:0),0),ubC=ps.reduce((a,p)=>a+(p.ub||[]).reduce((b,u)=>b+(UBLD[u]&&UBLD[u].coh||0),0),0);
 return factionCohesion(o)+(2+ps.length*1.2+pop/120+pz*.8+ubC+(hasRelic(o,'corona')?3:0)+relB(o,'coh'))*(1+.08*TL(o,'bio'))*(1+governmentBonus(o,'coh'))*(1+fedB(o,'coh'))*(1+scienceBonus(o,'coh'))-up}
function canUnlockDoc(o){const f=G&&G.f[o];if(!f||!f.alive)return false;const n=(f.doc||[]).length;return n<12&&(f.coh||0)>=docCost(n)}
function canPickPerk(o,tree,idx){const f=G.f[o];if(!f)return false;const ds=f.doc||[],pk=DOCTRINES[tree].perks[idx];
 if(ds.includes(pk.k))return false;if(idx>0&&!ds.includes(DOCTRINES[tree].perks[idx-1].k))return false;return (f.coh||0)>=docCost(ds.length)}
function unlockPerk(o,tree,idx){if(!canPickPerk(o,tree,idx))return false;const f=G.f[o];if(!f.doc)f.doc=[];
 f.coh-=docCost(f.doc.length);f.doc.push(DOCTRINES[tree].perks[idx].k);return true}
const canAscend=o=>o>=0&&G&&G.f[o]&&G.f[o].alive&&!G.f[o].asc&&(G.f[o].doc||[]).length>=ASC_NEED;
function pickAsc(o,k){if(!canAscend(o)||!ASCENSIONS[k])return false;G.f[o].asc=k;return true}
function isPeaceMajority(o){if(o<0||!G||!G.f[o])return false;const others=G.f.filter(f=>f.alive&&f.id!==o);if(!others.length)return true;
 return others.filter(f=>!hostile(o,f.id)).length>=others.length/2}
const terraCost=o=>{let m=1;if(hasAsc(o,'biologica'))m*=.5;if(hasLaw('ecologia'))m*=.7;if(hasSci(o,'bio_16'))m*=.7;return{cr:Math.round(COST.terra.cr*m),ore:Math.round(COST.terra.ore*m)}};
const strCost=(o,k)=>{const c=COST[k],m=(hasDoc(o,'pro3')?.8:1)*(hasRelic(o,'forja')?.85:1);return{cr:Math.max(1,Math.round(c.cr*m)),ore:Math.round(c.ore*m)}};
const shipCost=(p,key)=>shipCostD(p,kType(key),kTpl(p.owner,key));
const shipCostD=(p,type,ds)=>{const t=T[type],o=p.owner,dc=dsgCost(ds);let k=pm(p,'ship')*(G.f[o]?.cship||1);
 if(type==='col'&&hasDoc(o,'exp2'))k*=.8;
 if(type==='col'&&RU(o)==='flota')k*=.5;
 if(t.atk&&hasDoc(o,'sup2'))k*=.85;
 if(t.atk&&hasLaw('carrera'))k*=.85;
 if(t.atk&&hasEdict(o,'armada'))k*=.85;
 if(hasRelic(o,'forja'))k*=.85;
 if(p.megaDone==='megaast')k*=.85;
 if(o===0&&G&&G.crisis&&G.crisis.after==='guerra')k*=.9;
 if((type==='cru'||type==='des'||type==='aco')&&hasLaw('desarme'))k*=1.3;
 return{cr:Math.round((t.cr+dc.cr)*k),ore:Math.round((t.ore+dc.ore)*k),cry:Math.round(((t.cry||0)+dc.cry)*k),gas:Math.round((t.gas||0)*k),mo:Math.round((t.mo||0)*k)}};
const needsTerra=(p,o=p.owner)=>!isGas(p)&&!p.wc&&(p.temp!==(p.owner===o?domR(p):RC(o)).temp||(p.feats||[]).includes('toxica'));
const canTerra=p=>p.owner>=0&&!p.terra&&needsTerra(p)&&TL(p.owner,'bio')>=TERRA_REQ&&canAfford(p,terraCost(p.owner));
let G=null,sel=null,view=null,lens='pol',cam={x:W/2,y:H/2,z:.7},visS=new Set(),inR=new Set(),pickRace=0;
const P=id=>G.planets[id];
const CB_COLS=['#56b4e9','#e69f00','#009e73','#cc79a7','#f0e442','#d55e00','#0072b2','#b8c4d8'];
const RC=o=>(o===0&&G&&G.custom)?G.custom:RACES[G.f[o].race],col=o=>o<-1?NEUT[o].col:(typeof UOPT!=='undefined'&&UOPT.cb)?CB_COLS[o%CB_COLS.length]:RC(o).col,emp=o=>o<-1?NEUT[o].emp:RC(o).emp;
const B=(o,k)=>o<0?1:(RC(o).b[k]||1)*(k==='ship'?1-governmentBonus(o,k):1+governmentBonus(o,k))*(k==='ship'?Math.max(.5,1-scienceBonus(o,k)-edictB(o,k)):1+scienceBonus(o,k)+edictB(o,k))*(k==='ship'?(1-fedB(o,k))*(1-relB(o,k)):(1+fedB(o,k))*(1+relB(o,k))),TL=(o,k)=>o<0?0:G.f[o].tech[k];
// ---------- habitantes por especie ----------
// p.mix (y s.cargo.mix en los colonos embarcados) guarda la parte de cada especie {clave:0..1}, o null si todos son de la especie del dueño.
// La clave es el índice en RACES (como texto) o 'x' para la especie propia del jugador. p.pop sigue siendo el total.
const MIX_FLOOR=.04,MIX_UNREST=12;
const spKey=o=>o===0&&G.custom?'x':String(G.f[o].race),SPR=k=>k==='x'?(G.custom||RACES[0]):RACES[k]||RACES[0];
const mixP=p=>p.mix||(p.owner>=0?{[spKey(p.owner)]:1}:{});
function normMix(m,o){const e=Object.entries(m||{}).filter(([,v])=>v>.004),t=e.reduce((a,[,v])=>a+v,0);if(!e.length||(e.length===1&&o>=0&&e[0][0]===spKey(o)))return null;return Object.fromEntries(e.map(([k,v])=>[k,v/t]))}
// mezcla de a (con na habitantes) más b (con nb)
function blendMix(a,na,b,nb){const t=na+nb,m={};if(t<=0)return {};for(const [k,v] of Object.entries(a))m[k]=(m[k]||0)+v*na/t;for(const [k,v] of Object.entries(b))m[k]=(m[k]||0)+v*nb/t;return m}
// habitantes de un planeta ordenados: {k: clave, r: especie, s: parte, n: miles}
const popsOf=p=>Object.entries(mixP(p)).map(([k,s])=>({k,r:SPR(k),s,n:p.pop*s})).sort((a,b)=>b.s-a.s);
const alienShare=p=>p.mix&&p.owner>=0?1-(p.mix[spKey(p.owner)]||0):0;
// derechos de cada especie que no es la del imperio (f.rights[clave]); unr multiplica la pérdida de estabilidad por convivencia y el resto, su producción
const RIGHTS={ciu:{n:'Ciudadanía',unr:.25,b:{grow:1.1,tax:.85},no:['ais'],d:'Viven como los tuyos: casi sin tensiones y con más hijos, pero pagan menos impuestos.'},
 res:{n:'Residencia',unr:1,b:{},no:[],d:'Trabajan y pagan como todos, sin voz en el gobierno.'},
 ser:{n:'Servidumbre',unr:2,b:{mine:1.25,fac:1.2,sci:.6,grow:.8},no:['xen','igu'],d:'Trabajo forzado en minas y fábricas. No pueden migrar, pueden provocar disturbios y ofende a los demás imperios.'}};
const RIGHT_COH=25,RIGHT_CD=10,MIG_EVERY=3;
const canRight=(o,r)=>!!RIGHTS[r]&&!RIGHTS[r].no.some(e=>(G.f[o].gov?.ethics||{})[e]);
const rightOf=(o,k)=>{if(k===spKey(o))return null;const r=G.f[o].rights&&G.f[o].rights[k];return r&&canRight(o,r)?r:'res'};
// cuánto pesa la convivencia según las convicciones: un Xenófilo la lleva mejor y un Xenófobo, peor
const xenoMult=o=>{const e=G.f[o].gov?.ethics||{};return Math.max(.3,1-.3*(e.xen||0)+.25*(e.ais||0))};
const mixUnrest=p=>{if(!p.mix||p.owner<0)return 0;const o=p.owner;let v=0;for(const k in p.mix){const r=rightOf(o,k);if(r)v+=p.mix[k]*(p.subj?1:RIGHTS[r].unr)}return v*MIX_UNREST*xenoMult(o)};
const rightCd=(o,k)=>Math.max(0,((G.f[o].rightsT||{})[k]||0)-G.turn);
function setRight(o,k,r,free){const f=G.f[o];if(!SPR(k)||k===spKey(o)||!canRight(o,r)||rightOf(o,k)===r)return false;
 if(!free&&(rightCd(o,k)>0||(f.coh||0)<RIGHT_COH))return false;if(!free)f.coh-=RIGHT_COH;const was=rightOf(o,k);
 (f.rights=f.rights||{})[k]=r;(f.rightsT=f.rightsT||{})[k]=G.turn+RIGHT_CD;
 if(o===0&&G.dip)for(const i of rivals()){if(!G.f[i].alive||!G.dip[i]?.met)continue;const own=spKey(i)===k;
  if(r==='ser')addMem(i,own?'Sometes a su especie a servidumbre':'Impones la servidumbre',own?-25:G.f[i].gov?.ethics?.xen?-12:-5);
  else if(r==='ciu'&&own)addMem(i,'Das la ciudadanía a su especie',8);else if(was==='ser'&&own)addMem(i,'Liberas a su especie de la servidumbre',8)}
 return true}
// añade n habitantes con la mezcla m a un planeta con dueño
function addPop(p,m,n){if(n<=0)return;const k=Object.keys(m);if(p.mix||k.length!==1||k[0]!==spKey(p.owner))p.mix=normMix(blendMix(p.pop>0?mixP(p):{},p.pop,m,n),p.owner);p.pop+=n}
function movePop(p,q,k,n){const m=mixP(p),a={};n=Math.min(n,(m[k]||0)*p.pop,p.pop-5);if(n<=0)return 0;
 if(p.mix){for(const j in m)a[j]=Math.max(0,(m[j]*p.pop-(j===k?n:0))/(p.pop-n));p.mix=normMix(a,p.owner)}p.pop-=n;addPop(q,{[k]:1},n);return n}
// migración: la gente deja los mundos llenos o de mal clima por otros del imperio con sitio y donde vive bien
function stepMigration(f){const o=f.id;if((G.turn+o)%MIG_EVERY||(typeof isTuto==='function'&&isTuto()))return;const ps=G.planets.filter(p=>p.owner===o&&!isGas(p));for(const p of ps)p.mg=0;
 if(f.mig===false||ps.length<2)return;const safe=ps.filter(p=>!p.gb&&!besieged(p)),full=new Map(safe.map(p=>[p,p.pop/maxPop(p)]));
 for(const p of safe)for(const k of Object.keys(mixP(p))){const r=SPR(k),n=(mixP(p)[k]||0)*p.pop;if(n<8||p.pop<30||rightOf(o,k)==='ser')continue;
  if(full.get(p)<.75&&habR(p,o,r)>=.3)continue;let best=null,bs=0;
  for(const q of safe){if(q===p||habR(q,o,r)<.45)continue;const mx=maxPopR(q,o,r);if(q.pop>mx*.6)continue;const v=(mx-q.pop)*(p.sys===q.sys?1.3:1)*(q.riot>G.turn?.3:1);if(v>bs){bs=v;best=q}}
  if(best){const d=movePop(p,best,k,Math.min(3,n*.03));p.mg-=d;best.mg+=d}}}
// refugiados de un planeta conquistado: buscan asilo en lo que queda de su imperio o en otro que no sea el invasor
function sendRefugees(p,w,old,was,pop){const n=Math.min(30,Math.round(pop*.12));if(n<4||(typeof isTuto==='function'&&isTuto()))return;
 const has=i=>G.f[i]?.alive&&G.planets.some(q=>q.owner===i&&q!==p&&!isGas(q)),top=Object.entries(was).sort((a,b)=>b[1]-a[1])[0]?.[0];if(top==null)return;
 const home=has(old)&&Math.random()<.5,L=G.f.map(f=>f.id).filter(i=>i!==w&&i!==old&&has(i)&&!hostile(i,old)&&(!G.f[i].gov?.ethics?.ais||spKey(i)===top));
 const to=home?old:L.length?L[Math.random()*L.length|0]:has(old)?old:-1;if(to<0)return;
 const q=G.planets.filter(x=>x.owner===to&&x!==p&&!isGas(x)&&!besieged(x)).sort((a,b)=>(maxPopR(b,to,SPR(top))-b.pop)-(maxPopR(a,to,SPR(top))-a.pop))[0];if(!q)return;
 if(to===0&&old!==0){if((G.stats.refT||0)>G.turn||!G.dip?.[old]?.met)return;G.stats.refT=G.turn+8;G.events.push({k:'refug',p:q.id,mx:was,sp:top,n,src:old,from:p.name});return}
 addPop(q,was,n);if(to===0)log(`${n}k evacuados de ${p.name} llegan a ${q.name}.`,'g',q.id)}
// disturbios de los siervos en planetas descontentos
function stepRights(f){if(!f.rights||f.gov?.gestalt&&!Object.values(f.rights).includes('ser'))return;for(const p of G.planets){if(p.owner!==f.id||!p.mix||p.subj||p.riot>G.turn)continue;let s=0;for(const k in p.mix)if(rightOf(f.id,k)==='ser')s+=p.mix[k];
 if(s>.25&&stab(p)<40&&Math.random()<.06*s+.02){p.riot=G.turn+5;if(f.id===0)log(`Los siervos de ${p.name} se amotinan: su producción cae a la mitad durante 5 turnos.`,'r',p.id)}}}
function rightsAI(o){const f=G.f[o],e=f.gov?.ethics||{};if(G.turn%10!==o%10||(f.coh||0)<RIGHT_COH*2)return;const want=e.ais&&(e.mil||e.aut)?'ser':e.xen||e.igu?'ciu':'res';
 for(const x of empSpecies(o))if(x.k!==spKey(o)&&x.n>=10&&canRight(o,want)&&setRight(o,x.k,want))return}
const domR=p=>p.mix?popsOf(p)[0].r:RC(p.owner);
// media de un rasgo entre los habitantes (stab se suma; el resto multiplica)
const spB=(p,k)=>{const d=ADDB.includes(k)?0:1;if(!p.mix)return RC(p.owner).b[k]||d;let v=0;const add=d===0;for(const q in p.mix){const r=add||p.subj?null:rightOf(p.owner,q);v+=p.mix[q]*(SPR(q).b[k]||d)*(r&&RIGHTS[r].b[k]||1)}return v};
// como B, pero con los rasgos de quienes viven en el planeta en vez de los de la especie del imperio
const BP=(p,k)=>p.owner<0?1:p.mix?B(p.owner,k)/(RC(p.owner).b[k]||1)*spB(p,k):B(p.owner,k);
// cada especie gana o pierde peso según lo bien que vive allí; una comunidad asentada nunca baja sola del 4 %
function stepMix(p){if(!p.mix)return;const e=Object.entries(p.mix).map(([k,s])=>[k,s,maxPopR(p,p.owner,SPR(k))*(SPR(k).b.grow||1)]),avg=e.reduce((a,x)=>a+x[1]*x[2],0)||1,m={};
 let lo=0,hi=0;for(const [k,s,w] of e){const v=s*(1+.03*Math.max(-1,Math.min(1,w/avg-1)));if(v<=MIX_FLOOR)lo+=m[k]=Math.min(s,MIX_FLOOR);else hi+=m[k]=v}
 if(hi>0)for(const k in m)if(m[k]>MIX_FLOOR)m[k]*=(1-lo)/hi;p.mix=normMix(m,p.owner)}
const empTol=o=>TL(o,'bio')*6+scienceBonus(o,'tol')+(hasAsc(o,'sintetica')?25:0)+(hasRelic(o,'corazon')?15:0),tolr=o=>tolOf(RC(o))+empTol(o);
// habitabilidad de un planeta para una especie concreta (r) dentro del imperio o; hab y maxPop hacen la media de sus habitantes
const habR=(p,o,r)=>isGas(p)?0:Math.max(p.wc?WCLS[p.wc].hab:0,r.u==='lito'&&LITHO.includes(p.ptype)?.45:0,1-Math.abs(p.temp-r.temp)/(tolOf(r)+empTol(o)));
const habM=(p,o,m)=>{let v=0;for(const k in m)v+=m[k]*habR(p,o,SPR(k));return v};
const hab=(p,o)=>p.mix&&p.owner===o?habM(p,o,p.mix):habR(p,o,RC(o));
const maxPopR=(p,o,r)=>isGas(p)?0:Math.max(10,Math.round((20+380*habR(p,o,r))*pm(p,'pop')*(B(o,'pop')/(RC(o).b.pop||1)*(r.b.pop||1))*obsM(p,OBS_POP)*(hasAsc(o,'biologica')?1.2:1)*(r.u==='flo'&&(p.ptype==='oceanico'||p.ptype==='continental')?1.1:1)));
const maxPopM=(p,o,m)=>{let v=0;for(const k in m)v+=m[k]*maxPopR(p,o,SPR(k));return Math.round(v)};
const maxPop=(p,o=p.owner)=>p.mix&&p.owner===o?maxPopM(p,o,p.mix):maxPopR(p,o,RC(o));
// especies que viven en el imperio, de más a menos habitantes: {k,r,n}
function empSpecies(o){const m={};for(const p of G.planets)if(p.owner===o)for(const x of popsOf(p))m[x.k]=(m[x.k]||0)+x.n;return Object.entries(m).map(([k,n])=>({k,r:SPR(k),n})).sort((a,b)=>b.n-a.n)}
// a quién embarca un planeta: la especie elegida (p.emb); si no, la propia del imperio si hay bastante, o todas a partes
function boardMix(p,n,any){if(!p.mix)return{n,m:mixP(p)};const own=spKey(p.owner),of=k=>Math.floor((p.mix[k]||0)*p.pop);
 if(!any&&p.emb&&of(p.emb)>=1)return{n:Math.min(n,of(p.emb)),m:{[p.emb]:1}};return of(own)>=n?{n,m:{[own]:1}}:{n,m:{...p.mix}}}
const cargoMix=s=>s.cargo.mix||{[spKey(s.owner)]:1};
const cap=p=>Math.floor((10+p.pop*.4)*obsM(p,OBS_CAP));
const capDef=p=>Math.floor((4+p.pop*.1)*pm(p,'defCap')*(hasDoc(p.owner,'sup3')?1.25:1));
const income=p=>{const o=p.owner,lm=(1+fedB(o,'cr'))*(hasLaw('librecom')?1.1:1)*(hasLaw('carrera')?.9:1)*(hasDoc(o,'pro2')?1.15:1)*(hasEdict(o,'fomento')?.85:1)*(o===0&&G&&G.crisis&&G.crisis.after==='paz'?1.15:1)*stabMult(p);
 const facM=(hasAsc(o,'sintetica')?1.2:1)*(hasEdict(o,'sobrecarga')?1.25:1);
 return (p.pop*p.tax*.008*BP(p,'tax')*pm(p,'tax')+p.fac*.5*(1+.08*TL(o,'ing'))*pm(p,'fac')*(1+governorBonus(p,'fac'))*facM)*lm+(p.megaDone==='recolector'&&p.mv!=='b'?100:0)};
const research=p=>{const o=p.owner,m=(hasDoc(o,'dis2')?1.15:1)*(hasDoc(o,'dis3')?1.12:1)*(hasAsc(o,'energetica')?1.2:1)*(hasLaw('ciencia')&&isPeaceMajority(o)?1.15:1)*(hasEdict(o,'fomento')?1.2:1)*(hasEdict(o,'armada')?.85:1)*(hasRelic(o,'orbe')?1.15:1)*(hasRelic(o,'nucleo')?1.15:1)*(hasRTech(o,'cuant')?1.15:1)*stabMult(p);
 return (p.pop*.04+p.labs+(p.ub||[]).reduce((a,u)=>a+(UBLD[u]?.rp||0),0)+(p.prim&&p.prim.st==='pro'?5:0))*BP(p,'sci')*pm(p,'sci')*m+(p.megaDone==='recolector'&&p.mv==='b'?55:0)};
const mineRate=p=>p.mines*BP(p,'mine')*(1+.12*TL(p.owner,'ing'))*pm(p,'mine')*(hasDoc(p.owner,'pro1')?1.2:1)*(hasAsc(p.owner,'sintetica')?1.2:1)*(hasEdict(p.owner,'sobrecarga')?1.25:1)*(hasRTech(p.owner,'hipermin')?1.2:1)*stabMult(p);
const growth=p=>{const o=p.owner,g=.06-p.tax*.004;return g>0?g*BP(p,'grow')*(1+.08*TL(o,'bio'))*pm(p,'grow')*(hasDoc(o,'exp1')?1.15:1)*(hasAsc(o,'biologica')?1.25:1)*(hasLaw('ecologia')?1.1:1)*(hasEdict(o,'marcial')?.9:1)*(hasRelic(o,'corazon')?1.15:1):g};
const unl=(o,key)=>{const k=kType(key);return !!T[k]&&!T[k].npc&&!T[k].fixed&&!T[k].special&&Object.entries(T[k].req||{}).every(([b,l])=>TL(o,b)>=l)&&dsgReqOk(o,kTpl(o,key))};
const reqTxt=k=>Object.entries(T[k].req||{}).map(([b,l])=>TECH[b].n+' '+l).join(' y ');
function st(type,o,lv,ds){const t=T[type],dm=dsgMods(ds)||{atk:1,hp:1,spd:1,scan:1},fi=lv?(lv.fis??lv.arm??0):TL(o,'fis'),ig=lv?(lv.ing??lv.def??0):TL(o,'ing');
 const spdM=(!t.atk&&hasDoc(o,'exp2')?1.25:1)*(t.atk&&hasDoc(o,'exp3')?1.15:1)*(hasAsc(o,'energetica')?1.2:1)*(hasRelic(o,'baliza')?1.15:1)*(hasRTech(o,'antimat')?1.2:1);
 const atkM=(hasDoc(o,'sup1')?1.15:1)*(hasAsc(o,'energetica')?1.2:1)*(hasLaw('carrera')?1.1:1)*(hasEdict(o,'armada')?1.15:1)*(hasRelic(o,'nucleo')?1.15:1)*(hasRTech(o,'plasma')?1.15:1)*(o===0&&G&&G.crisis&&G.crisis.after==='guerra'?1.12:1);
 const hpM=(hasRTech(o,'escudo0')?1.15:1);
 const scanM=(hasDoc(o,'dis1')?1.25:1)*(hasAsc(o,'energetica')?1.3:1)*(hasRelic(o,'baliza')?1.35:1);
 return{spd:Math.round(t.spd*B(o,'spd')*(1+.09*fi)*spdM*dm.spd),atk:Math.round(t.atk*B(o,'atk')*(1+.12*fi)*atkM*dm.atk),hp:Math.round(t.hp*(1+.12*ig)*B(o,'hp')*hpM*dm.hp),scan:Math.round(t.scan*B(o,'scan')*scanM*dm.scan)}}
const shSt=s=>T[s.type].fixed?staSt(s):st(s.type,s.owner,s.lv,s.ds);
/* ---------- estaciones orbitales: una «nave» fija con nivel (slv) y módulos (mods) ---------- */
const STAMOD={bat:{n:'Baterías',d:'+120 % ataque y +50 % casco.'},mue:{n:'Muelle',d:'Repara un 25 % por turno a tus naves en órbita.'},rad:{n:'Radar',d:'+150 de alcance de sensores.'},col:{n:'Colector',d:'Solo en gigantes gaseosos: extrae +5 de cristal por turno de la atmósfera.'},lon:{n:'Lonja',d:'Centro comercial: recoge el comercio de los planetas cercanos (lente Comercio).'},neu:{n:'Detector de neutrinos',tec:'fis_19',d:'+5 de ciencia por turno y por nivel de la estación.'},pro:{n:'Proyector de escudos',tec:'ing_14',d:'+60 % de casco de la estación y +30 % de guarnición en su planeta.'}},NEU_SCI=5;
const STA_UP=[null,{cr:180,ore:100},{cr:260,ore:130,req:['ing',2]},{cr:400,ore:200,cry:40,req:['ing',4]}],STA_MOD={cr:120,ore:60};
function staSt(s){const b=st('est',s.owner,s.lv),L=s.slv||1,m=s.mods||[];
 return Object.assign({},b,{hp:Math.round(b.hp*L*(m.includes('bat')?1.5:1)*(m.includes('pro')?1.6:1)),atk:Math.round(b.atk*L*(m.includes('bat')?2.2:1)),scan:b.scan+(m.includes('rad')?150:0),spd:0})}
const isSta=s=>!!T[s.type].fixed;
const staAt=p=>G.ships.find(s=>s.at===p.id&&isSta(s));
const staCount=o=>G.ships.filter(s=>s.owner===o&&isSta(s)).length;
const maxSta=o=>2+Math.floor(G.planets.filter(p=>p.owner===o).length/4);
// en un sistema sin colonizar no hay mineral: se paga todo en créditos
const staPay=(p,o,c)=>p.owner===o?{cr:c.cr,ore:c.ore,cry:c.cry||0}:{cr:Math.round(c.cr+c.ore*1.5),ore:0,cry:c.cry||0};
const payable=(p,o,c)=>G.f[o].cr>=c.cr&&(!c.ore||p.ore>=c.ore)&&(G.f[o].cry||0)>=(c.cry||0);
function staWhy(p,o){if(staAt(p))return 'Ya hay una estación';if(p.owner>=0&&p.owner!==o)return 'Planeta ajeno';{const so=sysOwner(p);if(so>=0&&so!==o)return 'Sistema ajeno'}
 if(p.owner<0&&!G.ships.some(s=>s.at===p.id&&s.owner===o&&!isSta(s)))return 'Necesitas una nave en órbita';
 if(G.ships.some(s=>s.at===p.id&&T[s.type].atk>0&&hostile(o,s.owner)))return 'Hay enemigos en órbita';
 if(staCount(o)>=maxSta(o))return `Límite de estaciones (${maxSta(o)})`;
 if(!payable(p,o,staPay(p,o,STA_UP[1])))return 'Faltan recursos';return ''}
const canSta=(p,o)=>!staWhy(p,o);
function pay(p,o,c){G.f[o].cr-=c.cr;if(c.ore)p.ore-=c.ore;if(c.cry)G.f[o].cry-=c.cry}
function fitSta(s){const old=s.mhp,n=shSt(s).hp;s.mhp=n;s.hp=Math.min(n,s.hp+Math.max(0,n-old))}
function buildSta(p,o){if(!canSta(p,o))return null;pay(p,o,staPay(p,o,STA_UP[1]));const s=addShip(o,'est',p);s.slv=1;s.mods=[];s.name='Estación '+p.name;s.mhp=s.hp=shSt(s).hp;expelFrom(p,o);return s}
function staUpWhy(s){const L=s.slv||1,n=STA_UP[L+1],p=P(s.at);if(!n)return 'Nivel máximo';if(n.req&&TL(s.owner,n.req[0])<n.req[1])return `Requiere ${TECH[n.req[0]].n} ${n.req[1]}`;if(!payable(p,s.owner,staPay(p,s.owner,n)))return 'Faltan recursos';return ''}
function upSta(s){if(staUpWhy(s))return false;const p=P(s.at);pay(p,s.owner,staPay(p,s.owner,STA_UP[s.slv+1]));s.slv++;fitSta(s);return true}
function modWhy(s,k){const p=P(s.at);if(k==='col'&&!gasBody(p))return 'Solo en gigantes gaseosos';if(STAMOD[k].tec&&!hasSci(s.owner,STAMOD[k].tec))return 'Requiere '+SCI_CARDS[STAMOD[k].tec].n;if(s.mods.includes(k))return 'Ya instalado';if(s.mods.length>=s.slv)return 'Sin huecos: mejora la estación';if(!payable(p,s.owner,staPay(p,s.owner,STA_MOD)))return 'Faltan recursos';return ''}
function addMod(s,k){if(!STAMOD[k]||modWhy(s,k))return false;const p=P(s.at);pay(p,s.owner,staPay(p,s.owner,STA_MOD));s.mods.push(k);fitSta(s);return true}
// Posturas de flota, veteranía, almirantes y tropas
const POSTS={agr:{n:'Agresiva',d:'Combate con normalidad.'},def:{n:'Defensiva',d:'−20 % de daño recibido y −10 % de ataque.'},eva:{n:'Evasiva',d:'Se retira a tu planeta más cercano si el enemigo es claramente más fuerte.'},ase:{n:'Asedio',d:'En órbita de un planeta enemigo sin naves que lo defiendan: −50 % de producción, la población baja y se pierden edificios.'}};
const RANKS=[{n:'Novata',atk:1,tk:1},{n:'Veterana',atk:1.1,tk:.95},{n:'Élite',atk:1.2,tk:.88}];
const rankOf=s=>(s.xp||0)>=8?2:(s.xp||0)>=3?1:0;
const ADMT={ofe:{n:'Ofensivo',d:'+15 % de ataque a las naves que lo acompañan.'},ten:{n:'Tenaz',d:'−15 % de daño recibido por las naves que lo acompañan.'},log:{n:'Logístico',d:'Las naves que lo acompañan reparan un 10 % por turno aunque estén lejos de casa.'}};
const ADMN=['Ilsa Varn','Doran Kett','Mira Sol','Tavek Oru','Nessa Quill','Bren Halor','Yara Tenn','Odo Fasse','Lio Marek','Seren Vaul','Kael Dross','Ana Rhee','Juno Basq','Teo Varga','Rasha Ilm','Corvin Hale'];
const ADMCOST=150;
const maxAdm=o=>1+Math.floor(G.planets.filter(p=>p.owner===o).length/6);
const admCount=o=>G.ships.filter(s=>s.owner===o&&s.adm).length;
const canAdm=s=>!!s&&s.owner>=0&&T[s.type].atk>0&&!T[s.type].fixed&&!s.adm&&G.f[s.owner].cr>=ADMCOST&&admCount(s.owner)<maxAdm(s.owner);
function recruitAdm(s,t){if(!canAdm(s)||!ADMT[t])return false;G.f[s.owner].cr-=ADMCOST;const used=new Set(G.ships.filter(x=>x.adm).map(x=>x.adm.n));
 s.adm={n:ADMN.find(x=>!used.has(x))||'Almirante '+G.nid,t,v:0};return true}
const shipAtk=(s,a)=>shSt(s).atk*RANKS[rankOf(s)].atk*(s.post==='def'?.9:1)*(a&&a.t==='ofe'?1.15:1);
const dmgTaken=(s,a)=>RANKS[rankOf(s)].tk*(s.post==='def'?.8:1)*(a&&a.t==='ten'?.85:1);
const besieged=p=>p.owner>=0&&G.ships.some(s=>s.at===p.id&&s.post==='ase'&&T[s.type].atk>0&&hostile(s.owner,p.owner))&&!G.ships.some(s=>s.at===p.id&&s.owner===p.owner&&T[s.type].atk>0);
// ---------- invasión planetaria: guarnición, bombardeo, desembarco y combate terrestre ----------
// cada planeta poblado tiene una guarnición (p.gar) que crece con la población y las defensas; el asedio la desgasta.
// para conquistarlo hay que destruir sus defensas orbitales, controlar la órbita y desembarcar transportes de tropas:
// el combate terrestre (p.gb) dura varios turnos hasta que cae la guarnición o los invasores.
const ARMY=25,GAR_FORT=1.25;
const armyStr=o=>Math.round(ARMY*(1+.08*TL(o,'fis'))*B(o,'atk'));
const garMax=p=>p.owner<0?0:Math.round((8+p.pop/6+p.def*2)*(1+.08*TL(p.owner,'ing'))*BP(p,'def')*(hasLaw('defensa')?1.25:1)*(hasEdict(p.owner,'marcial')?1.2:1)*ubMul(p,'gar')*(hasSci(p.owner,'ing_24')?1.25:1)*(staAt(p)?.mods?.includes('pro')?1.3:1)*(p.leg?1.4:1));
const garOf=p=>p.owner<0?0:Math.round(p.gar??garMax(p));
// transportes de tropas necesarios (con margen) para tomar un planeta poblado; 0 en colonias diminutas
const troopsNeed=(p,o)=>p.pop<25?0:Math.max(1,Math.ceil((p.owner>=0?garOf(p):8+p.pop/6)*1.45/(o!=null&&o>=0?armyStr(o):ARMY)));
const troopsAt=(p,o)=>G.ships.filter(s=>s.at===p.id&&s.owner===o&&T[s.type].troop&&!LEGT[s.type]&&(s.dest==null||s.dest===p.id));
// unidades legendarias que bajan con las tropas (f: transportes a los que equivalen, k: su unidad en desembarco.js). No se gastan: vuelven a órbita si se gana
// y se pierden si caen. s.noland las deja en órbita; p.leg es la que guarda un planeta rival (+40 % de guarnición)
const LEGT={tit:{f:3,k:'col'},vil:{f:2,k:'cae'}};
const legsIn=(p,o)=>G.ships.filter(s=>s.at===p.id&&s.owner===o&&LEGT[s.type]&&(s.dest==null||s.dest===p.id)),legAt=(p,o)=>legsIn(p,o).filter(s=>!s.noland&&s.hp>=s.mhp*.3);
const legStr=s=>Math.round(LEGT[s.type].f*armyStr(s.owner)*Math.min(1,s.hp/s.mhp)),landStr=(p,o)=>troopsAt(p,o).length*armyStr(o)+legAt(p,o).reduce((a,s)=>a+legStr(s),0);
// fin del combate para las legendarias: vuelven a órbita con la vida que les quede o se pierden. Devuelve la fuerza que se llevan
function legBack(p,ok){const gb=p.gb,l=gb&&gb.leg;if(!l)return 0;let f=0;const k=Math.min(1,gb.str/Math.max(1,gb.s0??gb.a0));gb.leg=null;
 for(const e of l){if(!ok||e.q===0){if(gb.o===0){log(`${e.s.name} cae en combate en ${p.name}.`,'r',p.id);moment(`Pierdes ${e.s.name} en ${p.name}.`,'r')}continue}
  const q=(e.q??1)*k;f+=e.f*q;e.s.hp=Math.max(e.s.mhp*.1,e.s.hp*q);G.ships.push(Object.assign(e.s,{at:p.id,sys:p.sys,x:p.x,y:p.y,dest:null,goal:null}))}return f}
const invOdds=(a,d)=>a>=d*1.6?'victoria segura':a>=d*1.25?'favorable':a>=d*.9?'igualada':'desfavorable';
// por qué no se puede desembarcar todavía ('' si se puede)
function landWhy(p,o){if(p.owner<0||!hostile(o,p.owner))return 'paz';if(p.pop<25)return 'vacio';if(p.gb&&p.gb.o!==o)return 'otro';
 if(p.def>=1)return 'def';if(G.ships.some(s=>s.at===p.id&&s.owner===p.owner&&T[s.type].atk>0))return 'flota';if(!troopsAt(p,o).length&&!legAt(p,o).length)return 'tropas';return ''}
function conquerPlanet(p,w,quiet){const old=p.owner,was=mixP(p),pop0=p.pop;OWNV++;if(p.gb&&p.gb.leg)legBack(p,1);
 if(p.leg){if(w===0){log(`Derrotas a ${p.leg==='tit'?'los Titanes':'los Viltrumitas'} que guardaban ${p.name}.`,'g',p.id);moment(`Derrotas a ${p.leg==='tit'?'los Titanes':'los Viltrumitas'} en ${p.name}.`,'g')}p.leg=null}
 const gOn=w===0&&!!(G.f[0]&&G.f[0].govNew);
 if(w>=0&&RU(w)==='guer'){const loot=Math.round(p.pop*2.5+p.ore*.5);G.f[w].cr+=loot;p.ore*=.5;if(w===0)log(`Botín de guerra en ${p.name}: +${loot} créditos.`,'g',p.id)}
 p.mis=w>=0&&RU(w)==='mis'?G.turn+25:0;
 p.subj=w>=0&&old>=0&&G.f[w]?.gov?.authority==='sup'&&(was[spKey(w)]||0)<.5?{m:'som',t:G.turn}:null;p.riot=0;
 Object.assign(p,{owner:w,pop:Math.max(5,p.pop*.5),mines:Math.floor(p.mines*.6),fac:Math.floor(p.fac*.6),labs:Math.floor(p.labs*.5),def:0,occ:w>=0&&old>=0&&!(p.occ&&p.occ.f===w)?{f:old,t:G.turn}:null,tax:10,spec:gOn?autoSpecFor(p):null,gov:gOn,govLast:gOn?'Gobernador asignado':'',terra:false,exc:null,mega:typeof megaLoot==='function'?megaLoot(p,w):null,queue:[],lastShip:null,gb:null,mix:normMix(was,w),emb:null,tm:null});
 expelFrom(p,w);if(w===0&&old>0&&typeof remWorld==='function')remWorld(old,p);if(w>=0&&old>=0){G.f[old].hit={o:w,t:G.turn};addWx(old,5+20*pop0/Math.max(1,pop0+G.planets.reduce((a,q)=>a+(q.owner===old?q.pop:0),0)));addWx(w,-3)}
 if(w===0){G.stats.conq++;moment(`Conquistas ${p.name}${old>0&&G.dip[old].met?', que era de '+empA(old):''}.`,'g')}else if(old===0)moment(`${NameOf(w)} te ${vb(w,'arrebata','arrebatan')} ${p.name}.`,'r');
 if(!quiet&&(w===0||old===0||inR.has(p.id)))log(`${NameOf(w)} ${vb(w,'conquista','conquistan')} ${p.name}, que era de ${nameOf(old)}.`,w===0?'g':old===0?'r':'',p.id);
 if(!quiet&&w===0&&p.mix)log(`${p.name} conserva a sus habitantes: ${popsOf(p).slice(0,3).map(x=>x.r.n+' '+Math.round(x.s*100)+' %').join(' · ')}.`,'',p.id);
 if(w>=0&&old>=0&&!quiet)sendRefugees(p,w,old,was,pop0);
 return{from:old,to:w}}
function landTroops(p,o){if(landWhy(p,o))return false;const ts=troopsAt(p,o),lg=legAt(p,o).map(s=>({s,f:legStr(s)})),str=landStr(p,o),u=new Set([...ts,...lg.map(e=>e.s)].map(s=>s.id));
 G.ships=G.ships.filter(s=>!u.has(s.id));if(p.gar==null)p.gar=garMax(p);
 if(p.gb&&p.gb.o===o){p.gb.str+=str;p.gb.a0+=str;if(p.gb.s0!=null)p.gb.s0+=str}else p.gb={o,str,a0:str,d0:p.gar,t:G.turn,r:0};
 if(lg.length)p.gb.leg=[...(p.gb.leg||[]),...lg];
 if(o===0)log(`Tus tropas desembarcan en ${p.name}: fuerza ${str} contra una guarnición de ${Math.round(p.gar)} (${invOdds(p.gb.str,p.gar*GAR_FORT)}).`,'g',p.id);
 else if(p.owner===0){log(`¡${EmpA(o)} ${vb(o,'desembarca','desembarcan')} tropas en ${p.name}! Fuerza ${str} contra tu guarnición de ${Math.round(p.gar)}.`,'r',p.id);moment(`${EmpA(o)} ${vb(o,'invade','invaden')} ${p.name}.`,'r')}
 else if(inR.has(p.id))log(`${NameOf(o)} ${vb(o,'desembarca','desembarcan')} tropas en ${p.name}.`,'',p.id);
 return true}
// tus transportes en órbita de un planeta propio se suman a su guarnición
function reinforce(p){const ts=troopsAt(p,p.owner);if(p.owner<0||!ts.length)return false;const u=new Set(ts.map(s=>s.id));
 if(p.gar==null)p.gar=garMax(p);p.gar=Math.min(garMax(p)*2+ts.length*armyStr(p.owner),p.gar+ts.length*armyStr(p.owner));G.ships=G.ships.filter(s=>!u.has(s.id));
 if(p.owner===0)log(`${ts.length>1?ts.length+' transportes refuerzan':'Un transporte refuerza'} la guarnición de ${p.name} (${Math.round(p.gar)}).`,'g',p.id);return true}
// final del combate terrestre: cae la guarnición o caen los invasores (también lo usa desembarco.js)
function groundWin(p){const {o:w,r}=p.gb,left=Math.max(1,p.gb.str-legBack(p,1));conquerPlanet(p,w);p.gar=Math.min(garMax(p),left);
 if(w===0)log(`¡${p.name} es tuyo! La guarnición se rinde tras ${r} turno${r>1?'s':''} de combate terrestre.`,'g',p.id)}
function groundLose(p){const o=p.gb.o;legBack(p,0);p.gb=null;
 if(o===0){log(`La invasión de ${p.name} fracasa: tus tropas han sido aniquiladas. Guarnición restante: ${Math.round(p.gar)}.`,'r',p.id);moment(`Fracasa tu invasión de ${p.name}.`,'r')}
 else if(p.owner===0){log(`¡Rechazas la invasión de ${empA(o)} en ${p.name}!`,'g',p.id);moment(`Rechazas la invasión de ${p.name}.`,'g')}}
function stepGround(){
 // la IA desembarca cuando sus tropas en órbita superan la guarnición, y refuerza sus planetas invadidos
 for(const p of G.planets){if(p.owner<0)continue;
  for(const o of [...new Set(G.ships.filter(s=>s.at===p.id&&isBot(s.owner)&&T[s.type].troop).map(s=>s.owner))]){
   if(o===p.owner){if(p.gb)reinforce(p);continue}
   if(landWhy(p,o))continue;const str=troopsAt(p,o).length*armyStr(o);if((p.gb&&p.gb.o===o)||str>=garOf(p)*GAR_FORT*1.15)landTroops(p,o)}}
 for(const p of G.planets){
  if(p.owner<0){legBack(p,1);p.gar=null;p.gb=null;continue}
  const mx=garMax(p);if(p.gar==null)p.gar=mx;const gb=p.gb;
  if(gb&&(!G.f[gb.o]||!G.f[gb.o].alive||!hostile(gb.o,p.owner))){if(gb.o===0||p.owner===0)log(`Cesan los combates en ${p.name}: las tropas invasoras se retiran.`,'',p.id);legBack(p,1);p.gb=null}
  else if(gb){gb.r++;
   const dA=Math.max(2,gb.str*rnd(.3,.45)),dD=Math.max(1,p.gar*rnd(.3,.45)*GAR_FORT);
   p.gar=Math.max(0,p.gar-dA);gb.str=Math.max(0,gb.str-dD);p.pop=Math.max(5,p.pop*.96);
   const me=gb.o===0||p.owner===0;
   if(p.gar<=.5)groundWin(p);
   else if(gb.str<=.5)groundLose(p);
   else if(me)log(`Combate terrestre en ${p.name}: ${gb.o===0?'tus tropas':'invasores'} ${Math.round(gb.str)} · guarnición ${Math.round(p.gar)}.`,gb.o===0?'':'r',p.id)}
  else if(besieged(p)){const bomb=G.ships.filter(s=>s.at===p.id&&s.post==='ase'&&T[s.type].atk>0&&hostile(s.owner,p.owner)).reduce((a,s)=>a+shSt(s).atk,0);p.gar=Math.max(0,p.gar-Math.max(1,bomb*.05))}
  else p.gar=Math.min(Math.max(mx,p.gar),p.gar+mx*.1);
  if(p.gar>mx*2+60)p.gar=mx*2+60}}
function upgradeDiff(s){const lv=s.lv;if(!lv)return 0;const o=s.owner;return Math.max(0,TL(o,'fis')-(lv.fis||0))+Math.max(0,TL(o,'ing')-(lv.ing||0))+(dsOld(s)&&dsgReqOk(o,tplOf(o,s.ds.tid))?1:0)}
function upgradeCost(s,p){const d=upgradeDiff(s);if(!d)return null;const pl=p||(s.at!=null?P(s.at):null),c=pl?shipCost(pl,s.type):T[s.type],k=Math.min(.75,d*.12)*(hasSci(s.owner,'ing_22')?.5:1);return{cr:Math.max(10,Math.round(c.cr*k)),ore:Math.max(5,Math.round(c.ore*k)),d}}
function upgradeShip(s,p){if(!p||p.owner!==s.owner||!p.yard||s.at!==p.id)return false;const c=upgradeCost(s,p);if(!c||!canAfford(p,c))return false;G.f[s.owner].cr-=c.cr;p.ore-=c.ore;const oldM=s.mhp;s.lv={fis:TL(s.owner,'fis'),ing:TL(s.owner,'ing')};if(dsOld(s)){const t=tplOf(s.owner,s.ds.tid);s.ds=snapDs(t);s.name=s.name.replace(/^.*?(\s\d+)$/,t.n+'$1')}const nm=shSt(s).hp;s.mhp=nm;s.hp=Math.min(nm,s.hp+Math.max(0,nm-oldM));return true}
let RNG=Math.random;
const rnd=(a,b)=>a+RNG()*(b-a);
function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}let a=h>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const newSeed=()=>Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join('');
const fmt=n=>Math.floor(n).toLocaleString('es-ES');
const dst=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const climate=t=>t<20?'Helado':t<40?'Frío':t<=60?'Templado':t<=80?'Cálido':'Abrasador';
const nearest=(o,list,extra)=>{let b=null,bs=1e9;for(const q of list){const s=dst(o,q)+(extra?extra(q):0);if(s<bs){bs=s;b=q}}return b};
const rpOf=o=>Object.values(scienceProduction(o)).reduce((a,v)=>a+v,0);

function emblem(i,s=56){const c=RACES[i].col,sw=`fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"`;
 const g=[`<circle cx="28" cy="28" r="22" ${sw}/><path d="M28 10l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="${c}"/>`,
 `<path d="M28 6L50 46H6z" ${sw}/><path d="M28 22l9 17H19z" fill="${c}"/>`,
 `<path d="M28 5l20 11.5v23L28 51 8 39.5v-23z" ${sw}/><path d="M28 18l9 5v10l-9 5-9-5V23z" fill="${c}"/>`,
 `<circle cx="28" cy="28" r="10" fill="${c}"/>`+Array.from({length:8},(_,k)=>{const a=k*Math.PI/4;return `<line x1="${28+Math.cos(a)*15}" y1="${28+Math.sin(a)*15}" x2="${28+Math.cos(a)*24}" y2="${28+Math.sin(a)*24}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`}).join(''),
 `<path d="M28 4l16 24-16 24-16-24z" ${sw}/><path d="M28 4v48M12 28h32" stroke="${c}" stroke-width="2"/><path d="M28 16l8 12-8 12-8-12z" fill="${c}"/>`,
 `<path d="M10 14l18 11 18-11M10 26l18 11 18-11M10 38l18 11 18-11" ${sw} stroke-width="4" stroke-linecap="round"/>`,
 `<path d="M28 18c-6-4-13-5-18-4v26c5-1 12 0 18 4 6-4 13-5 18-4V14c-5-1-12 0-18 4z" ${sw}/><path d="M28 18v26" stroke="${c}" stroke-width="2"/>`+[-60,-30,0,30,60].map(a=>{const r=a*Math.PI/180;return `<line x1="${28+Math.sin(r)*12}" y1="${12-Math.cos(r)*4}" x2="${28+Math.sin(r)*16}" y2="${8-Math.cos(r)*6}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`}).join(''),
 `<path d="M6 22c5-6 10-6 15 0s10 6 15 0 10-6 14 0M6 34c5-6 10-6 15 0s10 6 15 0 10-6 14 0" ${sw} stroke-linecap="round"/><circle cx="28" cy="44" r="4" fill="${c}"/>`,
 `<path d="M14 10h28l8 18-8 18H14L6 28z" ${sw}/><path d="M22 18l8 9-5 9 7 6" ${sw} stroke-width="2.5"/>`,
 `<path d="M5 28c7-11 15-16 23-16s16 5 23 16c-7 11-15 16-23 16S12 39 5 28z" ${sw}/><circle cx="28" cy="28" r="7" fill="${c}"/>`,
 `<path d="M8 40l20-26 20 26-20-9z" ${sw}/><path d="M18 46l10-12 10 12" ${sw} stroke-width="2.5"/>`,
 `<path d="M10 30c0-11 8-18 18-18s18 7 18 18z" ${sw}/><path d="M24 30v16h8V30" ${sw}/><circle cx="19" cy="23" r="2.5" fill="${c}"/><circle cx="30" cy="19" r="2.5" fill="${c}"/><circle cx="37" cy="25" r="2.5" fill="${c}"/>`];
 return `<svg width="${s}" height="${s}" viewBox="0 0 56 56" aria-hidden="true">${g[i]}</svg>`}

/* ---------- opciones de partida ---------- */
const SIZES={s:{n:'Pequeña',pl:30,ns:15,w:860,h:620},m:{n:'Media',pl:54,ns:27,w:1120,h:800},l:{n:'Grande',pl:90,ns:45,w:1440,h:1040},xl:{n:'Enorme',pl:150,ns:75,w:1860,h:1340}};
const SHAPES={disco:'Disco',espiral:'Espiral',anillo:'Anillo',cumulos:'Cúmulos'};
const DIFF={facil:{n:'Fácil',d:'Los rivales ingresan e investigan un 25 % menos.',inc:.75,sci:.75,cr:300},
 normal:{n:'Normal',d:'Los rivales juegan con tus mismas reglas.',inc:1,sci:1,cr:450},
 dificil:{n:'Difícil',d:'Los rivales ingresan un 18 % más e investigan un 15 % más.',inc:1.18,sci:1.15,cr:550},
 brutal:{n:'Brutal',d:'Los rivales ingresan un 50 % más, investigan un 45 % más y empiezan con más créditos.',inc:1.5,sci:1.45,cr:800}};
const LANES_OPT={libre:'Espacio libre',rutas:'Rutas estelares'};
const CRISIS_OPT={on:'Activa',off:'Desactivada'};
const LEGEND_OPT={off:'Desactivados',on:'Activos'};
const IRON_OPT={off:'Normal',on:'Modo hierro'};
const SCENARIOS={
 guerra:{n:'Galaxia en guerra',col:'#ff6b5b',d:'Todos los imperios se conocen y están en guerra abierta desde el turno 1. Empiezas con flota de choque, Física 1 y +350 cr. Solo victorias militares.',
  o:{size:'m',rivals:4,diff:'normal',crisis:'off',vic:{conq:true,score:false}}},
 bastion:{n:'Último bastión',col:'#f4c14e',d:'La Crisis Galáctica irrumpe en el turno 12. Empiezas con tu capital fortificada (Escudo planetario), Ingeniería 2, 2 cruceros, 2 fragatas y +500 cr.',
  o:{size:'m',rivals:3,diff:'dificil',crisis:'on',vic:{conq:true,score:true}}},
 carrera:{n:'Carrera científica',col:'#a68bff',d:'Todos empiezan con Ciencia nivel 3, Centro de investigación y +600 cr. Compite por liderar la puntuación en el turno 120.',
  o:{size:'m',rivals:4,diff:'normal',crisis:'off',limit:120,vic:{conq:true,score:true}}}};
// solo dos formas de ganar: conquista (siempre) y puntos al llegar al límite de turnos (opcional)
const DEFVIC={conq:true,score:true};
const normVic=v=>({conq:true,score:!v||v.score!==false});
const DEFOPT={size:'m',shape:'disco',lanes:'rutas',crisis:'on',legend:'off',iron:'off',scen:'',rivals:3,diff:'normal',seed:'',limit:200,vic:DEFVIC};
const isIron=()=>!!(G&&G.opt&&G.opt.iron==='on');
/* ---------- sistemas estelares: cada estrella tiene de 1 a 4 cuerpos en órbita ---------- */
// heat: temperatura de la órbita interior; con el reparto de clases las temperaturas salen casi uniformes de 0 a 100
const STARS={amarilla:{n:'Enana amarilla',c:'#ffe39a',heat:62,r:1,w:.22},naranja:{n:'Enana naranja',c:'#ffb877',heat:44,r:.9,w:.2},roja:{n:'Enana roja',c:'#ff8466',heat:24,r:.78,w:.22},blanca:{n:'Estrella blanca',c:'#eef3ff',heat:80,r:1.1,w:.2},azul:{n:'Gigante azul',c:'#9cc2ff',heat:96,r:1.35,w:.16}};
const ROMAN=['I','II','III','IV','V','VI'];
// radios en unidades del mapa: primera órbita, separación entre órbitas y anillo de los puntos de salto
// SLK: velocidad dentro de un sistema respecto a la de hiperespacio
const ORB0=9,ORBD=5.7,RJ=30,SLK=.5;
const SY=id=>G.sys[id];
const shSys=s=>s.at!=null&&P(s.at)?P(s.at).sys:s.sys;
const sysKnown=sid=>SY(sid).pl.some(id=>G.known[id]||P(id).owner===0);
const inInterior=(sid,x,y)=>{const S=SY(sid);return Math.hypot(S.x-x,S.y-y)<=RJ+1};
const wormOf=sid=>{if(!G||!G.worms||sid==null)return null;for(const [a,b] of G.worms){if(a===sid)return b;if(b===sid)return a}return null};
const wormPair=pid=>{const p=P(pid),w=p?wormOf(p.sys):null;return w==null?null:SY(w).pl[0]};
const isLanes=()=>!!(G&&G.opt&&G.opt.lanes==='rutas'&&G.lanes&&G.lanes.length);
function jumpPt(a,b){const A=SY(a),B=SY(b),dx=B.x-A.x,dy=B.y-A.y,l=Math.hypot(dx,dy);return l?{x:A.x+dx/l*RJ,y:A.y+dy/l*RJ}:{x:A.x+RJ,y:A.y}}
function wormPt(a){const A=SY(a),an=A.wa||0;return{x:A.x+Math.cos(an)*RJ*.62,y:A.y+Math.sin(an)*RJ*.62}}
// dueño de cada sistema: el del planeta más poblado; si no hay colonias, el de su estación
let sownC={k:null,v:null},OWNV=0;
function sysOwnS(sid){if(sid==null||!G.sys)return -1;const k=G.turn+'|'+OWNV+'|'+G.ships.length+'|'+G.sys.length;
 if(sownC.k!==k){const n=G.sys.length,v=new Array(n).fill(-1),bp=new Array(n).fill(-1),st=new Array(n).fill(-1);
  for(const p of G.planets)if(p.owner>=0&&p.pop>bp[p.sys]){bp[p.sys]=p.pop;v[p.sys]=p.owner}
  for(const s of G.ships)if(T[s.type].fixed&&s.owner>=0&&s.at!=null){const q=P(s.at).sys;if(st[q]<0)st[q]=s.owner}
  for(let i=0;i<n;i++)if(v[i]<0)v[i]=st[i];sownC={k,v}}
 return sownC.v[sid]}
const sysHas=(sid,o)=>SY(sid).pl.some(id=>P(id).owner===o);
function genLanes(planets){
 const n=planets.length,inT=new Uint8Array(n),edges=[],deg=new Uint8Array(n),has=new Set();
 const add=(a,b)=>{const k=a<b?a+'-'+b:b+'-'+a;if(a===b||has.has(k))return;has.add(k);edges.push([Math.min(a,b),Math.max(a,b)]);deg[a]++;deg[b]++};
 inT[0]=1;
 for(let step=1;step<n;step++){let ba=-1,bb=-1,bd=1e18;
  for(let i=0;i<n;i++)if(inT[i])for(let j=0;j<n;j++)if(!inT[j]){const d=dst(planets[i],planets[j]);if(d<bd){bd=d;ba=i;bb=j}}
  if(bb<0)break;inT[bb]=1;add(ba,bb)}
 const avg=Math.sqrt(W*H/n),lim=avg*1.45;
 const cand=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const d=dst(planets[i],planets[j]);if(d<lim&&!has.has(i+'-'+j))cand.push([d,i,j])}
 cand.sort((a,b)=>a[0]-b[0]);
 for(const [,a,b] of cand)if(deg[a]<4&&deg[b]<4&&edges.length<Math.round(n*1.55))add(a,b);
 return edges}
function sysOwner(p){return p?sysOwnS(p.sys):-1}
function allied(a,b){if(a<0||b<0||a===b)return false;
 if(a===0)return !!(G.dip&&G.dip[b]&&(G.dip[b].ally||G.dip[b].vas));
 if(b===0)return !!(G.dip&&G.dip[a]&&(G.dip[a].ally||G.dip[a].vas));
 return !!(typeof getAid==='function'&&getAid(a,b)&&getAid(a,b).state==='ali')}
function openBorder(a,b){if(allied(a,b))return true;
 if(a===0&&b>0)return !!(G.dip&&G.dip[b]&&(G.dip[b].open||G.dip[b].def));
 if(b===0&&a>0)return !!(G.dip&&G.dip[a]&&(G.dip[a].open||G.dip[a].def));
 return false}
// las fronteras son por sistema: entrar exige que sea libre, propio, de un aliado/con fronteras abiertas o de un enemigo en guerra
function canEnterS(o,sid){if(o==null||sid==null)return true;if(o===0&&!sysKnown(sid))return true;
 const so=sysOwnS(sid);if(so<0||so===o||sysHas(sid,o))return true;return hostile(o,so)||openBorder(o,so)}
function canTransitS(o,sid){if(o==null||sid==null)return true;if(o===0&&!sysKnown(sid))return true;
 const so=sysOwnS(sid);if(so<0||so===o||sysHas(sid,o))return true;return openBorder(o,so)}
function canEnter(o,p){return !p||canEnterS(o,p.sys)}
function canTransit(o,p){return !p||canTransitS(o,p.sys)}
function sysNeighbors(sid){const out=[];for(const [a,b] of G.lanes||[]){if(a===sid)out.push(b);else if(b===sid)out.push(a)}const w=wormOf(sid);if(w!=null&&!out.includes(w))out.push(w);return out}
// planetas del propio sistema y de los sistemas vecinos
function laneNeighbors(pid){const p=P(pid),out=SY(p.sys).pl.filter(id=>id!==pid);for(const n of sysNeighbors(p.sys))out.push(...SY(n).pl);return out}
// ruta entre sistemas: sistemas que cruzar (sin el de salida), [] si es el mismo, null si no hay paso
function sysRoute(a,b,o){if(a==null||b==null)return null;if(a===b)return[];
 if(o!=null&&!canEnterS(o,b))return null;
 if(!isLanes())return[b];
 const n=G.sys.length,dist=new Float64Array(n).fill(1e18),prev=new Int16Array(n).fill(-1),vis=new Uint8Array(n);dist[a]=0;
 for(let it=0;it<n;it++){let u=-1,bd=1e18;for(let i=0;i<n;i++)if(!vis[i]&&dist[i]<bd){bd=dist[i];u=i}
  if(u<0||u===b)break;vis[u]=1;
  for(const v of sysNeighbors(u)){if(o!=null&&v!==b&&!canTransitS(o,v))continue;const w=wormOf(u)===v?30:dst(SY(u),SY(v));if(dist[u]+w<dist[v]){dist[v]=dist[u]+w;prev[v]=u}}}
 if(prev[b]<0)return null;const path=[];for(let c=b;c!==a;c=prev[c])path.push(c);return path.reverse()}
// [destino] si se puede llegar, [] si ya está allí, null si no hay paso
function findPath(fromId,toId,o){if(fromId===toId)return[];const tp=P(toId);if(o!=null&&!canEnter(o,tp))return null;return sysRoute(P(fromId).sys,tp.sys,o)?[toId]:null}
const startSys=s=>{const q=shSys(s);return q!=null?q:s.hop};
function canReach(s,pid){const tp=P(pid);if(!tp||!canEnter(s.owner,tp))return false;const a=startSys(s);return a!=null&&!!sysRoute(a,tp.sys,s.owner)}
function sendShipPath(s,tgId){if(tgId==null||s.at===tgId)return false;if(!canReach(s,tgId))return false;s.dest=tgId;s.goal=tgId;return true}
// coloca una nave en la órbita de un planeta (traslados instantáneos)
function placeAt(s,p){s.x=p.x;s.y=p.y;s.at=p.id;s.sys=p.sys;s.hop=null;s.dest=null;s.goal=null;s.cap=null}
function expelBorder(a,b){
 if(openBorder(a,b))return;
 for(const s of G.ships){
  if(isSta(s))continue;
  const other=s.owner===a?b:s.owner===b?a:null;
  if(other==null)continue;
  if(s.dest!=null&&sysOwner(P(s.dest))===other){
   if(s.at!=null){s.dest=null;s.goal=null;s.cap=null}
   else{const near=nearest(s,G.planets.filter(p=>canEnter(s.owner,p)));s.dest=near?near.id:null;s.goal=s.dest;s.cap=null}}
  if(s.goal!=null&&sysOwner(P(s.goal))===other)s.goal=null;
  if(s.at!=null&&sysOwner(P(s.at))===other){
   const home=nearest(s,G.planets.filter(p=>p.owner===s.owner));
   if(home)placeAt(s,home)}}}
function expelFrom(p,owner){
 for(const s of G.ships){
  if(isSta(s)||s.owner<0||s.owner===owner||s.at!==p.id)continue;
  if(hostile(s.owner,owner)||openBorder(s.owner,owner))continue;
  const home=nearest(s,G.planets.filter(q=>q.owner===s.owner));
  if(home)placeAt(s,home)}}
/* ---------- red comercial: cada planeta envía su comercio a la capital o a la Lonja más cercana ---------- */
const TRADE_R=340,TRADE_K=.05;
let laneCache={lanes:null,prev:{}};
// árbol de caminos más cortos por rutas estelares desde un planeta (las rutas no cambian durante la partida)
function lanePrev(src){if(laneCache.lanes!==G.lanes)laneCache={lanes:G.lanes,prev:{}};if(laneCache.prev[src])return laneCache.prev[src];
 const n=G.sys.length,dist=new Float64Array(n).fill(1e18),prev=new Int16Array(n).fill(-1),vis=new Uint8Array(n);dist[src]=0;
 for(let it=0;it<n;it++){let u=-1,bd=1e18;for(let i=0;i<n;i++)if(!vis[i]&&dist[i]<bd){bd=dist[i];u=i}if(u<0)break;vis[u]=1;
  for(const v of sysNeighbors(u)){const w=wormOf(u)===v?30:dst(SY(u),SY(v));if(dist[u]+w<dist[v]){dist[v]=dist[u]+w;prev[v]=u}}}
 return laneCache.prev[src]=prev}
const capitalOf=o=>G.planets.filter(p=>p.owner===o).sort((a,b)=>b.pop-a.pop)[0];
const tradeVal=p=>p.pop*TRADE_K*pm(p,'tax')*BP(p,'trade')*(1+.08*TL(p.owner,'bio'))*ubMul(p,'tr');
function tradePartners(o){if(o===0)return G.dip.filter(d=>d&&d.trade&&d.state==='paz').length;
 return (G.dip[o]&&G.dip[o].trade&&G.dip[o].state==='paz'?1:0)+G.f.filter(x=>x.id&&x.id!==o&&x.alive&&getAid&&getAid(o,x.id)&&getAid(o,x.id).state==='ali').length}
function segD(s,a,b){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((s.x-a.x)*dx+(s.y-a.y)*dy)/l));return Math.hypot(a.x+t*dx-s.x,a.y+t*dy-s.y)}
let tradeMemo={};
function clearCaches(){tradeMemo={};laneCache={lanes:null,prev:{}}}
function tradeNet(o){const f=G.f[o];if(!f||!f.alive)return {routes:[],hubs:[],tot:0,mult:1,cut:0};
 // clave de caché en un solo recorrido (se consulta cientos de veces por turno a través de oreAvail)
 let nm=0,ns=0,nd=0,sp=0;for(const p of G.planets)if(p.owner===o){nm++;sp+=(p.spec?p.spec.charCodeAt(0):0)+(p.ub?p.ub.length*13:0)}
 for(const s of G.ships){if(s.dest!=null)nd++;if(s.owner===o&&T[s.type].fixed&&s.mods&&s.mods.includes('lon'))ns++}
 const k=G.opt.seed+'|'+G.turn+'|'+o+'|'+G.ships.length+'|'+nm+'|'+ns+'|'+tradePartners(o)+'|'+sp+'|'+nd;
 if(!tradeMemo[o]||tradeMemo[o].k!==k){const mine=G.planets.filter(p=>p.owner===o),sts=G.ships.filter(s=>s.owner===o&&isSta(s)&&s.mods.includes('lon'));const cap=capitalOf(o),hubs=[];if(cap)hubs.push({p:cap,lon:sts.some(s=>s.at===cap.id),v:0});
  for(const s of sts)if(!cap||s.at!==cap.id)hubs.push({p:P(s.at),lon:true,v:0});
  const foes=G.ships.filter(s=>T[s.type].atk>0&&s.owner!==o&&hostile(o,s.owner)),lanes=isLanes(),mult=1+.1*tradePartners(o)*(RU(o)==='dipl'?2:1)+(RU(o)==='grem'?.2:0),routes=[];
  const occ=new Set(foes.filter(s=>s.at!=null).map(s=>s.at)),fly=foes.filter(s=>s.at==null),blocked=q=>occ.has(q.id);
  for(const p of mine){const hb=hubs.filter(h=>dst(h.p,p)<=TRADE_R).sort((a,b)=>dst(a.p,p)-dst(b.p,p))[0];if(!hb){routes.push({src:p,hub:null,ids:null,v:tradeVal(p),cut:false,far:true});continue}
   let ids=[p.id],mid=[];if(lanes&&p.sys!==hb.p.sys){const pv=lanePrev(hb.p.sys);if(pv[p.sys]<0){routes.push({src:p,hub:null,ids:null,v:tradeVal(p),cut:false,far:true});continue}for(let c=p.sys;c!==hb.p.sys;){c=pv[c];if(c===hb.p.sys)ids.push(hb.p.id);else{mid.push(c);ids.push(SY(c).pl[0])}}}else if(p!==hb.p)ids.push(hb.p.id);
   let cut=besieged(p)||blocked(p)||blocked(hb.p)||mid.some(c=>SY(c).pl.some(i=>occ.has(i)));
   if(!cut&&!lanes&&ids.length>1)cut=foes.some(s=>segD(s,p,hb.p)<35);
   if(!cut&&lanes)for(let i=1;i<ids.length&&!cut;i++)cut=fly.some(s=>segD(s,P(ids[i-1]),P(ids[i]))<20);
   const v=tradeVal(p)*mult*(hb.lon?1.25:1);routes.push({src:p,hub:hb,ids,v,cut});if(!cut)hb.v+=v}
  const ok=routes.filter(r=>r.hub&&!r.cut);
  tradeMemo[o]={k,v:{routes,hubs,mult,tot:ok.reduce((a,r)=>a+r.v,0),cut:routes.filter(r=>r.cut).length}}}
 return tradeMemo[o].v}
// el conjunto de planetas conectados se guarda junto al resultado de tradeNet: evita recorrer las rutas en cada consulta
const logNet=o=>{const v=tradeNet(o);return v.net||(v.net=new Set(v.routes.filter(r=>r.hub&&!r.cut).map(r=>r.src.id)))};
const inLogNet=p=>!!p&&p.owner>=0&&logNet(p.owner).has(p.id);
const logCap=o=>120+TL(o,'ing')*45+G.planets.filter(p=>p.owner===o&&hasUb(p,'logistica')).length*80+G.ships.filter(s=>s.owner===o&&s.type==='car'&&(s.auto||s.route)).length*140;
const logRem=o=>Math.max(0,logCap(o)-((G.f[o]&&G.f[o].logUsed)||0));
const logPool=p=>{if(!inLogNet(p))return 0;const net=logNet(p.owner);let t=0;for(const q of G.planets)if(q!==p&&q.ore>0&&q.owner===p.owner&&net.has(q.id))t+=Math.floor(q.ore);return t};
const oreAvail=p=>{if(!inLogNet(p))return p.ore;const pool=logPool(p);return p.ore+(pool>0?Math.min(logRem(p.owner),pool):0)};
function spendOre(p,amt){
 if(amt<=0)return true;
 const loc=Math.min(p.ore,amt);p.ore-=loc;let rem=amt-loc;
 if(rem>0&&inLogNet(p)){
  const f=G.f[p.owner],qs=G.planets.filter(q=>q.owner===p.owner&&q!==p&&q.ore>0&&inLogNet(q)).sort((a,b)=>b.ore-a.ore);
  for(const q of qs){if(rem<=0)break;const d=Math.min(q.ore,rem,logRem(p.owner));if(d<=0)continue;q.ore-=d;rem-=d;f.logUsed=(f.logUsed||0)+d}
 }
 return rem<=0}
const DF=()=>DIFF[G.opt.diff]||DIFF.normal;
const rivals=()=>G.f.slice(1).map(f=>f.id);
function shapeGen(shape,nc){const cx=W/2,cy=H/2,rx=W/2-50,ry=H/2-50,TAU=Math.PI*2;
 if(shape==='espiral'){const arms=2+(RNG()<.5),rot=RNG()*TAU;return()=>{if(RNG()<.14){const r=Math.sqrt(RNG())*.22,a=RNG()*TAU;return[cx+Math.cos(a)*r*rx,cy+Math.sin(a)*r*ry]}
  const t=Math.pow(RNG(),.85),a=rot+(RNG()*arms|0)*TAU/arms+t*3.4+(RNG()-.5)*.55,r=.18+.82*t+(RNG()-.5)*.08;return[cx+Math.cos(a)*r*rx,cy+Math.sin(a)*r*ry]}}
 if(shape==='anillo')return()=>{const r=Math.sqrt(.36+RNG()*.64),a=RNG()*TAU;return[cx+Math.cos(a)*r*rx,cy+Math.sin(a)*r*ry]};
 if(shape==='cumulos'){const n=Math.max(5,nc),rot=RNG()*TAU,cs=Array.from({length:n},(_,i)=>{const a=rot+i*TAU/n+(RNG()-.5)*.4,r=.62+(RNG()-.5)*.12;return[Math.cos(a)*r,Math.sin(a)*r]});cs.push([0,0]);
  return()=>{const c=cs[RNG()*cs.length|0],g=()=>(RNG()+RNG()+RNG()-1.5)*.26;return[cx+(c[0]+g())*rx,cy+(c[1]+g())*ry]}}
 return()=>{const r=Math.sqrt(RNG()),a=RNG()*TAU;return[cx+Math.cos(a)*r*rx,cy+Math.sin(a)*r*ry]}}

// Mundos natales: se prueban varios repartos lejos del centro y se elige el que más separa a los imperios;
// después se sortea qué hueco toca a cada uno y se garantiza un mínimo de planetas buenos en su zona.
function placeHomes(planets,rs){const c0={x:W/2,y:H/2},nr=p=>Math.hypot((p.x-c0.x)/(W/2-50),(p.y-c0.y)/(H/2-50));
 let cand=planets.filter(p=>nr(p)>=.45);if(cand.length<rs.length*4)cand=planets;
 let homes=null,best=-1;
 for(let k=0;k<24;k++){const hs=[cand[RNG()*cand.length|0]];
  while(hs.length<rs.length){let b=null,bd=-1;for(const p of cand){if(hs.includes(p))continue;const d=Math.min(...hs.map(h=>dst(h,p)));if(d>bd){bd=d;b=p}}hs.push(b)}
  const md=Math.min(...hs.flatMap((a,i)=>hs.slice(i+1).map(b=>dst(a,b))));if(md>best){best=md;homes=hs}}
 for(let i=homes.length-1;i>0;i--){const j=RNG()*(i+1)|0;[homes[i],homes[j]]=[homes[j],homes[i]]}
 const R=2.3*Math.sqrt(W*H/planets.length);
 const protectedP=new Set(homes);
 homes.forEach((h,i)=>{const r=RACES[rs[i]],good=p=>Math.abs(p.temp-r.temp)<=tolOf(r)*.4;
  const zone=planets.filter(p=>!homes.includes(p)&&dst(p,h)<=R&&homes.every(o=>o===h||dst(p,o)>dst(p,h))).sort((a,b)=>dst(a,h)-dst(b,h));
  let n=0;for(const p of zone){if(n>=FAIRGOOD)break;if(!good(p))p.temp=Math.round(Math.max(0,Math.min(100,r.temp+(RNG()*2-1)*tolOf(r)*.35)));protectedP.add(p);n++}});
 return{homes,protectedP}}
const FAIRGOOD=4;

function names(n,plain){const sy=['ka','ri','zon','te','vel','mar','os','ul','den','sa','tor','qui','lun','ax','be','ne','fi','ra','go','ish','dra','me','co','pha','yr'];const out=new Set();while(out.size<n){let s='';const k=2+(RNG()<.4);for(let i=0;i<k;i++)s+=sy[RNG()*sy.length|0];s=s[0].toUpperCase()+s.slice(1);if(!plain&&RNG()<.16)s+=' '+['II','IV','Prime','Menor','VII'][RNG()*5|0];out.add(s)}return[...out]}

// Galaxia guiada del tutorial: pequeña, sin amenazas y con tres mundos cercanos a medida; se guarda aparte de tus partidas
function newTutorial(){
 newGame(0,{size:'s',rivals:1,crisis:'off',legend:'off',diff:'facil',seed:'TUTORIAL',vic:Object.assign({},DEFVIC),limit:200,tuto:true});
 const h=homeP();G.ships=G.ships.filter(s=>s.owner>=0);
 const [a,b,c]=G.planets.filter(p=>p.owner<0).sort((x,y)=>dst(x,h)-dst(y,h));
 Object.assign(a,{ptype:'continental',temp:52,feats:[],size:7,dOre:1400,ore:30,spec:null});
 Object.assign(b,{ptype:'gaseoso',temp:60,feats:[],size:8,ore:0,dOre:0});
 Object.assign(c,{ptype:'yermo',temp:30,feats:['anillos'],size:6,dOre:2000,ore:60,spec:null});
 G.tuto={target:a.id,gas:b.id,rich:c.id};
 G.f[1].cr=0;updVis();save()}
function applyScenario(k,homes){
 const sc=SCENARIOS[k];if(!sc)return;
 if(k==='guerra'){
  for(const f of G.f){f.tech.fis=Math.max(f.tech.fis,1);f.cr+=350;f.cry=(f.cry||0)+25;
   const hp=homes[f.id];if(hp){for(let n=0;n<3;n++)addShip(f.id,'fra',hp);addShip(f.id,'cru',hp)}}
  for(let i=1;i<G.f.length;i++){const d=G.dip[i];if(d){d.met=true;d.state='war';d.op=-60;d.since=1}}
  for(let i=1;i<G.f.length;i++)for(let j=i+1;j<G.f.length;j++){const ad=G.aidip[aidKey(i,j)];if(ad){ad.state='war';ad.op=-50;ad.since=1}}
  log('Escenario «Galaxia en guerra»: todos los imperios están en guerra total desde el turno 1.','r');
 }else if(k==='bastion'){
  for(const f of G.f){f.tech.ing=Math.max(f.tech.ing,2);f.tech.fis=Math.max(f.tech.fis,1);f.cr+=500;f.cry=(f.cry||0)+40;
   const hp=homes[f.id];if(hp){hp.def+=6;hp.ub=hp.ub||[];if(!hp.ub.includes('escudo'))hp.ub.push('escudo');
    for(let n=0;n<2;n++){addShip(f.id,'cru',hp);addShip(f.id,'fra',hp)}}}
  log('Escenario «Último bastión»: prepara tus flotas, la Crisis Galáctica llegará en el turno 12.','r');
 }else if(k==='carrera'){
  for(const f of G.f){f.tech.fis=3;f.tech.ing=3;f.tech.bio=3;f.cr+=600;f.cry=(f.cry||0)+40;
   const hp=homes[f.id];if(hp){hp.labs+=6;hp.ub=hp.ub||[];if(!hp.ub.includes('centro'))hp.ub.push('centro')}}
  log('Escenario «Carrera científica»: todos arrancan en tecnología 3. ¡Lidera la ciencia de la galaxia!','g');
 }
 for(const f of G.f)initScience(f);
 clearCaches()}
function newGame(race,opt){
 opt=Object.assign({},DEFOPT,opt,{lanes:'rutas'});opt.vic=normVic(opt.vic);opt.limit=+opt.limit||200;opt.rivals=Math.max(1,Math.min(RACES.length-1,+opt.rivals||3));if(!opt.seed)opt.seed=newSeed();
 const sz=SIZES[opt.size]||SIZES.m;W=sz.w;H=sz.h;RNG=seeded(opt.seed+'|'+opt.size+'|'+opt.shape+'|'+opt.rivals);
 const gen=shapeGen(opt.shape,opt.rivals+1),spts=[];let tries=0,dmin=opt.shape==='cumulos'?92:104;
 while(spts.length<sz.ns&&tries<20000){tries++;if(tries%3000===0)dmin*=.92;let [x,y]=gen();x=Math.max(55,Math.min(W-55,x));y=Math.max(55,Math.min(H-55,y));if(spts.some(p=>Math.hypot(p.x-x,p.y-y)<dmin))continue;spts.push({x,y})}
 // cada estrella tiene de 1 a 4 cuerpos; en total, tantos como planetas tenía la galaxia antes
 const nb=spts.map(()=>1);let tot=spts.length;while(tot<sz.pl){const i=RNG()*nb.length|0;if(nb[i]<4){nb[i]++;tot++}}
 const snm=names(spts.length,true),sys=[],planets=[],TAU=Math.PI*2,sk=Object.keys(STARS);
 spts.forEach((q,si)=>{let u=RNG(),cls=sk[sk.length-1];for(const k of sk){u-=STARS[k].w;if(u<=0){cls=k;break}}
  const S={id:si,name:snm[si],x:Math.round(q.x),y:Math.round(q.y),cls,pl:[],wa:+(RNG()*TAU).toFixed(2)};sys.push(S);
  let a=RNG()*TAU;
  for(let k=0;k<nb[si];k++){const r=ORB0+k*ORBD+rnd(0,1.4);a+=.95+RNG()*1.6;const id=planets.length;S.pl.push(id);
   planets.push({id,name:S.name+' '+ROMAN[k],sys:si,orb:k,x:+(q.x+Math.cos(a)*r).toFixed(1),y:+(q.y+Math.sin(a)*r).toFixed(1),temp:Math.round(Math.max(0,Math.min(100,STARS[cls].heat-k*18+rnd(-26,26)))),size:Math.round(rnd(4,9)),ptype:null,feats:[],spec:null,terra:false,queue:[],lastShip:null,owner:-1,pop:0,mines:0,fac:0,labs:0,def:0,yard:false,tax:10,ore:Math.round(rnd(0,80)),fuel:Math.round(rnd(0,60)),dOre:Math.round(rnd(300,1800)),dFuel:Math.round(rnd(200,1200)),built:false})}});
 // los rivales se barajan con su propio generador: añadir especies no cambia la galaxia de cada semilla
 const RR=seeded(opt.seed+'|rivales'),others=RACES.map((_,i)=>i).filter(i=>i!==race);for(let i=others.length-1;i>0;i--){const j=RR()*(i+1)|0;[others[i],others[j]]=[others[j],others[i]]}
 const rs=[race,...others.slice(0,opt.rivals)];
 const {homes,protectedP}=placeHomes(planets,rs);
 if(opt.custom&&homes[0]){const cr=opt.custom;const R0=2.3*Math.sqrt(W*H/planets.length);
  const z=planets.filter(p=>!homes.includes(p)&&dst(p,homes[0])<=R0&&homes.every(o=>o===homes[0]||dst(p,o)>dst(p,homes[0]))).sort((a,b)=>dst(a,homes[0])-dst(b,homes[0]));
  let n=0;for(const p of z){if(n>=FAIRGOOD)break;if(Math.abs(p.temp-cr.temp)>tolOf(cr)*.4)p.temp=Math.round(Math.max(0,Math.min(100,cr.temp+(RNG()*2-1)*tolOf(cr)*.35)));protectedP.add(p);n++}}
 const hFeats=['anillos','lunas','magneto','ruinas','geotermia','toxica','fauna'];
 for(const p of planets){
  if(homes.includes(p))continue;
  const prot=protectedP.has(p);
  if(!prot&&RNG()<.03+.07*p.orb){p.ptype='gaseoso';p.size=Math.round(rnd(8,9));p.ore=0;p.dOre=0;p.fuel=Math.round(rnd(350,650));p.dFuel=Math.round(rnd(2200,3600));if(RNG()<.45)p.feats.push(RNG()<.6?'anillos':'magneto');continue}
  if(!prot&&RNG()<.10){p.ptype='yermo';p.dOre=Math.round(rnd(900,2200))}
  else if(p.temp>=40&&p.temp<=60)p.ptype=RNG()<.45?'oceanico':'continental';
  else p.ptype=tempType(p.temp,p.id);
  if(RNG()<.5){const f=RNG()<.07?'hogar':hFeats[RNG()*hFeats.length|0];p.feats.push(f);
   if(RNG()<.2){const f2=hFeats[RNG()*hFeats.length|0];if(f2!==f&&!(f==='hogar'&&f2==='toxica'))p.feats.push(f2)}}
 }
 {const CR=seeded(opt.seed+'|cristal');for(const p of planets){p.dCry=isGas(p)?1500:homes.includes(p)?600:(CR()<.28?Math.round(250+CR()*650):0);p.dGas=isGas(p)?Math.round(1400+CR()*600):homes.includes(p)?350:(CR()<.22?Math.round(200+CR()*450):0);p.dMo=homes.includes(p)?180:(!isGas(p)&&CR()<.12?Math.round(120+CR()*300):0)}}
 const lanes=genLanes(sys),nebs=[];
 const nWorm=opt.size==='s'?1:opt.size==='xl'?4:2,worms=[],usedW=new Set(homes.map(h=>h.sys));
 for(let k=0;k<nWorm;k++){const cands=sys.filter(q=>!usedW.has(q.id));if(cands.length<2)break;
  const a=cands[RNG()*cands.length|0],far=cands.filter(q=>q.id!==a.id&&dst(a,q)>W*.5).sort((x,y)=>dst(a,y)-dst(a,x));
  const b=far[Math.min(far.length-1,RNG()*Math.min(4,far.length)|0)];if(b){worms.push([a.id,b.id]);usedW.add(a.id);usedW.add(b.id)}}
 // restos de mundos especiales: una urbe en ruinas y un edén dormido (dos de cada en galaxias grandes)
 {const MR=seeded(opt.seed+'|mundos'),l=planets.filter(p=>!homes.includes(p)&&!protectedP.has(p)&&!isGas(p));for(let i=0;i<(opt.size==='l'||opt.size==='xl'?4:2)&&l.length;i++)l.splice(MR()*l.length|0,1)[0].feats.push(i%2?'eden':'urbe')}
 RNG=Math.random;
 G={turn:1,W,H,opt,sys,planets,lanes,nebs,worms,ships:[],f:rs.map((r,i)=>({id:i,race:r,cr:i?DIFF[opt.diff].cr:400,alive:true,tech:{fis:0,ing:0,bio:0},res:i?null:'ing',rp:0,cry:20,gas:0,mo:0,coh:0,doc:[],asc:null,edicts:[],relics:[],loadout:{w:['laser','cinetica','misil'][r%3],d:['escudo','blindaje','punto'][r%3]}})),known:{},visited:{},events:[],battles:[],log:[],nid:1,over:null};
 if(opt.custom)G.custom=Object.assign({art:'el',lead:'Líder Supremo',pers:'diplomatico'},opt.custom);
 for(const f of G.f)initGovernment(f);
 homes.forEach((b,i)=>{const ht=(i===0&&G.custom?G.custom:RACES[rs[i]]).temp;
  Object.assign(b,{owner:i,temp:ht,ptype:ht>=40&&ht<=60?'continental':tempType(ht,b.id),feats:[],spec:null,terra:false,size:9,pop:260,mines:22,fac:22,labs:5,def:12,yard:true,tax:10,ore:320,fuel:300,dOre:2500,dFuel:1800});
  addShip(i,'exp',b);const c=addShip(i,'col',b);take(c,b,'pop',60);take(c,b,'ore',40)});
 // Monstruos espaciales protegiendo planetas ricos lejos de los mundos natales
 const nMon=({s:1,m:2,l:3,xl:5})[opt.size]||2;
 const mCands=planets.filter(p=>p.owner<0&&!protectedP.has(p)&&!isGas(p)&&homes.every(h=>dst(p,h)>220)).sort((a,b)=>(b.dOre+b.dFuel)-(a.dOre+a.dFuel));
 for(let i=0;i<Math.min(nMon,mCands.length);i++){const mp=mCands[i];mp.dOre+=700;mp.dFuel+=500;if(!mp.feats.includes('ruinas')&&!mp.feats.includes('hogar'))mp.feats.push('ruinas');addNeut(MON,'mon',mp,{fis:0,ing:0})}
 const h=homes[0];G.visited[h.id]=1;cam={x:sys[h.sys].x,y:sys[h.sys].y,z:6};sel={k:'p',id:h.id};view='sel';
 initMeta();
 if(opt.scen&&SCENARIOS[opt.scen])applyScenario(opt.scen,homes);
 moment(`${vb(0,'Nace','Nacen')} ${empA(0)} en ${h.name}.`,'g');
 log(`${vb(0,'Nace','Nacen')} ${empA(0)}. Tu mundo natal es ${h.name}. Explora, investiga y coloniza para crecer.`,'g');
 updVis();save();
}
// partidas guardadas antes de los sistemas estelares: cada planeta pasa a ser un sistema de un solo cuerpo
function convertSys(){if(G.sys)return;
 G.sys=G.planets.map(p=>({id:p.id,name:p.name,x:p.x,y:p.y,cls:'amarilla',pl:[p.id],wa:1}));
 for(const p of G.planets){p.sys=p.id;p.orb=0;p.x=+(p.x+ORB0+2).toFixed(1)}
 for(const s of G.ships){if(s.goal!=null&&s.goal!==s.dest)s.dest=s.goal;
  if(s.at!=null){const p=P(s.at);s.x=p.x;s.y=p.y;s.sys=p.sys;s.hop=null;continue}
  const d=s.dest!=null?P(s.dest):nearest(s,G.planets);if(!d)continue;
  const fr=nearest(s,G.sys.filter(q=>q.id!==d.sys));s.sys=null;s.hop=d.sys;s.hf=fr?fr.id:d.sys;if(s.dest==null){s.dest=d.id;s.goal=d.id}}}
function addShip(o,type,p,ds){const t=T[type],lv={fis:TL(o,'fis'),ing:TL(o,'ing')},m=st(type,o,lv,ds).hp;const s={id:G.nid++,owner:o,type,lv,x:p.x,y:p.y,at:p.id,sys:p.sys,dest:null,hp:m,mhp:m,cargo:{pop:0,ore:0},name:(ds?ds.n:t.n)+' '+(G.nid-1)};if(ds)s.ds=ds;if(t.atk&&!t.fixed&&hasSci(o,'ing_23'))s.xp=3;G.ships.push(s);if(o===0&&typeof visS!=='undefined')visS.add(s.id);return s}
function addNeut(o,type,p,lv){lv=lv||{fis:0,ing:0};const t=T[type],m=st(type,o,lv).hp;const s={id:G.nid++,owner:o,type,lv,x:p.x,y:p.y,at:p.id,sys:p.sys,dest:null,hp:m,mhp:m,cargo:{pop:0,ore:0},name:t.n};G.ships.push(s);return s}
// mantenimiento: cada nave cuesta un 3 % de su precio por turno, pero las que caben en la capacidad naval (4 + 1 por planeta) no pagan;
// las estaciones pagan siempre la mitad por nivel
const UPK=.04;
const upkOf=s=>{const t=T[s.type];return t.npc||s.owner<0?0:t.cr*UPK*(t.fixed?.5*(s.slv||1):1)*B(s.owner,'ship')*(1-scienceBonus(s.owner,'upk'))*(RC(s.owner).b.upk||1)};
const navCap=o=>(fedOf(o)?.lv>=2?6:4)+G.planets.filter(p=>p.owner===o).length;
function upkeep(o){let st=0,tot=0,n=0;for(const s of G.ships){if(s.owner!==o||s.fed)continue;if(isSta(s))st+=upkOf(s);else{tot+=upkOf(s);n++}}
 const cap=navCap(o);return st+(n>cap?tot*(n-cap)/n:0)}
function moment(m,c){m=alDel(m);if(!G.moments)G.moments=[];G.moments.push({t:G.turn,m,c:c||''});if(G.moments.length>150)G.moments.splice(1,1)}
// contrae «a el» y «de el» delante del nombre de un imperio (en los demás idiomas, el diccionario necesita el texto tal cual)
const alDel=m=>typeof LANG==='undefined'||LANG==='es'?m.replace(/(^|\s)([Aa]|[Dd]e) el (?=[A-Z])/g,(q,s,a)=>s+a+'l '):m;
function log(m,c,p,b){m=alDel(m);G.log.unshift({t:G.turn,m,c:c||'',p:p==null?null:p,b:b==null?null:b});if(G.log.length>180)G.log.length=180}
function pushNotif(cat,ic,title,sub='',tg=null){if(!G||isTuto())return;if(!Array.isArray(G.notifs))G.notifs=[];
 const ex=G.notifs.find(n=>n.cat===cat&&n.title===title);
 if(ex){ex.t=G.turn;ex.exp=G.turn+6;ex.sub=sub;if(tg)ex.tg=tg;ex.cnt=(ex.cnt||1)+1;return}
 G.notifs.unshift({id:(G.nfid=(G.nfid||0)+1),t:G.turn,exp:G.turn+6,cat,ic,title,sub,tg,cnt:1});
 if(G.notifs.length>8)G.notifs.length=8}
const room=s=>T[s.type].cargo-s.cargo.pop-s.cargo.ore;
function take(s,p,k,n,any){n=Math.floor(Math.max(0,Math.min(n,room(s),k==='pop'?p.pop-5:p.ore)));if(n<=0)return 0;
 if(k==='pop'&&(p.mix||s.cargo.mix)){const b=boardMix(p,n,any);n=b.n;if(n<=0)return 0;s.cargo.mix=normMix(blendMix(s.cargo.pop>0?cargoMix(s):{},s.cargo.pop,b.m,n),s.owner);
  if(p.mix){const m={};for(const q in p.mix)m[q]=Math.max(0,(p.mix[q]*p.pop-(b.m[q]||0)*n)/(p.pop-n));p.mix=normMix(m,p.owner)}}
 s.cargo[k]+=n;p[k]-=n;return n}
// desembarca n colonos de la nave en el planeta (ya con dueño), con su especie
function landPop(s,p,n){if(n<=0)return;addPop(p,cargoMix(s),n);s.cargo.pop-=n;if(s.cargo.pop<=0)s.cargo.mix=null}
const COL_MIN=10;
// descarga parcial: np colonos y no mineral (sin indicar, toda la carga). Una colonia nueva exige COL_MIN colonos como mínimo
function unload(s,p,np,no){
 if(isGas(p)||(p.owner>=0&&p.owner!==s.owner))return false;
 const cl=(v,m)=>v==null?m:Math.min(m,Math.max(0,Math.floor(+v)||0));np=cl(np,s.cargo.pop);no=cl(no,s.cargo.ore);
 if(np+no<=0)return false;
 if(p.owner<0){if(np<=0||np<Math.min(COL_MIN,s.cargo.pop))return false;const so=sysOwner(p);if(so>=0&&so!==s.owner){if(s.owner===0)log(`No puedes colonizar ${p.name}: el sistema ${SY(p.sys).name} pertenece a ${empA(so)}.`,'r',p.id);return false}const gOn=s.owner===0&&!!(G.f[0]&&G.f[0].govNew);p.owner=s.owner;OWNV++;p.tax=10;p.built=false;p.spec=gOn?autoSpecFor(p):null;p.gov=gOn;p.govLast=gOn?'Gobernador asignado':'';p.terra=false;expelFrom(p,s.owner);if(s.owner===0){log(`Has fundado una colonia en ${p.name} (habitabilidad ${Math.round(hab(p,0)*100)} %).`,'g',p.id);pushNotif('col','pl','Nueva colonia: '+p.name,`Habitabilidad ${Math.round(hab(p,0)*100)} %`+(gOn?' · Gob. activo':''),{p:p.id});if(typeof addFx==='function')addFx('pulse',p.x,p.y,col(0));if(typeof playSfx==='function')playSfx('col')}}
 const nw=p.pop<=0&&np>0;if(nw){p.mix=null;p.emb=null}landPop(s,p,np);p.ore+=no;s.cargo.ore-=no;
 if(nw&&RU(p.owner)==='enj')p.pop+=Math.min(10,np);return true}
// ajusta la carga de la nave en un planeta propio hasta «to» unidades a bordo (carga o descarga)
function setCargo(s,p,k,to){if(p.owner!==s.owner||isGas(p))return 0;const cur=s.cargo[k];to=Math.max(0,Math.floor(+to)||0);
 if(to>cur)return take(s,p,k,to-cur);const g=Math.min(cur,cur-to);if(k==='pop')landPop(s,p,g);else{s.cargo[k]-=g;p[k]+=g}return -g}
const canAfford=(p,c)=>G.f[p.owner].cr>=c.cr&&(p.ore>=c.ore||oreAvail(p)>=c.ore)&&(G.f[p.owner].cry||0)>=(c.cry||0)&&(G.f[p.owner].gas||0)>=(c.gas||0)&&(G.f[p.owner].mo||0)>=(c.mo||0);
function buildStr(p,k,n){const c=strCost(p.owner,k),f=G.f[p.owner];let d=0;for(let i=0;i<n;i++){const lim=k==='def'?capDef(p):cap(p),cur=k==='def'?Math.ceil(p.def):p[k];if(cur>=lim||!canAfford(p,c))break;f.cr-=c.cr;spendOre(p,c.ore);p[k]++;d++}return d}
function buildShip(p,key){const c=shipCost(p,key);if(!canBuildHere(p)||!unl(p.owner,key)||!canAfford(p,c))return null;G.f[p.owner].cr-=c.cr;spendOre(p,c.ore);if(c.cry)G.f[p.owner].cry-=c.cry;if(c.gas)G.f[p.owner].gas-=c.gas;if(c.mo)G.f[p.owner].mo-=c.mo;p.built=(p.built|0)+1;const tp=kTpl(p.owner,key);p.lastShip=tp?kBase(key):kType(key);const s=addShip(p.owner,kType(key),p,snapDs(tp)),fl=kFlt(key);if(fl!=null&&p.owner===0&&(G.flts||[]).some(f=>f.id===fl)){s.fl=fl;s.jn=true}return s}
function queueShip(p,type){if(!p.yard||!unl(p.owner,type))return false;if(!p.queue)p.queue=[];if(p.queue.length>=8)return false;p.queue.push(type);p.lastShip=kTpl(p.owner,type)?kBase(type):kType(type);return true}
function autoExplore(s,taken){
 if(!s.auto||s.owner!==0||s.dest!=null)return false;
 const busy=taken||new Set(G.ships.filter(q=>q.owner===0&&q.id!==s.id&&q.auto&&(q.goal!=null||q.dest!=null)).map(q=>q.goal??q.dest));
 const safe=q=>{const k=G.known[q.id];return canEnter(0,q)&&(!k||k.o<=0||!hostile(0,k.o))&&!G.ships.some(x=>x.at===q.id&&x.owner<0&&visS.has(x.id))};
 {const g=typeof precGoal==='function'?precGoal():null;if(g!=null&&g!==s.at&&!busy.has(g)&&safe(P(g))&&canReach(s,g)){s.dest=g;s.goal=g;s.cap=null;busy.add(g);return true}}
 const unvis=G.planets.filter(q=>!G.visited[q.id]&&!busy.has(q.id)&&safe(q));
 if(!unvis.length){s.auto=false;log(`${s.name} ha terminado la exploración automática.`,'',s.at);return false}
 const here=startSys(s);
 for(const q of unvis.slice().sort((a,b)=>(dst(s,a)-(a.sys===here?1e4:0))-(dst(s,b)-(b.sys===here?1e4:0)))){if(canReach(s,q.id)){s.dest=q.id;s.goal=q.id;s.cap=null;busy.add(q.id);return true}}
 s.auto=false;log(`${s.name} detiene la exploración automática: sin planetas alcanzables.`,'',s.at);return false}
// colonización automática: carga colonos en un planeta propio y funda colonias en mundos habitables libres conocidos
function autoColonize(s,taken){
 if(!s||!s.auto||s.type!=='col'||s.owner!==0)return false;
 if(s.at!=null){const p=P(s.at);
  if(p.owner<0&&!isGas(p)&&s.cargo.pop>=Math.min(COL_MIN,s.cargo.pop)&&s.cargo.pop>=COL_MIN){
   if(unload(s,p)){s.dest=null;s.goal=null;s.cap=null;return true}}
  if(s.cargo.pop<COL_MIN){
   if(p.owner===0&&p.pop>=45){take(s,p,'pop',Math.min(60,Math.floor(p.pop-30)));if(s.cargo.pop<COL_MIN)take(s,p,'pop',Math.min(60,Math.floor(p.pop-30)),true);if(room(s)>0&&p.ore>30)take(s,p,'ore',Math.min(30,p.ore))}
   else if(s.dest==null){const src=G.planets.filter(q=>q.owner===0&&q.pop>=45&&canReach(s,q.id)).sort((a,b)=>dst(s,a)-dst(s,b))[0];
    if(src){s.dest=src.id;s.goal=src.id;s.cap=null;return true}
    s.auto=false;log(`${s.name} detiene la colonización automática: ningún planeta propio tiene población suficiente (≥45k).`,'',s.at);return false}}}
 if(s.cargo.pop>=COL_MIN&&s.dest==null){
  const busy=taken||new Set(G.ships.filter(q=>q.owner===0&&q.id!==s.id&&q.type==='col'&&(q.goal!=null||q.dest!=null)).map(q=>q.goal??q.dest));
  const cm=cargoMix(s),cands=G.planets.filter(q=>q.owner<0&&!isGas(q)&&G.known[q.id]&&habM(q,0,cm)>=.35&&!busy.has(q.id)&&!(staAt(q)&&staAt(q).owner!==0)&&!(sysOwner(q)>=0&&sysOwner(q)!==0)&&canEnter(0,q)&&!G.ships.some(x=>x.at===q.id&&x.owner<0&&visS.has(x.id)))
   .sort((a,b)=>(dst(s,a)-habM(a,0,cm)*500)-(dst(s,b)-habM(b,0,cm)*500));
  for(const q of cands){if(canReach(s,q.id)){s.dest=q.id;s.goal=q.id;s.cap=null;if(taken)taken.add(q.id);return true}}
  s.auto=false;log(`${s.name} detiene la colonización automática: no hay mundos habitables libres conocidos.`,'',s.at);return false}
 return false}
function autoFreighter(s){
 if(!s||!s.auto||s.route||s.type!=='car'||s.owner<0)return false;
 const o=s.owner,mine=G.planets.filter(p=>p.owner===o);if(mine.length<2)return false;
 if(s.at!=null){const p=P(s.at);
  if(p&&p.owner===o){
   const needHere=(p.yard&&p.ore<260)||p.ore<180||!mine.some(q=>q!==p&&q.ore<p.ore-80);
   if(s.cargo.ore>0&&needHere){const amt=s.cargo.ore;unload(s,p,0,amt);G.f[o].cr+=Math.round(6+amt*.04);s.dest=null;s.goal=null;s.cap=null}
   if(s.cargo.pop>0&&p.pop<maxPop(p)*.75){unload(s,p,s.cargo.pop,0);s.dest=null;s.goal=null;s.cap=null}
   if(room(s)>80&&p.ore>220&&(!p.yard||p.ore>380)){take(s,p,'ore',Math.min(room(s),Math.floor(p.ore-140)));s.dest=null;s.goal=null;s.cap=null}
  }
 }
 if(s.dest==null){
  if(s.cargo.ore>0){
   const tg=mine.filter(q=>q.id!==s.at&&canReach(s,q.id)).sort((a,b)=>((b.yard&&b.ore<260?1:0)-(a.yard&&a.ore<260?1:0))||(a.ore-b.ore))[0];
   if(tg){s.dest=tg.id;s.goal=tg.id;s.cap=null;return true}
  }else{
   const src=mine.filter(q=>q.id!==s.at&&q.ore>220&&(!q.yard||q.ore>380)&&canReach(s,q.id)).sort((a,b)=>b.ore-a.ore)[0];
   if(src){s.dest=src.id;s.goal=src.id;s.cap=null;return true}
  }
 }
 return false}
// rutas repetitivas de carguero: lleva mineral de a -> b de forma automática
function stepFreighter(s){
 if(!s||!s.route||s.type!=='car'||s.owner!==0)return false;
 const pa=P(s.route.a),pb=P(s.route.b);
 if(!pa||!pb||pa.owner!==0||pb.owner!==0||pa.id===pb.id){
  s.route=null;s.dest=null;s.goal=null;s.cap=null;
  log(`${s.name} cancela su ruta comercial: uno de los planetas ya no es tuyo.`,'r',s.at);return false}
 if(s.at==null)return false;
 if(s.at===pa.id){
  if(room(s)>0&&pa.ore>0)take(s,pa,'ore',room(s));
  if(s.cargo.ore>0&&s.dest==null){if(canReach(s,pb.id)){s.dest=pb.id;s.goal=pb.id;s.cap=null;return true}}
  return false}
 if(s.at===pb.id){
  if(s.cargo.ore>0)unload(s,pb,0,s.cargo.ore);
  if(s.dest==null){if(canReach(s,pa.id)){s.dest=pa.id;s.goal=pa.id;s.cap=null;return true}}
  return false}
 if(s.dest==null){const tg=s.cargo.ore>0?pb.id:pa.id;if(canReach(s,tg)){s.dest=tg;s.goal=tg;s.cap=null;return true}}
 return false}
function setFreightRoute(s,a,b){
 if(!s||s.type!=='car'||s.owner!==0)return false;
 const pa=P(a),pb=P(b);
 if(!pa||!pb||pa.owner!==0||pb.owner!==0||pa.id===pb.id)return false;
 s.route={a:pa.id,b:pb.id};s.hold=false;s.auto=false;s.dest=null;s.goal=null;s.cap=null;
 stepFreighter(s);return true}
// importar mineral a un planeta propio, a precio fijo
const ORE_P=3,ORE_LOT=100,DEEP_MINE=.3;
const CRY_P=10,CRY_COL=5,CRY_MINE=.05,GAS_P=16,GAS_COL=4,GAS_MINE=.04,MO_P=28,MO_MINE=.025,MKT_MAX={ore:500,cry:100,gas:80,mo:50};
const oreProd=p=>{const m=mineRate(p)*(besieged(p)?.5:1),raw=m*.6,fv=Math.min(p.dOre,raw);return fv+(raw-fv)*DEEP_MINE};
function mktEnsure(){if(!G.market)G.market={offer:null,next:18,oreP:ORE_P,cryP:CRY_P,gasP:GAS_P,moP:MO_P};
 if(G.market.oreP==null)G.market.oreP=ORE_P;if(G.market.cryP==null)G.market.cryP=CRY_P;if(G.market.gasP==null)G.market.gasP=GAS_P;if(G.market.moP==null)G.market.moP=MO_P;return G.market}
function mktPrice(k,sell,o=0){const m=mktEnsure(),base=k==='cry'?m.cryP:k==='gas'?m.gasP:k==='mo'?m.moP:m.oreP,gr=(RU(o)==='grem'?(sell?1.15:.85):1)*(!sell&&(G.f[o]?.natT||0)>G.turn?NAT_MK:1);return Math.max(.5,Math.round(base*(sell?.75:1)*gr*10)/10)}
function mktBuy(k,n,pid,o=0){if(n<=0||o<0||!G.f[o])return false;const m=mktEnsure(),pr=mktPrice(k,false,o),cost=Math.round(n*pr),f=G.f[o],imp=isBot(o)?.6:1;
 if(f.cr<cost)return false;
 if(k==='ore'){const p=pid!=null?P(pid):G.planets.filter(x=>x.owner===o).sort((a,b)=>b.pop-a.pop)[0];if(!p||p.owner!==o)return false;
  f.cr-=cost;p.ore+=n;m.oreP=Math.min(6.5,+(m.oreP+n*.004*imp).toFixed(3));return true}
 if(k==='cry'){f.cr-=cost;f.cry=(f.cry||0)+n;m.cryP=Math.min(22,+(m.cryP+n*.05*imp).toFixed(3));return true}
 if(k==='gas'){f.cr-=cost;f.gas=(f.gas||0)+n;m.gasP=Math.min(34,+(m.gasP+n*.08*imp).toFixed(3));return true}
 if(k==='mo'){f.cr-=cost;f.mo=(f.mo||0)+n;m.moP=Math.min(60,+(m.moP+n*.14*imp).toFixed(3));return true}
 return false}
function mktSell(k,n,pid,o=0){if(n<=0||o<0||!G.f[o])return false;const m=mktEnsure(),pr=mktPrice(k,true,o),f=G.f[o],imp=isBot(o)?.6:1;
 if(k==='ore'){const p=pid!=null?P(pid):G.planets.filter(x=>x.owner===o).sort((a,b)=>b.ore-a.ore)[0];if(!p||p.owner!==o||p.ore<n)return false;
  const gain=Math.round(n*pr);p.ore-=n;f.cr+=gain;m.oreP=Math.max(1.8,+(m.oreP-n*.004*imp).toFixed(3));return gain}
 if(k==='cry'){if((f.cry||0)<n)return false;const gain=Math.round(n*pr);f.cry-=n;f.cr+=gain;m.cryP=Math.max(5,+(m.cryP-n*.05*imp).toFixed(3));return gain}
 if(k==='gas'){if((f.gas||0)<n)return false;const gain=Math.round(n*pr);f.gas-=n;f.cr+=gain;m.gasP=Math.max(8,+(m.gasP-n*.08*imp).toFixed(3));return gain}
 if(k==='mo'){if((f.mo||0)<n)return false;const gain=Math.round(n*pr);f.mo-=n;f.cr+=gain;m.moP=Math.max(14,+(m.moP-n*.14*imp).toFixed(3));return gain}
 return false}
function buyCry(o,n){return mktBuy('cry',n,null,o)}
function buyGas(o,n){return mktBuy('gas',n,null,o)}
function buyMo(o,n){return mktBuy('mo',n,null,o)}
const cryRate=o=>G.planets.filter(p=>p.owner===o&&p.dCry>0).reduce((a,p)=>a+Math.min(p.dCry,mineRate(p)*CRY_MINE),0)*(RU(o)==='cri'?2:1)+G.ships.filter(s=>s.owner===o&&isSta(s)&&(s.mods||[]).includes('col')).reduce((a,s)=>{const p=P(s.at);return a+(p&&p.dCry>0?Math.min(p.dCry,CRY_COL):0)},0);
const gasRate=o=>G.planets.filter(p=>p.owner===o&&p.dGas>0).reduce((a,p)=>a+Math.min(p.dGas,mineRate(p)*GAS_MINE),0)+G.ships.filter(s=>s.owner===o&&isSta(s)&&(s.mods||[]).includes('col')).reduce((a,s)=>{const p=P(s.at);return a+(p&&p.dGas>0?Math.min(p.dGas,GAS_COL):0)},0);
const moRate=o=>G.planets.filter(p=>p.owner===o&&p.dMo>0).reduce((a,p)=>a+Math.min(p.dMo,mineRate(p)*MO_MINE),0);
function buyOre(p,n){return p&&p.owner>=0?mktBuy('ore',n,p.id,p.owner):false}
const GOV_RES=[100,300,600,1200];
const MKT_RES={ore:{n:'Mineral',b:ORE_P,qs:[25,50,100,200],ls:[1.8,2.2,2.8,3.6,4.5],ss:[150,400,900,1800]},
 cry:{n:'Cristal',b:CRY_P,qs:[3,5,12,25],ls:[6.5,8,10,13,17],ss:[20,50,100,180]},
 gas:{n:'Gas exótico',b:GAS_P,qs:[3,5,10,20],ls:[10,13,16,20,26],ss:[15,40,80,150]},
 mo:{n:'Materia oscura',b:MO_P,qs:[1,3,6,12],ls:[18,22,28,35,45],ss:[10,25,50,90]}};
function ensureMktAuto(f){if(!f)return {};if(!f.mktAuto)f.mktAuto={};
 const defs={ore:{dir:'',qty:50,lim:2.2,stk:400},cry:{dir:'',qty:5,lim:13,stk:80},gas:{dir:'',qty:5,lim:20,stk:60},mo:{dir:'',qty:3,lim:35,stk:35}};
 for(const [k,d] of Object.entries(defs)){if(!f.mktAuto[k])f.mktAuto[k]=Object.assign({st:'',last:0,cr:0},d);
  else{const a=f.mktAuto[k];if(a.dir==null)a.dir='';if(!(a.qty>0))a.qty=d.qty;if(a.lim==null)a.lim=d.lim;if(a.stk==null)a.stk=d.stk}}
 return f.mktAuto}
function empStock(o,k){if(k!=='ore')return G.f[o][k]||0;
 const ps=G.planets.filter(p=>p.owner===o),net=ps.filter(p=>inLogNet(p));return (net.length?net:ps).reduce((a,p)=>a+p.ore,0)}
function estMktAuto(o=0){const f=G&&G.f[o];if(!f)return 0;const ma=ensureMktAuto(f),res=f.govRes??300;let cr=f.cr,net=0;
 for(const k of Object.keys(MKT_RES)){const a=ma[k];if(!a||a.dir!=='sell')continue;const pr=mktPrice(k,true);if(a.lim>0&&pr<a.lim)continue;
  const av=Math.floor(empStock(o,k)-(a.stk||0));if(av<=0)continue;const n=Math.min(a.qty,av,MKT_MAX[k]);const g=Math.round(n*pr);cr+=g;net+=g}
 for(const k of Object.keys(MKT_RES)){const a=ma[k];if(!a||a.dir!=='buy')continue;const pr=mktPrice(k,false);if(a.lim>0&&pr>a.lim)continue;
  const cur=empStock(o,k);if(a.stk>0&&cur>=a.stk)continue;const aff=Math.floor(Math.max(0,cr-res)/pr);if(aff<=0)continue;
  const need=a.stk>0?Math.max(0,Math.ceil(a.stk-cur)):a.qty,n=Math.min(a.qty,need,aff,MKT_MAX[k]);const c=Math.round(n*pr);cr-=c;net-=c}
 return net}
function stepAutoMarket(o=0){const f=G&&G.f[o];if(!f||!f.alive)return 0;const ma=ensureMktAuto(f),res=f.govRes??300;let net=0;
 for(const k of Object.keys(MKT_RES)){const a=ma[k];if(!a||!a.dir){if(a){a.st='';a.last=0;a.cr=0}continue}if(a.dir!=='sell')continue;
  const pr=mktPrice(k,true);if(a.lim>0&&pr<a.lim){a.st='precio';a.last=0;a.cr=0;continue}
  const av=Math.floor(empStock(o,k)-(a.stk||0));if(av<=0){a.st='tope';a.last=0;a.cr=0;continue}
  let src=null,mx=MKT_MAX[k];if(k==='ore'){const ps=G.planets.filter(p=>p.owner===o),netP=ps.filter(p=>inLogNet(p));src=(netP.length?netP:ps).slice().sort((x,y)=>y.ore-x.ore)[0];if(!src||src.ore<25){a.st='tope';a.last=0;a.cr=0;continue}mx=Math.min(mx,Math.floor(src.ore-15))}
  const n=Math.min(a.qty,av,mx);if(n<=0){a.st='tope';a.last=0;a.cr=0;continue}
  const g=mktSell(k,n,src?src.id:null,o);if(g){a.st='ok';a.last=n;a.cr=g;net+=g}}
 for(const k of Object.keys(MKT_RES)){const a=ma[k];if(!a||a.dir!=='buy')continue;
  const pr=mktPrice(k,false);if(a.lim>0&&pr>a.lim){a.st='precio';a.last=0;a.cr=0;continue}
  const cur=empStock(o,k);if(a.stk>0&&cur>=a.stk){a.st='tope';a.last=0;a.cr=0;continue}
  const aff=Math.floor(Math.max(0,f.cr-res)/pr);if(aff<=0){a.st='reserva';a.last=0;a.cr=0;continue}
  const need=a.stk>0?Math.max(0,Math.ceil(a.stk-cur)):a.qty,n=Math.min(a.qty,need,aff,MKT_MAX[k]);
  const hub=k==='ore'?G.planets.filter(p=>p.owner===o).sort((x,y)=>y.pop-x.pop)[0]:null;
  const c0=f.cr;if(n>0&&mktBuy(k,n,hub?hub.id:null,o)){const sp=c0-f.cr;a.st='ok';a.last=n;a.cr=-sp;net-=sp}}
 f.mktAutoCr=net;return net}
function autoSpecFor(p){if(!p||isGas(p))return null;
 if((p.feats||[]).includes('ruinas')||(p.feats||[]).includes('hogar')||p.ptype==='helado')return 'cientifico';
 if(p.dOre>=1400||p.ptype==='volcanico'||p.ptype==='yermo')return 'minero';
 if(p.ptype==='continental'||p.ptype==='arido')return 'industrial';
 return null}
function stepGovernors(){const f=G&&G.f[0];if(!f||!f.alive||isTuto())return{bld:0,prj:0};
 const res=f.govRes??300;
 const cols=G.planets.filter(p=>p.owner===0&&p.gov&&!isGas(p)).sort((a,b)=>stab(a)-stab(b)||b.pop-a.pop);
 let bld=0,prj=0;
 const W={minero:{mines:.55,fac:.95,labs:1.8},industrial:{mines:.95,fac:.55,labs:1.7},cientifico:{mines:1.1,fac:1,labs:.58},fortaleza:{mines:1,fac:1,labs:1.6},astillero:{mines:.8,fac:.85,labs:1.7}};
 for(const p of cols){let act='',bHere=0;const st_=stab(p);
  if(st_<38&&p.def<capDef(p)&&f.cr-strCost(0,'def').cr>=res&&buildStr(p,'def',1)){bHere++;bld++;act='Reforzando defensas'}
  if(!p.clr&&(p.obs||[]).length&&(p.pop>=maxPop(p)*.55||f.cr>=res+340)){const ok=(p.obs||[]).find(k=>canClear(p,k)&&f.cr-OBST[k].cr>=res);if(ok&&startClear(p,ok)){prj++;act='Despejando '+OBST[ok].n.toLowerCase()}}
  if(!act&&p.bio){const bi=BIOS[p.bio],pos=Object.values(bi.b).some(v=>v>1)||(bi.st||0)>0;
   if(p.bioSt==='nat'&&canBio(p,'est')&&f.cr-BIO_COST.est.cr>=res+140&&bioAct(p,'est')){prj++;act='Estudiando biosfera'}
   else if(pos&&p.bioSt==='con'&&canBio(p,'apr')&&f.cr-BIO_COST.apr.cr>=res+220&&bioAct(p,'apr')){prj++;act='Biosfera aprovechada'}}
  if(!act&&!p.terra&&hab(p,0)<.65&&canTerra(p)&&f.cr-terraCost(0).cr>=res+360&&buildTerra(p)){prj++;act='Terraformando';pushNotif('gov','bio','Terraformación iniciada',p.name+' · Gobernador',{p:p.id})}
  if(!act&&!p.exc&&!p.excDone&&canExc(p)&&f.cr-EXC_COST.cr>=res+200&&startExc(p)){prj++;act='Excavando ruinas';pushNotif('gov','star','Excavación iniciada',p.name+' · Gobernador',{p:p.id})}
  if(!act&&p.spec==='astillero'&&!p.yard&&canAfford(p,COST.yard)&&f.cr-COST.yard.cr>=res+120&&buildYard(p)){prj++;act='Astillero construido';pushNotif('gov','ship','Astillero construido',p.name+' · Gobernador',{p:p.id})}
  if(!act&&p.pop>=60&&(p.ub||[]).length<ubMax(p)&&f.cr>=res+340){
   const pref=p.spec==='minero'?['refineria','ascensor','logistica','monumento']:p.spec==='industrial'?['complejo','ascensor','bolsa','arcologia']:p.spec==='cientifico'?['centro','academia','observa','arcologia','monumento']:p.spec==='fortaleza'?['bastion','escudo','monumento','ascensor']:p.spec==='astillero'?['ascensor','logistica','escudo']:st_<48?['monumento','arcologia','bolsa']:['bolsa','centro','arcologia','monumento'];
   const uk=pref.find(k=>canUb(p,k)&&f.cr-ubCost(0,k).cr>=res+100);
   if(uk&&buildUb(p,uk)){prj++;act=UBLD[uk].n;pushNotif('gov','pl',UBLD[uk].n,p.name+' · Gobernador',{p:p.id})}}
  const w=W[p.spec]||{mines:.85,fac:.85,labs:1.35};
  const wantDef=p.spec==='fortaleza'?Math.ceil(capDef(p)*.8):Math.min(capDef(p),3+Math.floor(p.pop/50));
  if(bHere<3&&p.def<wantDef&&f.cr-strCost(0,'def').cr>=res&&buildStr(p,'def',1)){bHere++;bld++}
  while(bHere<3&&f.cr>res){
   const ord=['mines','fac','labs'].filter(k=>p[k]<cap(p)&&f.cr-strCost(0,k).cr>=res).sort((a,b)=>p[a]*w[a]-p[b]*w[b]);
   if(!ord.length||!ord.some(k=>buildStr(p,k,1)))break;
   bHere++;bld++}
  if(bHere&&!act)act=`+${bHere} edificio${bHere>1?'s':''}`;
  if(!act){const lim=cap(p);act=p.mines>=lim&&p.fac>=lim&&p.labs>=lim?'Capacidad completa':f.cr<=res+20?'Respetando reserva':'Al día'}
  p.govLast=act}
 G.govTurn={bld,prj};return G.govTurn}
function buildYard(p){if(p.yard||!canAfford(p,COST.yard))return false;G.f[p.owner].cr-=COST.yard.cr;spendOre(p,COST.yard.ore);p.yard=true;return true}
function buildTerra(p){const c=terraCost(p.owner);if(!canTerra(p))return false;G.f[p.owner].cr-=c.cr;spendOre(p,c.ore);p.terra=true;return true}

function sensors(o){const m=(hasDoc(o,'dis1')?1.25:1)*(hasAsc(o,'energetica')?1.3:1)*(hasRelic(o,'baliza')?1.35:1);
 return[...G.planets.filter(p=>p.owner===o).map(p=>[p.x,p.y,140*B(o,'scan')*pm(p,'scan')*m]),...G.ships.filter(s=>s.owner===o).map(s=>[s.x,s.y,shSt(s).scan])]}
function seen(p){const first=!G.known[p.id];
 G.known[p.id]={o:p.owner,pop:Math.round(p.pop),def:Math.ceil(p.def),yard:p.yard,t:G.turn};if(p.mix)G.known[p.id].mix={...p.mix};
 if(first&&G.turn>1&&inR.has(p.id)&&p.owner<0&&!isGas(p)&&hab(p,0)>=.6){
  log(`Escáneres descubren un mundo habitable en ${p.name} (${PTYPES[p.ptype].n.toLowerCase()}, ${Math.round(hab(p,0)*100)} %).`,'g',p.id);
  pushNotif('col','pl','Mundo habitable: '+p.name,`${PTYPES[p.ptype].n} · ${Math.round(hab(p,0)*100)} %`,{p:p.id});
  if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#7be08f')}}
function updVis(){const src=sensors(0),allVis=G.planets.some(p=>p.owner===0&&p.megaDone==='matriz'&&p.mv!=='b');inR=new Set();visS=new Set();
 const intel=o=>o>0&&G.dip&&G.dip[o]&&(G.dip[o].ally||(G.dip[o].spy||0)>G.turn);
 const see=(x,y)=>{if(allVis)return true;return src.some(([a,b,r])=>(a-x)**2+(b-y)**2<=r*r)};
 for(const p of G.planets)if(p.owner===0||intel(p.owner)||see(p.x,p.y)){inR.add(p.id);seen(p)}
 const tel=RU(0)==='tel',see2=(x,y)=>tel&&src.some(([a,b,r])=>(a-x)**2+(b-y)**2<=4*r*r);
 for(const s of G.ships)if(s.owner===0||intel(s.owner)||see(s.x,s.y)||see2(s.x,s.y))visS.add(s.id);
 if(G.dip)for(let i=1;i<G.f.length;i++){const d=G.dip[i];if(!d.met&&G.f[i].alive&&(G.ships.some(s=>s.owner===i&&visS.has(s.id))||G.planets.some(p=>p.owner===i&&inR.has(p.id)))&&!(typeof ctSee==='function'&&ctSee(i)))meetEmp(i)}}
// primer contacto cerrado: ya se puede hablar con el imperio i
function meetEmp(i){const d=G.dip[i];d.met=true;d.since=G.turn;if(RU(0)==='dipl'||RU(i)==='dipl')d.op=Math.min(100,d.op+20);G.events.push({k:'contact',o:i});log(`Primer contacto con ${emp(i)}.`,'g');moment(`Primer contacto con ${empA(i)}.`)}

function econ(p){const f=G.f[p.owner],sg=besieged(p),m=mineRate(p)*(sg?.5:1);
 if(sg&&!p.sgOn&&p.owner===0)log(`¡${p.name} está bajo asedio! Su producción cae a la mitad y sus defensas se desgastan hasta que lo liberes.`,'r',p.id);p.sgOn=sg;
 // el asedio desgasta las defensas: −10 % por turno (mitad con Escudo planetario)
 const sh=hasUb(p,'escudo');
 if(sg)p.def=Math.max(0,p.def*(sh?.95:.9)-(sh?.25:.5));
 if(sg){p.pop*=sh?.985:.97;if(Math.random()<(sh?.15:.3)){const k=['mines','fac','labs'].sort((a,b)=>p[b]-p[a])[0];if(p[k]>0)p[k]--}}
 const raw=m*.6,fv=Math.min(p.dOre,raw),mo=fv+(raw-fv)*DEEP_MINE;
 p.ore+=mo;p.dOre-=fv;
 if(p.dCry>0){const cc=Math.min(p.dCry,m*CRY_MINE);p.dCry-=cc;f.cry=(f.cry||0)+cc*(RU(p.owner)==='cri'?2:1)}
 if(p.dGas>0){const gg=Math.min(p.dGas,m*GAS_MINE);p.dGas-=gg;f.gas=(f.gas||0)+gg}
 if(p.dMo>0){const mm=Math.min(p.dMo,m*MO_MINE);p.dMo-=mm;f.mo=(f.mo||0)+mm}
 const inc=income(p)*(sg?.5:1);f.cr+=p.owner?inc*DF().inc:inc;
 if(sg){const sq=G.ships.find(s=>s.at===p.id&&s.owner>=0&&T[s.type].atk>0&&RU(s.owner)==='saq'&&hostile(s.owner,p.owner));if(sq){const ro=Math.min(p.ore,10);p.ore-=ro;G.f[sq.owner].cr+=inc*.5+ro}}
 stepSurface(p);
 if(p.terra){const trg=domR(p).temp,df=trg-p.temp,rate=hasAsc(p.owner,'biologica')?10:5;if(df)p.temp+=Math.sign(df)*Math.min(rate,Math.abs(df));syncType(p);
  if(p.temp===trg){const tx=(p.feats||[]).indexOf('toxica');if(tx>=0)p.feats.splice(tx,1);p.terra=false;if(p.owner===0){log(`Terraformación completada en ${p.name}: ${p.temp}° (${PTYPES[p.ptype].n.toLowerCase()}).`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#7be08f');if(typeof playSfx==='function')playSfx('col')}}}
 if(p.exc&&--p.exc.left<=0){p.exc=null;p.excDone=true;if(p.owner===0&&typeof precDig==='function')precDig(p);const rk=grantRelic(p.owner),rt=Math.random()<.55||!rk?grantRareTech(p.owner):null;
  if(p.owner===0){if(rk){log(`¡Excavación en ${p.name} descubre una Reliquia: ${RELICS[rk].n}!`,'g',p.id);moment(`Hallazgo arqueológico en ${p.name}: ${RELICS[rk].n}.`,'g')}
   if(rt){log(`¡Tecnología rara descubierta en ${p.name}: ${RTECH[rt].n} (${RTECH[rt].d})!`,'g',p.id);moment(`Tecnología rara en ${p.name}: ${RTECH[rt].n}.`,'g')}
   if(!rk&&!rt){f.cr+=220;f.rp+=100;log(`Excavación en ${p.name} completada: +220 cr y +100 ciencia.`,'g',p.id)}
   if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#f4c14e');if(typeof playSfx==='function')playSfx('col')}}
 if(p.mega&&typeof megaStep!=='function'&&--p.mega.left<=0){const mk=p.mega.k;p.mega=null;p.megaDone=mk;
  if(p.owner===0){log(`¡Megaproyecto completado en ${p.name}: ${MEGAS[mk].n}!`,'g',p.id);moment(`Completas el megaproyecto ${MEGAS[mk].n} en ${p.name}.`,'g');if(typeof addFx==='function')addFx('pulse',p.x,p.y,MEGAS[mk].col);if(typeof playSfx==='function')playSfx('col')}}
 if(stab(p)<25&&p.pop>20&&Math.random()<.25){p.pop=Math.max(10,p.pop*.92);p.def=Math.max(0,p.def-1);
  if(p.owner===0)log(`Disturbios por baja estabilidad en ${p.name}: baja la población y las defensas.`,'r',p.id)}
 let g=growth(p);const mp=maxPop(p);
 if(g>0&&RU(p.owner)==='lito'&&p.ore>30&&p.pop<mp){p.ore-=Math.min(p.ore,p.pop*.03);g*=1.2}
 p.pop+=g>0?p.pop*g*Math.max(0,1-p.pop/mp):p.pop*g;
 if(p.pop>mp)p.pop-=(p.pop-mp)*.1;
 stepMix(p);
 p.built=0;
 if(p.pop<1){if(p.owner===0)log(p.name+' ha quedado deshabitado.','r',p.id);OWNV++;p.owner=-1;p.pop=0;p.mix=null;p.emb=null;p.def=0;p.spec=null;p.ub=[];p.terra=false;p.exc=null;p.mega=null;p.queue=[];p.lastShip=null}
 return inc}
// Movimiento por turno: dentro de un sistema a velocidad sublumínica (SLK) hasta un punto de salto,
// y de ahí por el hiperespacio hasta el punto de entrada del siguiente sistema.
// live=false simula sin efectos (estimar turnos y dibujar rutas).
const MPATH=new Map();
function advance(s,live,rec){if(s.at!=null){const p=P(s.at);s.sys=p.sys;s.hop=null}
 let tau=1,g=0;const fv=Math.min(shSt(s).spd,s.cap||1e9),sv=fv*SLK,wp=rec||(live?[]:null);
 const go=(tx,ty,v)=>{const dd=Math.hypot(tx-s.x,ty-s.y);if(live&&dd>1e-3)s.ang=Math.atan2(ty-s.y,tx-s.x);if(dd<=v*tau+1e-6){tau-=v>0?dd/v:tau;s.x=tx;s.y=ty;if(wp)wp.push([tx,ty]);return true}
  if(v>0){s.x+=(tx-s.x)/dd*v*tau;s.y+=(ty-s.y)/dd*v*tau}tau=0;return false};
 while(tau>1e-4&&g++<16){
  if(s.sys==null){if(s.hop==null)break;const e=jumpPt(s.hop,s.hf!=null?s.hf:s.hop);if(!go(e.x,e.y,fv))break;s.sys=s.hop;s.hop=null;if(live)enterSys(s);continue}
  if(s.dest==null)break;
  const d=P(s.dest);
  if(d.sys===s.sys){s.at=null;if(!go(d.x,d.y,sv))break;s.at=d.id;s.dest=null;s.goal=null;s.cap=null;if(live)arriveAt(s,d);break}
  const r=sysRoute(s.sys,d.sys,s.owner);
  if(!r||!r.length){if(live)stuck(s);else s.dest=null;if(s.dest==null||P(s.dest).sys!==s.sys)break;continue}
  const nx=r[0],wm=wormOf(s.sys)===nx,jp=wm?wormPt(s.sys):jumpPt(s.sys,nx);s.at=null;
  if(!go(jp.x,jp.y,sv))break;
  if(wm){const e=wormPt(nx);s.x=e.x;s.y=e.y;s.sys=nx;if(wp)wp.push(null,[e.x,e.y]);if(live){if(s.owner===0)log(`${s.name} cruza el agujero de gusano hacia ${SY(nx).name}.`,'g');enterSys(s)}break}
  s.hf=s.sys;s.hop=nx;s.sys=null}
 if(live&&!rec&&wp.length)MPATH.set(s.id,wp)}
// al entrar en un sistema de paso, las naves armadas hostiles en sus planetas cortan el camino y obligan a combatir
function enterSys(s){if(s.dest==null)return;const d=P(s.dest);if(d.sys===s.sys)return;
 const by={};for(const x of G.ships)if(x.at!=null&&T[x.type].atk>0&&hostile(s.owner,x.owner)&&P(x.at).sys===s.sys)by[x.at]=(by[x.at]||0)+shSt(x).atk;
 const ks=Object.keys(by);if(!ks.length)return;const tg=+ks.sort((a,b)=>by[b]-by[a])[0];
 if(s.owner===0)log(`${s.name} es interceptada en ${SY(s.sys).name}: naves hostiles cierran el paso y la obligan a combatir en ${P(tg).name}.`,'r',tg);
 s.dest=tg;s.goal=tg}
function arriveAt(s,d){if(s.owner===0){log(s.name+' llega a '+d.name+'.','',d.id);arrive(d,s)}
 // la IA no resuelve anomalías: los Tharn sacan un botín la primera vez que llegan a un mundo libre
 if(isBot(s.owner)&&d.owner<0&&RU(s.owner)==='saq'){const f=G.f[s.owner];if(!f.saq)f.saq=[];if(!f.saq.includes(d.id)){f.saq.push(d.id);if(Math.random()<.5)f.cr+=10}}}
// sin ruta posible: se queda en el planeta más cercano del sistema en el que está
function stuck(s){const ps=SY(s.sys).pl.map(P),ok=ps.filter(q=>canEnter(s.owner,q)),q=nearest(s,ok.length?ok:ps);
 if(s.owner===0&&s.dest!=null&&(!q||q.id!==s.dest))log(`${s.name} no encuentra paso hacia ${P(s.dest).name} y se detiene en ${SY(s.sys).name}.`,'r',q?q.id:null);
 s.dest=q?q.id:null;s.goal=s.dest;s.cap=null}
function move(){MPATH.clear();
 for(const s of G.ships){if(T[s.type].fixed)continue;const hyp=s.at==null&&s.sys==null&&s.hop!=null;if(s.dest==null&&!hyp)continue;
  if(s.dest!=null&&s.at!=null&&!canEnter(s.owner,P(s.dest))){s.dest=null;s.goal=null;s.cap=null;continue}
  advance(s,true)}}
// simulación de un viaje: turnos, puntos del trazado y posición al final de cada turno
function simTrip(s,pid,cap){const c={id:s.id,owner:s.owner,type:s.type,lv:s.lv,x:s.x,y:s.y,at:s.at,sys:s.sys,hop:s.hop,hf:s.hf,dest:pid,cap:cap!==undefined?cap:s.cap};
 const pts=[[c.x,c.y]],ticks=[];let n=0;
 if(pid==null||c.at===pid)return{n:0,ok:pid!=null,pts,ticks};
 while(n<80){n++;advance(c,false,pts);ticks.push([c.x,c.y]);pts.push([c.x,c.y]);if(c.at===pid||c.dest==null)break}
 return{n,ok:c.at===pid,pts,ticks}}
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

// un edicto a la vez, el que mejor le va, cuando le sobra cohesión después de la siguiente doctrina
function edictsAI(o){const f=G.f[o];if(!f.edicts)f.edicts=[];if(f.edicts.length||G.turn%5!==o%5||(f.coh||0)<EDICT_ACT+20||((f.doc||[]).length<12&&(f.coh||0)<docCost((f.doc||[]).length)*.5+EDICT_ACT)||cohRate(o)<5)return;
 const l={agresivo:['asalto','forjas','memoria','transito'],cientifico:['memoria','coordina','forjas','transito'],mercader:['transito','forjas','memoria','coordina'],diplomatico:['memoria','transito','coordina','forjas'],expansionista:['coordina','forjas','salto','memoria']}[RC(o).pers]||['memoria','transito'];
 const k=l.find(k=>edictOk(o,k));if(k)toggleEdict(o,k)}

function ai(o){
 const f=G.f[o],pers=RC(o).pers,mine=G.planets.filter(p=>p.owner===o).sort((a,b)=>b.pop-a.pop),myS=G.ships.filter(s=>s.owner===o&&!isSta(s));
 if(canUnlockDoc(o)){const pref=({agresivo:['sup','exp','pro','dis'],expansionista:['exp','sup','pro','dis'],cientifico:['dis','pro','exp','sup'],mercader:['pro','dis','exp','sup'],diplomatico:['pro','exp','dis','sup']})[RC(o).pers]||['pro','sup','dis','exp'];
  for(const tr of pref){const idx=DOCTRINES[tr].perks.findIndex((_,j)=>canPickPerk(o,tr,j));if(idx>=0){unlockPerk(o,tr,idx);break}}}
 if(canAscend(o)){const ap=({agresivo:'energetica',cientifico:'energetica',mercader:'sintetica',diplomatico:'sintetica',expansionista:'biologica'})[RC(o).pers]||'sintetica';pickAsc(o,ap)}
 autoScience(o,true);governmentAI(o);edictsAI(o);
 // mundos especiales: hábitats en gigantes gaseosos propios, ciudad en los más poblados y vergel en mundos perfectos; compra lo que le falte
 if(f.cr>800&&techSum(o)>=7&&!G.planets.some(q=>q.wk&&q.wk.o===o)){
  const go=(k,l)=>{for(const q of l){const w=wcWhy(q,k,o);if(w&&w!=='Faltan recursos')continue;const c=wcCost(q,k,o),y=wcPay(q,k,o),d={ore:Math.ceil(c.ore-oreAvail(y)),cry:Math.ceil(c.cry-(f.cry||0)),gas:Math.ceil(c.gas-(f.gas||0))};
    let need=c.cr+120;for(const x in d)if(d[x]>0)need+=d[x]*mktPrice(x,false)*1.3;if(f.cr<need)return false;
    if(d.ore>0)buyOre(y,d.ore);if(d.cry>0)buyCry(o,d.cry);if(d.gas>0)buyGas(o,d.gas);return startWorld(q,k,o)}return false};
  go('habitat',G.planets.filter(q=>isGas(q)&&q.owner<0&&sysOwnS(q.sys)===o))||go('ciudad',mine.filter(q=>q.pop>=220))||go('vergel',mine.filter(q=>!needsTerra(q)))}
 for(const p of mine){p.tax=p.pop>maxPop(p)*.85?14:8;
  if(!p.spec&&p.pop>=70){const cnt=k=>mine.filter(x=>x.spec===k).length;
   if(p.yard&&cnt('astillero')<1)p.spec='astillero';
   else if((p.feats||[]).includes('ruinas')||(p.feats||[]).includes('hogar')||(cnt('cientifico')<2&&p.labs>=6))p.spec='cientifico';
   else if(p.dOre>1200&&cnt('minero')<2)p.spec='minero';
   else if(p.fac>=12&&cnt('industrial')<2)p.spec='industrial'}}
 // si sobra dinero, compra recursos en el mercado galáctico; si le faltan créditos y sobra mineral, exporta
 if(f.cr<240){const rp=mine.filter(p=>p.ore>850).sort((a,b)=>b.ore-a.ore)[0];if(rp)mktSell('ore',120,rp.id,o)}
 {
  if(f.cr>900&&(f.cry||0)<60)buyCry(o,Math.min(35,Math.floor((f.cr-800)/Math.max(1,mktPrice('cry',false)))));
  if(f.cr>1100&&(f.gas||0)<40)buyGas(o,Math.min(22,Math.floor((f.cr-950)/Math.max(1,mktPrice('gas',false)))));
  if(f.cr>1500&&(f.mo||0)<25)buyMo(o,Math.min(12,Math.floor((f.cr-1300)/Math.max(1,mktPrice('mo',false)))));
  if(f.cr>1200)for(const y of mine.filter(p=>p.yard&&p.ore<250)){const n=Math.min(250-y.ore,Math.floor((f.cr-1000)/Math.max(1,mktPrice('ore',false))));if(n>0)buyOre(y,n)}
 }
 const cols=myS.filter(s=>s.type==='col'),cars=myS.filter(s=>s.type==='car'),free=G.planets.filter(p=>p.owner<0&&!isGas(p)&&!(sysOwner(p)>=0&&sysOwner(p)!==o));
 const colLim=pers==='expansionista'?4:3;
 let nWar=myS.filter(s=>T[s.type].atk>0).length,nTro=myS.filter(s=>T[s.type].troop).length;
 // transportes que quiere tener: los que pida su objetivo de guerra o el planeta que ya asedia (hasta 24)
 let needTro=f.war&&P(f.war.tg).owner>=0?troopsNeed(P(f.war.tg),o):0;
 for(const q of G.planets)if(q.owner>=0&&q.owner!==o&&hostile(o,q.owner)&&q.pop>=25&&myS.some(x=>x.at===q.id&&T[x.type].atk>0))needTro+=troopsNeed(q,o);
 const wantTro=Math.min(30,Math.max(Math.min(3,1+Math.floor(nWar/5)),needTro+1));
 for(const y of mine.filter(p=>p.yard).flatMap(p=>Array(buildLim(p)).fill(p))){
  if(cols.length<Math.min(colLim,free.length)&&y.pop>90){const c=buildShip(y,'col');if(c)cols.push(c)}
  else if(mine.length>=2&&cars.length<Math.max(1,Math.floor(mine.length/4))&&f.cr>260&&mine.some(p=>p.ore>300)&&y.ore<180){const ca=buildShip(y,'car');if(ca){ca.auto=true;cars.push(ca)}}
  else if(G.turn>12&&nWar>=3&&nTro<wantTro&&f.cr>T.tro.cr+60){if(buildShip(y,'tro'))nTro++}
  else if(G.turn>4){const vt=k=>{const t=(f.tpls||[]).find(t=>t.h===k);return t&&dsgReqOk(o,t)?k+'@'+t.id:k},best=['aco','des','cru','fra'].flatMap(k=>vt(k)===k?[k]:[vt(k),k]).find(k=>unl(o,k)&&f.cr>=shipCost(y,k).cr*(k.includes('@')?1.3:0)&&oreAvail(y)>=shipCost(y,k).ore&&(f.cry||0)>=shipCost(y,k).cry&&(f.gas||0)>=(shipCost(y,k).gas||0)&&(f.mo||0)>=(shipCost(y,k).mo||0))||'fra';if(!buildShip(y,best)&&G.turn%3===0&&f.cr>shipCost(y,'fra').cr*2)buildShip(y,'fra')}}
 // cargueros de la IA: usan logística automática
  for(const ca of cars){if(!ca.auto&&!ca.route)ca.auto=true;if(ca.auto)autoFreighter(ca)}
 if(f.cr>700){const c=mine.find(p=>!p.yard&&p.pop>80&&p.ore>=150);if(c)buildYard(c)}
 // estaciones: una nueva en el planeta más expuesto y módulos o mejoras para las que hay
 if(f.cr>480&&staCount(o)<maxSta(o)){const foes=G.planets.filter(q=>q.owner>=0&&q.owner!==o);const cp=mine.filter(p=>!staAt(p)&&p.pop>60&&canSta(p,o)).sort((a,b)=>Math.min(...foes.map(q=>dst(a,q)),9e9)-Math.min(...foes.map(q=>dst(b,q)),9e9))[0];if(cp)buildSta(cp,o)}
 else if(f.cr>420){const mOrd=pers==='mercader'?['lon','neu','bat','pro','mue','rad']:pers==='cientifico'?['neu','rad','lon','bat','pro','mue']:['bat','pro','lon','neu','mue','rad'];
  for(const s of G.ships.filter(s=>s.owner===o&&isSta(s))){if(s.mods.length<s.slv){const k=mOrd.find(k=>!s.mods.includes(k)&&(!STAMOD[k].tec||hasSci(o,STAMOD[k].tec)));if(k&&addMod(s,k))break}else if(f.cr>650&&upSta(s))break}}
 // superficie: despejar obstáculos y estudiar o aprovechar biosferas cuando sobra dinero
 if(f.cr>320){const cp=mine.filter(p=>!p.clr&&p.obs.length&&p.pop>40).sort((a,b)=>b.pop-a.pop)[0];if(cp){const k=cp.obs.find(k=>canClear(cp,k));if(k)startClear(cp,k)}}
 if(f.cr>260)for(const p of mine.filter(p=>p.bio)){const bi=BIOS[p.bio],bad=Object.values(bi.b).every(v=>v<1)&&!(bi.st>0);
  if(bad&&p.bioSt==='con'&&canBio(p,'err')){bioAct(p,'err');break}if(canBio(p,'est')){bioAct(p,'est');break}if(!bad&&f.cr>500&&canBio(p,'apr')){bioAct(p,'apr');break}}
 if(f.cr>200)for(const p of mine.filter(p=>p.prim&&p.prim.st==='nat')){primAct(p,pers==='agresivo'?'exp':pers==='cientifico'?'pro':'int');break}
 if(TL(o,'bio')>=TERRA_REQ&&f.cr>850){const tp=mine.find(p=>!p.terra&&needsTerra(p,o)&&(Math.abs(p.temp-domR(p).temp)>=20||(p.feats||[]).includes('toxica'))&&canTerra(p));if(tp)buildTerra(tp)}
 if(f.cr>350){const ep=mine.find(p=>canExc(p));if(ep)startExc(ep)}
 if(f.cr>520){const up=mine.find(p=>p.pop>=55&&(p.ub||[]).length<ubMax(p));
  if(up){const pref=up.spec==='cientifico'?['centro','academia','observa','arcologia','monumento']:up.spec==='minero'?['refineria','ascensor','bolsa','escudo']:up.spec==='astillero'||up.spec==='industrial'?['ascensor','complejo','bolsa','escudo']:up.spec==='fortaleza'?['bastion','escudo','ascensor','monumento']:pers==='cientifico'?['centro','academia','observa','arcologia','monumento']:pers==='mercader'?['mercado','bolsa','complejo','ascensor','arcologia']:pers==='agresivo'?['complejo','refineria','ascensor','escudo','monumento']:pers==='expansionista'?['clinica','bolsa','arcologia','refineria','centro','monumento']:['bolsa','mercado','academia','centro','arcologia','monumento'];
   const uk=pref.find(k=>canUb(up,k))||Object.keys(UBLD).find(k=>canUb(up,k));if(uk)buildUb(up,uk)}}
 if(typeof megaAI==='function')megaAI(o,f,mine,pers);
 else if(techSum(o)>=MEGA_REQ&&f.cr>1500){const mp=mine.find(p=>p.yard&&!p.mega&&!p.megaDone);if(mp){const mk=['recolector','megaast','matriz'].find(k=>canMega(mp,k));if(mk)startMega(mp,mk)}}
 const w=k=>k==='labs'?(pers==='cientifico'?1.35:2):k==='fac'?(pers==='mercader'?.78:1):1;
 const reserve=G.turn>4?T[['aco','des','cru','fra'].find(k=>unl(o,k))].cr+30:60;
 for(const p of mine){let k=0;while(k++<30&&f.cr>reserve){const ord=['mines','fac','labs'].sort((a,b)=>p[a]*w(a)-p[b]*w(b));if(!ord.some(x=>buildStr(p,x,1)))break}
  if(p.def<Math.min(capDef(p),G.turn/2)&&f.cr>80)buildStr(p,'def',2)}
 const taken=new Set(cols.filter(c=>c.goal!=null||c.dest!=null).map(c=>c.goal??c.dest));
 const sendToward=(s,tg)=>sendShipPath(s,tg.id);
 const reachFrom=(fromId,tgId)=>!isLanes()||!!findPath(fromId,tgId,o);
 const pick=s=>{const cm=cargoMix(s),cands=G.planets.filter(q=>q.owner<0&&!(staAt(q)&&staAt(q).owner!==o)&&!(sysOwner(q)>=0&&sysOwner(q)!==o)&&!isGas(q)&&!taken.has(q.id)&&!G.ships.some(x=>x.at===q.id&&x.owner<0)).sort((a,b)=>(dst(s,a)+(400-maxPopM(a,o,cm))*.6)-(dst(s,b)+(400-maxPopM(b,o,cm))*.6));
  for(const t of cands){if(sendToward(s,t)){taken.add(t.id);break}}};
 for(const s of cols){if(s.dest!=null||s.at==null)continue;const p=P(s.at);
  if(s.cargo.pop>0){if(p.owner<0)unload(s,p);else pick(s)}
  else if(p.owner===o&&p.pop>50){take(s,p,'pop',Math.min(80,p.pop-35));take(s,p,'ore',30);pick(s)}
  else{const h=nearest(s,mine.filter(q=>q.pop>60));if(h&&h.id!==p.id)sendToward(s,h)}}
 const war=myS.filter(s=>T[s.type].atk>0),idle=war.filter(s=>s.dest==null&&s.at!=null);
 for(const s of idle){const pl=P(s.at);if(pl.owner===o&&pl.yard&&f.cr>280&&upgradeDiff(s)>=2)upgradeShip(s,pl)}
 // almirantes
 if(f.cr>550&&war.length>=5&&admCount(o)<maxAdm(o)){const c=war.filter(s=>!s.adm).sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];if(c)recruitAdm(c,RC(o).pers==='agresivo'?'ofe':'ten')}
 const criShip=G.crisis&&G.crisis.active?G.ships.find(s=>s.type==='cri_q'&&s.at!=null):null;
 if(criShip&&idle.length>=3){const tg=P(criShip.at);for(const s of idle)if(s.at!==tg.id){s.post='agr';sendToward(s,tg)}return}
 // frente común contra la amenaza de media partida: van juntas las naves libres
 {const m=typeof midFoe==='function'?midFoe(o):null;if(m&&idle.length>=2){const tg=P(m.at);for(const s of idle)if(s.at!==tg.id&&s.hp>s.mhp*.6){s.post='agr';sendToward(s,tg)}}}
 const foeAt=(p,r)=>G.ships.filter(x=>T[x.type].atk>0&&hostile(o,x.owner)&&(r?dst(x,p)<=r:x.at===p.id)).reduce((a,x)=>a+shSt(x).atk,0);
 const p_def=p=>p.def*2*(1+.12*TL(p.owner,'ing'))*pm(p,'def');
 const defOf=p=>p.def*2*(1+.12*TL(p.owner,'ing'))*pm(p,'def')+G.ships.filter(x=>x.at===p.id&&x.owner===p.owner&&T[x.type].atk>0).reduce((a,x)=>a+shSt(x).atk,0);
 // 0. retirada: naves muy dañadas lejos de sus planetas vuelven a reparar a uno propio
 for(const s of idle){if(s.hp>=s.mhp*.5||(s.at!=null&&P(s.at).owner===o))continue;const dp=nearest(s,mine);if(dp)sendToward(s,dp)}
 let pool=idle.filter(s=>s.dest==null&&(P(s.at).owner===o||!(P(s.at).owner>=0&&hostile(o,P(s.at).owner))));
 // 1. defender los planetas propios amenazados
 // amenaza real: naves enemigas que están en el planeta, van hacia él o están a punto de llegar
 const incoming=p=>G.ships.filter(x=>T[x.type].atk>0&&hostile(o,x.owner)&&(x.at===p.id||x.dest===p.id||x.goal===p.id||(x.at==null&&dst(x,p)<=80))).reduce((a,x)=>a+shSt(x).atk,0);
 const thr=mine.map(p=>({p,a:incoming(p)})).filter(x=>x.a>p_def(x.p)).sort((a,b)=>b.p.pop-a.p.pop).slice(0,2);
 for(const {p,a} of thr){let got=G.ships.filter(x=>x.owner===o&&T[x.type].atk>0&&(x.at===p.id||x.dest===p.id||x.goal===p.id)).reduce((s,x)=>s+shSt(x).atk,0)+p.def*2;
  for(const s of pool.slice().sort((a,b)=>dst(a,p)-dst(b,p))){if(got>=a*1.1)break;if(s.at===p.id){got+=shSt(s).atk;pool=pool.filter(x=>x!==s);continue}if(dst(s,p)>450)continue;s.post='def';sendToward(s,p);if(s.dest!=null){got+=shSt(s).atk;pool=pool.filter(x=>x!==s)}}}
 // 2. flotas ya en un planeta enemigo: asedian y piden tropas
 for(const s of idle.filter(s=>{const q=P(s.at);return q.owner>=0&&hostile(o,q.owner)}))s.post='ase';
 const tros=myS.filter(s=>T[s.type].troop&&s.dest==null&&s.at!=null);
 for(const tg of G.planets.filter(q=>q.owner>=0&&hostile(o,q.owner)&&G.ships.some(x=>x.at===q.id&&x.owner===o&&T[x.type].atk>0))){
  if(tg.def>=1||G.ships.some(x=>x.at===tg.id&&x.owner===tg.owner&&T[x.type].atk>0))continue; // primero se gana la órbita
  const need=troopsNeed(tg,o)-G.ships.filter(x=>x.owner===o&&T[x.type].troop&&(x.at===tg.id||x.goal===tg.id||x.dest===tg.id)).length;
  for(const t of tros.filter(t=>t.at!==tg.id).sort((a,b)=>dst(a,tg)-dst(b,tg)).slice(0,Math.max(0,need)))sendToward(t,tg)}
 // 3. ataque: reunir la flota en un planeta propio y lanzarla cuando haya ventaja clara
 if(f.war&&(P(f.war.tg).owner<0||!hostile(o,P(f.war.tg).owner)||P(f.war.rally).owner!==o||G.turn-f.war.t>40))f.war=null;
 const power=pool.reduce((a,s)=>a+shSt(s).atk,0);
 const atkR=pers==='agresivo'?1.15:(pers==='mercader'||pers==='diplomatico')?1.45:1.3;
 if(!f.war&&pool.length>=3){const c={x:pool.reduce((a,s)=>a+s.x,0)/pool.length,y:pool.reduce((a,s)=>a+s.y,0)/pool.length};
  const rallies=mine.filter(q=>!thr.some(x=>x.p===q));
  let cand=G.planets.filter(p=>p.owner>=0&&hostile(o,p.owner)&&defOf(p)*atkR<power+40&&rallies.some(r=>reachFrom(r.id,p.id)));
  // enemigo principal: el rival hostil más débil y cercano; se le persigue hasta acabar con él (se revisa cada 30 turnos)
  const fp=i=>G.ships.filter(x=>x.owner===i&&T[x.type].atk>0&&!isSta(x)).reduce((a,x)=>a+shSt(x).atk,0);
  if(!f.foe||!G.f[f.foe.o]||!G.f[f.foe.o].alive||!hostile(o,f.foe.o)||G.turn-f.foe.t>30){const my=fp(o)+1;let best=null,bv=9e9;
   for(const x of G.f){if(x.id===o||!x.alive||!hostile(o,x.id))continue;const ps=G.planets.filter(p=>p.owner===x.id);if(!ps.length)continue;
    const d=Math.min(...ps.map(p=>Math.min(...mine.map(q=>dst(p,q)),9e9))),v=fp(x.id)/my+d/600;if(v<bv){bv=v;best=x.id}}
   f.foe=best==null?null:{o:best,t:f.foe&&f.foe.o===best?f.foe.t:G.turn}}
  if(f.foe){const fc=cand.filter(p=>p.owner===f.foe.o);if(fc.length)cand=fc}
  const tg=nearest(c,cand,p=>defOf(p)*6-p.pop*.5);
  if(tg){const rally=nearest(tg,rallies.filter(q=>reachFrom(q.id,tg.id)));if(rally)f.war={tg:tg.id,rally:rally.id,t:G.turn}}}
 if(f.war){const tg=P(f.war.tg),rally=P(f.war.rally),at=pool.filter(s=>s.at===rally.id),gp=at.reduce((a,s)=>a+shSt(s).atk,0);
  const nt=troopsNeed(tg,o),tr=tros.filter(t=>t.at===rally.id).slice(0,nt);
  if(at.length>=2&&gp>=defOf(tg)*atkR+10&&(tr.length>=nt||G.turn-f.war.t>=12)){for(const s of at){s.post='eva';sendToward(s,tg)}
   for(const t of tr)sendToward(t,tg);f.war=null}
  else{for(const s of pool)if(s.at!==rally.id){s.post='agr';sendToward(s,rally)}
   for(const t of tros)if(t.dest==null&&t.at!==rally.id&&P(t.at).owner===o)sendToward(t,rally)}}
}

/* ---------- objetos espaciales de los sistemas: cinturones, asteroides, cometas… explotables con estaciones de extracción ---------- */
// S.ob = [{k,a,r,o}] (clave de SOBJ, ángulo, radio de su órbita y dueño de la estación: -1 sin explotar)
// tipos de sistema: aspecto propio y un modificador para los planetas que contiene (S.sv, null = corriente)
const SVAR={
 bin:{n:'Estrella binaria',w:13,b:{tax:1.1},d:'+10 % ingresos',x:'Una segunda estrella gira junto a la principal.'},
 pul:{n:'Púlsar',w:4,b:{sci:1.25,grow:.85},d:'+25 % ciencia · −15 % crecimiento',x:'Un astro muerto barre el sistema con haces de radiación.'},
 neb:{n:'Nebulosa interior',w:10,b:{sci:1.1},d:'+10 % ciencia',x:'Nubes de gas ionizado envuelven las órbitas.'},
 ion:{n:'Tormentas iónicas',w:6,b:{def:.8,sci:1.1},d:'−20 % defensas · +10 % ciencia',x:'Descargas eléctricas recorren el sistema.'},
 met:{n:'Sistema metálico',w:9,b:{mine:1.15},d:'+15 % minería · más asteroides',x:'Restos ricos en metales de un planeta que nunca llegó a formarse.'},
 dis:{n:'Disco protoplanetario',w:8,b:{mine:1.05,grow:1.05},d:'+5 % minería y crecimiento · más objetos',x:'Un disco de polvo y rocas en plena formación.'},
 fla:{n:'Fulguraciones estelares',w:6,b:{fac:1.12,grow:.92},d:'+12 % fábricas · −8 % crecimiento',x:'La estrella escupe llamaradas que alimentan la industria.'},
 oor:{n:'Nube de cometas',w:7,b:{grow:1.05},d:'+5 % crecimiento · más cometas',x:'Un halo de hielo rodea el sistema.'},
 rui:{n:'Megaestructura en ruinas',w:3,b:{sci:1.15,tax:1.05},d:'+15 % ciencia · +5 % ingresos',x:'Los restos de un anillo artificial de una era olvidada.'}};
const svOf=S=>S&&S.sv?SVAR[S.sv]:null;
const SOBJ={
 ast:{n:'Cinturón de asteroides',w:26,y:{ore:5},d:'Un anillo de rocas ricas en hierro y níquel rodea la estrella.'},
 met:{n:'Asteroide metálico',w:20,y:{ore:7},d:'Un pedrusco de metal casi puro del tamaño de una ciudad.'},
 cri:{n:'Asteroide cristalino',w:13,y:{cry:2},d:'Vetas de cristal estratégico atraviesan esta roca errante.'},
 com:{n:'Cometa helado',w:13,y:{sci:3},d:'Hielo primordial y compuestos orgánicos de la formación del sistema.'},
 gas:{n:'Nube de deuterio',w:14,y:{cr:5,gas:2},d:'Una nube de gas exótico y combustible pesado que se puede recolectar.'},
 geo:{n:'Geoda exótica',w:7,y:{cry:1,sci:2},d:'Una roca hueca tapizada de cristales que no existen en ningún planeta.'},
 pla:{n:'Planetoide helado',w:12,y:{ore:3,sci:1},d:'Un mundo enano de hielo y roca, demasiado pequeño para colonizarlo.'},
 pec:{n:'Pecio antiguo',w:9,y:{sci:2,ore:3},d:'Los restos de una nave de una civilización desaparecida.'},
 neg:{n:'Microagujero negro',w:5,y:{sci:5,mo:1},d:'Una singularidad diminuta y estable: fuente de materia oscura y física extrema.'}};
const OB_COST={cr:110,ore:50};
const obKey=(sid,i)=>sid*10+i;
const obPos=(S,ob)=>({x:S.x+Math.cos(ob.a)*ob.r,y:S.y+Math.sin(ob.a)*ob.r});
function genObs(force){if(!G||!G.sys)return;const homes=new Set(G.planets.filter(p=>p.owner>=0&&p.pop>=150).map(p=>p.sys));
 for(const S of G.sys){
  if(S.sv===undefined||force){const R=seeded((G.opt.seed||'x')+'|variante|'+S.id);S.sv=null;if(!homes.has(S.id)&&R()<.62){const tot=Object.values(SVAR).reduce((a,v)=>a+v.w,0);let q=R()*tot;for(const [k,v] of Object.entries(SVAR)){q-=v.w;if(q<=0){S.sv=k;break}}}
   S.sa=+(R()*Math.PI*2).toFixed(2);S.sh=Math.floor(R()*360)}
  if(S.ob&&!force)continue;const R=seeded((G.opt.seed||'x')+'|objetos|'+S.id);S.ob=[];
  const extra={met:['ast','met','met'],dis:['ast','pla','geo'],oor:['com','com','pla'],rui:['pec','pec'],neb:['gas'],pul:['neg']}[S.sv]||[];
  let n=homes.has(S.id)?1:(()=>{const q=R();return q<.22?0:q<.55?1:q<.82?2:q<.95?3:4})();
  const want=[];if(homes.has(S.id))want.push('ast');else{for(const k of extra)if(R()<.6)want.push(k);
   const tot=Object.values(SOBJ).reduce((a,o)=>a+o.w,0);while(want.length<n){let q=R()*tot,k='ast';for(const [kk,o] of Object.entries(SOBJ)){q-=o.w;if(q<=0){k=kk;break}}want.push(k)}}
  const radii=S.pl.map(id=>Math.hypot(P(id).x-S.x,P(id).y-S.y));
  for(let k of want.slice(0,6)){if(k==='ast'&&S.ob.some(o=>o.k==='ast'))k='met';
   let r=0;for(let t=0;t<40;t++){const c=6+R()*(RJ-10);if(radii.every(d=>Math.abs(d-c)>2.6)&&S.ob.every(o=>Math.abs(o.r-c)>(k==='ast'||o.k==='ast'?2.2:1.3))){r=c;break}}
   if(!r)r=RJ-4-S.ob.length*1.2;S.ob.push({k,a:+(R()*Math.PI*2).toFixed(2),r:+r.toFixed(2),o:-1})}}}
// el planeta que recibe el mineral: el tuyo más poblado del sistema o, si no hay, tu capital
function obHub(o,S){const own=S.pl.map(P).filter(p=>p.owner===o);const pool=own.length?own:G.planets.filter(p=>p.owner===o);return pool.sort((a,b)=>b.pop-a.pop)[0]||null}
const obYield=(o,k)=>{const m=(1+.08*TL(o,'ing')*(1)+(hasDoc(o,'pro1')?.1:0))*(k==='pec'&&RU(o)==='saq'?2:1),y=SOBJ[k].y,r={};for(const x in y)r[x]=+(y[x]*m).toFixed(1);return r};
function obWhy(o,S,ob){if(ob.o===o)return 'ya';if(ob.o>=0)return 'otro';if(sysOwnS(S.id)!==o)return 'sistema';const h=obHub(o,S);if(!h||!canAfford(h,OB_COST))return 'coste';return ''}
function buildOb(o,sid,i){const S=SY(sid),ob=S&&S.ob&&S.ob[i];if(!ob||obWhy(o,S,ob))return false;const h=obHub(o,S);G.f[o].cr-=OB_COST.cr;spendOre(h,OB_COST.ore);ob.o=o;
 if(ob.k==='pec'){h.ore+=60;G.f[o].rp+=60;if(o===0)log(`Al montar la estación en el ${SOBJ.pec.n.toLowerCase()} de ${S.name} recuperas +60 de mineral y +60 de ciencia.`,'g')}
 return true}
function obsOf(o){const r=[];for(const S of G.sys)for(let i=0;i<(S.ob||[]).length;i++)if(S.ob[i].o===o)r.push([S,S.ob[i],i]);return r}
function obTotals(o){const t={ore:0,cry:0,gas:0,mo:0,sci:0,cr:0};for(const [,ob] of obsOf(o)){const y=obYield(o,ob.k);for(const k in y)t[k]=(t[k]||0)+y[k]}return t}
function stepObs(){for(const S of G.sys){if(!S.ob)continue;const so=sysOwnS(S.id);
  for(const ob of S.ob){if(ob.o<0)continue;
   if(ob.o>=0&&(!G.f[ob.o]||!G.f[ob.o].alive)){ob.o=-1;continue}
   if(so>=0&&so!==ob.o){const old=ob.o;ob.o=so;if(old===0||so===0)log(`${so===0?'Tomas':`${NameOf(so)} ${vb(so,'toma','toman')}`} la estación de extracción del ${SOBJ[ob.k].n.toLowerCase()} de ${S.name}${old===0?'':''}.`,so===0?'g':'r');continue}
   const y=obYield(ob.o,ob.k),f=G.f[ob.o];if(y.cr)f.cr+=y.cr*(ob.o?DF().inc:1);if(y.sci)f.rp+=y.sci*(ob.o?DF().sci:1);if(y.cry)f.cry=(f.cry||0)+y.cry;if(y.gas)f.gas=(f.gas||0)+y.gas;if(y.mo)f.mo=(f.mo||0)+y.mo;if(y.ore){const h=obHub(ob.o,S);if(h)h.ore+=y.ore}}}
 // la IA explota los objetos de sus sistemas cuando le sobra dinero
 if(!isTuto())for(let o=0;o<G.f.length;o++){const f=G.f[o];if(!isBot(o)||!f.alive||f.cr<OB_COST.cr+260)continue;
  for(const S of G.sys){if(!S.ob||sysOwnS(S.id)!==o)continue;const i=S.ob.findIndex(ob=>ob.o<0);if(i>=0&&buildOb(o,S.id,i))break}}}
function endTurn(){
 if(G.over)return;OWNV++;closeCtx();if(typeof clearUndo==='function')clearUndo();const mark=G.log[0];
 for(const f of G.f)f.logUsed=0;
 if(!isTuto()){diplo();FH.step();stepWar();stepThreats()}
 {const taken=new Set(G.ships.filter(s=>s.owner===0&&s.auto&&s.type==='exp'&&s.dest!=null).map(s=>s.dest));
  for(const s of G.ships)if(s.owner===0&&s.auto&&s.type==='exp'&&s.dest==null)autoExplore(s,taken)}
 {const takenC=new Set(G.ships.filter(s=>s.owner===0&&s.type==='col'&&(s.goal!=null||s.dest!=null)).map(s=>s.goal??s.dest));
  for(const s of G.ships)if(s.owner===0&&s.auto&&s.type==='col')autoColonize(s,takenC)}
 for(const s of G.ships)if(s.owner===0&&s.route)stepFreighter(s);
 for(const s of G.ships)if(s.type==='car'&&s.auto)autoFreighter(s);
 if(!isTuto())for(let i=1;i<G.f.length;i++)if(G.f[i].alive)ai(i);
 if(typeof fltPre==='function')fltPre();
 move();
 for(const s of G.ships)if(s.owner===0&&s.auto&&s.type==='col')autoColonize(s);
 for(const s of G.ships)if(s.owner===0&&s.route)stepFreighter(s);
 for(const s of G.ships)if(s.type==='car'&&s.auto)autoFreighter(s);
 for(const p of G.planets)battle(p);
 if(!isTuto())stepGround();
 let inc=0;for(const p of G.planets)if(p.owner>=0){const r=econ(p);if(p.owner===0)inc+=r}
 stepObs();stepWorlds();
 for(const f of G.f){if(!f.alive)continue;const tn=tradeNet(f.id);f.trd=tn.tot;f.cr+=f.id?tn.tot*DF().inc:tn.tot;if(!f.id)inc+=tn.tot;
  if(f.id===0)for(const r of tn.routes){if(r.cut&&!r.src.tcut)log(`Ruta comercial de ${r.src.name} cortada: hay naves hostiles en el camino.`,'r',r.src.id);r.src.tcut=r.cut}}
 // mantenimiento de naves y estaciones: si no llega el dinero, las tripulaciones sin paga dañan las naves
 for(const f of G.f){if(!f.alive)continue;const u=upkeep(f.id);if(!f.id)inc-=Math.min(u,f.cr);if(f.cr>=u){f.cr-=u;if(f.id===0&&typeof dbtPay==='function'&&sitOn())dbtPay(true);continue}
  f.cr=0;if(f.id===0&&typeof dbtPay==='function'&&sitOn()&&!dbtPay(false)){log(`No tienes créditos para pagar el mantenimiento de la flota (${Math.round(u)} cr).`,'r');continue}
  for(const s of G.ships)if(s.owner===f.id&&!isSta(s))s.hp=Math.max(s.mhp*.25,s.hp-s.mhp*.05);
  if(f.id===0)log(`No tienes créditos para pagar el mantenimiento de la flota (${Math.round(u)} cr): tus naves se deterioran.`,'r')}
 for(const p of G.planets)if(p.owner===0&&p.yard&&p.queue&&p.queue.length){
  while(canBuildHere(p)&&p.queue.length){const nt=p.queue[0];if(!unl(0,nt)||!canAfford(p,shipCost(p,nt)))break;p.queue.shift();const sh=buildShip(p,nt);if(sh)log(`${sh.name} sale del astillero de ${p.name} (cola).`,'g',p.id)}}
 if(typeof fltPost==='function')fltPost();
 if(!isTuto()){if(typeof corpStep==='function')inc+=corpStep();if(typeof debStep==='function')inc+=debStep();if(typeof legStep==='function')legStep();if(typeof megaStep==='function')megaStep();inc+=stepAutoMarket(0);stepGovernors()}
 inc+=stepGovernment();
 stepRaces();
 for(const f of G.f){if(!f.alive)continue;f.coh=(f.coh||0)+cohRate(f.id);
  if(f.coh<0){f.coh=0;if(f.edicts&&f.edicts.length){f.edicts=[];if(f.id===0)log('Cohesión agotada: tus edictos activos se han suspendido.','r')}}
  stepScience(f);}

 for(const s of G.ships){if(s.owner<0||isSta(s))continue;const p=s.at!=null?P(s.at):null;
  if(p&&p.owner===s.owner){s.hp=Math.min(s.mhp,s.hp+s.mhp*(p.yard?.25:.1)*pm(p,'rep'));continue}
  if(s.ds&&(s.ds.a||[]).includes('nano'))s.hp=Math.min(s.mhp,s.hp+s.mhp*.1);
  if(s.ds&&(s.ds.d||[]).includes('regen'))s.hp=Math.min(s.mhp,s.hp+s.mhp*.06);
  if(hasRTech(s.owner,'nanorep'))s.hp=Math.min(s.mhp,s.hp+s.mhp*.08);
  if(RU(s.owner)==='flota')s.hp=Math.min(s.mhp,s.hp+s.mhp*.1);
  }
 // estaciones: se reparan solas y el Muelle repara a las naves propias en órbita
 for(const a of G.ships.filter(s=>isSta(s)&&(s.mods||[]).includes('col'))){const gp=P(a.at);if(gp){if(gp.dCry>0){const cc=Math.min(gp.dCry,CRY_COL);gp.dCry-=cc;G.f[a.owner].cry=(G.f[a.owner].cry||0)+cc}if(gp.dGas>0){const gg=Math.min(gp.dGas,GAS_COL);gp.dGas-=gg;G.f[a.owner].gas=(G.f[a.owner].gas||0)+gg}}}
 for(const a of G.ships.filter(isSta)){a.hp=Math.min(a.mhp,a.hp+a.mhp*.1);if(a.mods.includes('mue'))for(const s of G.ships)if(s.owner===a.owner&&s.at===a.at&&!isSta(s)){s.hp=Math.min(s.mhp,s.hp+s.mhp*.25)}}
 for(const a of G.ships.filter(s=>s.adm&&s.adm.t==='log'))for(const s of G.ships)if(s.owner===a.owner&&(a.at!=null?s.at===a.at:s.at==null&&Math.abs(s.x-a.x)<1&&Math.abs(s.y-a.y)<1))s.hp=Math.min(s.mhp,s.hp+s.mhp*.1);
 const was=G.f.map(f=>f.alive);
 // un imperio sin planetas cae, salvo que aún lleve colonos para refundarse; sus naves restantes se dispersan
 for(const f of G.f)f.alive=G.planets.some(p=>p.owner===f.id)||G.ships.some(s=>s.owner===f.id&&s.cargo&&s.cargo.pop>=COL_MIN);
 if(G.f.some((f,i)=>was[i]&&!f.alive)){const dead=new Set(G.f.filter((f,i)=>was[i]&&!f.alive).map(f=>f.id));G.ships=G.ships.filter(s=>!dead.has(s.owner))}
 G.f.forEach((f,i)=>{if(i&&was[i]&&!f.alive){log(`${EmpA(i)} ${vb(i,'ha','han',1)} sido eliminad${ag(i)} de la galaxia.`,'g');moment(`${NameOf(i)} ${vb(i,'desaparece','desaparecen')} de la galaxia.`)}});
 {const np=G.planets.filter(p=>p.owner===0).length,mx=G.stats.maxPl||1;if(np>mx){for(const m of [2,5,10,20,30,50,75])if(mx<m&&np>=m)moment(m===2?'Fundas tu primera colonia.':`Tu imperio alcanza ${m} planetas.`,'g');G.stats.maxPl=np}}
 G.turn++;
 if(Array.isArray(G.notifs))G.notifs=G.notifs.filter(n=>G.turn<n.exp);
 if(!isTuto()){stepCouncil();stepChains();if(typeof precStep==='function')precStep();if(typeof sitStep==='function')sitStep();stepCrisis();stepMarket();empireEvent()}checkMissions();
 log(`Turno ${G.turn}: ${inc<0?'−':'+'}${fmt(Math.abs(inc))} créditos (tras el mantenimiento) y +${fmt(rpOf(0))} de investigación.`);
 checkVictory();record();
 updVis();save();pruneSel();render();toasts(mark?G.log.slice(0,G.log.indexOf(mark)):G.log.slice());
 if(G.over)showEnd();else showEvent();
}
function showEnd(){const w=G.over==='win',k=endKind();$('#endt').textContent=w?(VIC[k]?VIC[k].v:'Victoria'):'Derrota';$('#endt').className=w?'good':'bad';$('#endp').textContent=endText();stFin=true;$('#ends').innerHTML=statsHTML();$('#bcont2').hidden=!(w&&k!=='conq');$('#endc').hidden=false;drawStat()}
const SLOTK=i=>'imperios-vacio-slot-'+i;
// Se admiten partidas antiguas que aún no tienen sistemas ni campos opcionales.
function validSave(d){
 if(!d||!Array.isArray(d.planets)||!d.planets.length||!Array.isArray(d.ships)||!Array.isArray(d.f)||!d.f.length)return false;
 const ids=new Set();
 if(!d.planets.every((p,i)=>p&&p.id===i&&Number.isInteger(p.id)&&p.id>=0&&!ids.has(p.id)&&ids.add(p.id)&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isInteger(p.owner)&&p.owner>=-1&&p.owner<d.f.length))return false;
 if(!d.f.every((f,i)=>f&&f.id===i&&f.tech&&['fis','ing','bio'].every(k=>Number.isFinite(f.tech[k])||Number.isFinite(f.tech.arm)||Number.isFinite(f.tech.prop))&&Number.isFinite(f.cr)))return false;
 if(d.sys!=null){
  if(!Array.isArray(d.sys)||!d.sys.every((q,i)=>q&&q.id===i&&Array.isArray(q.pl)&&q.pl.every(id=>Number.isInteger(id)&&!!d.planets[id])))return false;
  if(!d.planets.every(p=>Number.isInteger(p.sys)&&!!d.sys[p.sys]))return false;
  for(const edges of [d.lanes,d.worms])if(edges!=null&&(!Array.isArray(edges)||!edges.every(e=>Array.isArray(e)&&e.length===2&&e.every(id=>Number.isInteger(id)&&!!d.sys[id]))))return false;
 }
 return d.ships.every(v=>v&&Number.isInteger(v.owner)&&v.owner>=-5&&v.owner<d.f.length&&Object.hasOwn(T,v.type)&&Number.isFinite(v.x)&&Number.isFinite(v.y)&&(v.at==null||Number.isInteger(v.at)&&!!d.planets[v.at]));
}
const isTuto=()=>!!(G&&G.opt&&G.opt.tuto);
let saveFailed=false;
const lastSavedJson={};
function save(){
 if(!G)return false;
 const key=isTuto()?KEY+'-tuto':KEY;
 try{
  const json=JSON.stringify(G);
  // Otra pestaña puede haber cambiado el guardado desde la última escritura.
  const previous=localStorage.getItem(key),trusted=previous!=null&&previous===lastSavedJson[key];
  try{localStorage.setItem(key,json)}catch(e){
   // Si falta espacio, conservar primero el guardado actual y reintentar sin la copia.
   if(!localStorage.getItem(key+'-backup'))throw e;
   localStorage.removeItem(key+'-backup');localStorage.setItem(key,json);
  }
  lastSavedJson[key]=json;
  // La copia anterior es opcional cuando el navegador no tiene espacio.
  if(previous&&previous!==json){
   try{if(trusted||validSave(JSON.parse(previous)))localStorage.setItem(key+'-backup',previous)}catch(e){}
  }
  if(saveFailed){saveFailed=false;if(typeof document!=='undefined')document.getElementById('save-warning')?.remove()}
  return true;
 }catch(e){
  saveFailed=true;
  if(typeof document!=='undefined'&&!document.getElementById('save-warning')){
   const box=document.createElement('div');box.id='save-warning';box.setAttribute('role','alert');
   box.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;z-index:99999;background:#58252b;color:white;padding:12px;border:2px solid #ff8585;border-radius:8px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap';
   const label=document.createElement('span');label.textContent='No se pudo guardar la partida. Descarga una copia JSON desde Partidas guardadas.';
   const button=document.createElement('button');button.textContent='Partidas guardadas';button.onclick=()=>openSaves();
   box.append(label,button);document.body.appendChild(box);
  }
  return false;
 }
}
function loadGame(){
 try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(validSave(d))return d}}catch(e){}
 try{const d=JSON.parse(localStorage.getItem(KEY+'-backup'));if(validSave(d))return d}catch(e){}
 return null;
}
function slotInfo(i){try{const raw=localStorage.getItem(SLOTK(i));if(!raw)return null;const w=JSON.parse(raw),g=w.g||w;if(!validSave(g))return null;
 return{t:g.turn,race:g.f[0].race,pl:g.planets.filter(p=>p.owner===0).length,over:g.over,at:w.at||null}}catch(e){return null}}
function saveSlot(i){if(!G||isTuto())return false;try{localStorage.setItem(SLOTK(i),JSON.stringify({at:Date.now(),g:G}));return true}catch(e){return false}}
function loadSlot(i){try{const raw=localStorage.getItem(SLOTK(i));if(!raw)return null;const w=JSON.parse(raw),g=w.g||w;return validSave(g)?g:null}catch(e){return null}}
function delSlot(i){try{localStorage.removeItem(SLOTK(i))}catch(e){}}
function exportJson(){if(!G)return '';return JSON.stringify({juego:'Imperios del Vacío',version:2,fecha:new Date().toISOString(),estado:G})}
function exportSave(){if(!G)return '';const bytes=new TextEncoder().encode(JSON.stringify(G));let bin='';for(let i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);return 'IV2:'+btoa(bin)}
function importSave(txt){txt=String(txt||'').trim();if(!txt)return null;
 try{let j=txt;if(txt.startsWith('IV2:')){const bin=atob(txt.slice(4)),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);j=new TextDecoder().decode(u)}
  const raw=JSON.parse(j),d=raw&&raw.estado?raw.estado:raw;return validSave(d)?d:null}catch(e){return null}}


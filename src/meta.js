/* ---------- diplomacy ---------- */
const PERS={
 diplomatico:{n:'Diplomático',base:20,war:-50,ratio:1.5,trade:.05,sci:.03,dem:0},
 mercader:{n:'Mercader',base:10,war:-40,ratio:1.5,trade:.08,sci:.02,dem:.01},
 cientifico:{n:'Científico',base:5,war:-40,ratio:1.3,trade:.03,sci:.08,dem:.01},
 expansionista:{n:'Expansionista',base:-10,war:-10,ratio:1.1,trade:.02,sci:.01,dem:.04},
 agresivo:{n:'Agresivo',base:-20,war:10,ratio:.9,trade:.01,sci:.01,dem:.06}};
[['Presidenta Elena Varga','diplomatico','Saludos, vecinos. La galaxia es grande: hay sitio para todos si sabemos hablar.','Nos habéis dejado sin alternativa.'],
 ['Señor de la guerra Sszar','agresivo','Huelo vuestro miedo a través del vacío. Interesante.','Vuestros mundos arderán bajo nuestras garras.'],
 ['Reina Ktik-Ah','expansionista','La Colmena crece. La Colmena observa. La Colmena decidirá.','La Colmena necesita vuestros mundos.'],
 ['Gran Mercader Oruno','mercader','¡Clientes nuevos! Seguro que podemos hacer grandes negocios juntos.','Lamentablemente, la guerra también es un negocio.'],
 ['El Coro de Ilith','cientifico','Vuestra señal es nueva para nosotros. Queremos comprenderla.','Hemos calculado que vuestra existencia es un riesgo.'],
 ['Kan Durgo','agresivo','Los clanes no se arrodillan. Veremos si vosotros sí.','¡A la caza, clanes!']].forEach((x,i)=>{const r=RACES[i];r.lead=x[0];r.pers=x[1];r.hi=x[2];r.wq=x[3]});
const hostile=(a,b)=>a!==b&&a>=0&&b>=0&&((a!==0&&b!==0)||G.dip[a||b].state==='war');
const power=o=>G.ships.filter(s=>s.owner===o).reduce((a,s)=>a+st(s.type,o).atk+s.hp*.15,0)+G.planets.filter(p=>p.owner===o).reduce((a,p)=>a+8+p.def*2,0);
const ratio=o=>power(o)/Math.max(1,power(0));
const opTxt=v=>v>=50?'Amistosa':v>=15?'Cordial':v>-15?'Neutral':v>-50?'Fría':'Hostil';
function initMeta(){
 if(!G.opt)G.opt=Object.assign({},DEFOPT,{rivals:G.f.length-1});if(!G.W){G.W=1400;G.H=1000}W=G.W;H=G.H;
 if(!G.dip)G.dip=[null,...rivals().map(i=>({met:false,state:'paz',op:PERS[RC(i).pers].base,trade:false,since:0,truce:0,fear:0,ask:0}))];
 if(!G.opt.vic){G.opt.vic=Object.assign({},DEFVIC);G.opt.limit=Math.max(200,Math.ceil((G.turn+50)/50)*50)}
 if(!G.vic)G.vic={dip:0};
 if(!G.stats)G.stats={kills:0,conq:0,ev:0,mis:0};
 if(!G.missions){G.missions=[];fillMissions()}
 if(!G.moments)G.moments=[];if(G.stats.maxPl==null)G.stats.maxPl=Math.max(1,G.planets.filter(p=>p.owner===0).length);
 if(!G.hist||G.hist.d.length!==G.f.length){G.hist={t:[],d:G.f.map(()=>({sc:[],pl:[],pop:[],fl:[],sci:[]}))};record()}}
function record(){const h=G.hist;if(h.t[h.t.length-1]===G.turn)return;h.t.push(G.turn);
 G.f.forEach((f,o)=>{const d=h.d[o];if(!f.alive){for(const k in d)d[k].push(null);return}const ps=G.planets.filter(p=>p.owner===o);
  d.sc.push(score(o).tot);d.pl.push(ps.length);d.pop.push(Math.round(ps.reduce((a,p)=>a+p.pop,0)));d.fl.push(Math.round(G.ships.filter(s=>s.owner===o).reduce((a,s)=>a+st(s.type,o).atk+s.mhp*.1,0)));d.sci.push(techSum(o))})}
function diplo(){for(let i=1;i<G.f.length;i++){const d=G.dip[i],f=G.f[i];if(!f.alive||!d.met)continue;const pe=PERS[RC(i).pers];
 const border=G.planets.some(p=>p.owner===0&&G.planets.some(q=>q.owner===i&&dst(p,q)<220));
 d.op+=(pe.base-d.op)*.05+(d.trade&&d.state==='paz'?1.5:0)-(border?(pe.base<0?1.5:.8):0);d.op=Math.max(-100,Math.min(100,d.op));
 if(d.trade&&d.state==='paz'){G.f[0].cr+=15;f.cr+=15}
 const r=ratio(i);
 if(d.state==='paz'){
  if(G.turn>d.truce&&G.turn-d.since>=5&&d.op<pe.war&&r>pe.ratio){declare(i);continue}
  if(d.fear<G.turn&&r>1.2&&Math.random()<pe.dem){G.events.push({k:'demand',o:i,n:Math.round(60+G.turn*3)});continue}
  if(!d.trade&&d.op>0&&Math.random()<pe.trade){G.events.push({k:'tradeoffer',o:i});continue}
  if(d.op>0&&Math.random()<pe.sci)G.events.push({k:'scioffer',o:i});
 }else if(G.turn-d.since>=15&&r<.75&&Math.random()<.15)G.events.push({k:'peaceoffer',o:i})}}
function declare(i){const d=G.dip[i];d.state='war';d.trade=false;d.since=G.turn;G.events.push({k:'war',o:i});log(`${emp(i)} te ha declarado la guerra.`,'r');moment(`${EmpA(i)} te declara la guerra.`,'r')}
function makePeace(i){const d=G.dip[i];d.state='paz';d.since=G.turn;d.truce=G.turn+15;d.op=Math.max(d.op,-20);G.stats.peace=(G.stats.peace||0)+1;log(`Paz firmada con ${emp(i)}.`,'g');moment(`Firmas la paz con ${empA(i)}.`,'g')}
const peaceOk=i=>{const d=G.dip[i];return G.turn-d.since>=8&&(d.op>-30||ratio(i)<.8)};
const tradeOk=i=>G.dip[i].op>=15;
const tribOk=i=>ratio(i)<=.66;

/* ---------- events with decisions ---------- */
const randTech=pre=>{const ks=Object.keys(TECH).filter(k=>TL(0,k)<MAXL);if(!ks.length){G.f[0].rp+=100;return pre+' +100 de investigación.'}const k=ks[Math.random()*ks.length|0];G.f[0].tech[k]++;return `${pre} ${TECH[k].n} sube al nivel ${TL(0,k)}.`};
const hurt=(s,f)=>{if(s)s.hp=Math.max(1,s.hp-s.mhp*f)};
const homeP=()=>G.planets.filter(p=>p.owner===0).sort((a,b)=>b.pop-a.pop)[0];
const metAI=()=>rivals().filter(i=>G.dip[i].met&&G.f[i].alive);
const armed=c=>c.s&&T[c.s.type].atk>0;
const EV={
 ruinas:{t:'Ruinas precursoras',d:c=>`Bajo el polvo de ${c.p.name} yacen las ruinas de una civilización extinta. En su centro, una cámara sellada emite un zumbido grave.`,o:[
  {l:'Estudiarlas con calma',h:'+50 de investigación',f:()=>{G.f[0].rp+=50;return 'Tus arqueólogos catalogan cientos de inscripciones. +50 de investigación.'}},
  {l:'Forzar la cámara sellada',h:'Arriesgado: puede darte una tecnología o dañar tu nave',f:c=>{if(Math.random()<.55)return randTech('Dentro hay un archivo intacto.');hurt(c.s,.6);G.f[0].rp+=10;return 'Un sistema de defensa se activa y daña tu nave. Solo recuperas fragmentos: +10 de investigación.'}}]},
 pecio:{t:'Pecio a la deriva',d:c=>`Un viejo buque de guerra sin tripulación orbita ${c.p.name}. El casco parece casi entero.`,o:[
  {l:'Desguazarlo',h:'+130 créditos',f:()=>{G.f[0].cr+=130;return 'Vendes las piezas por 130 créditos.'}},
  {l:'Intentar repararlo',h:'70 %: consigues una fragata gratis',f:c=>{if(Math.random()<.7){const s=addShip(0,'fra',c.p);s.name='Fragata rescatada '+s.id;return 'Tus ingenieros reactivan el reactor. ¡Una fragata se une a tu flota!'}hurt(c.s,.5);return 'El reactor estalla durante la reparación y daña tu nave.'}}]},
 veta:{t:'Veta colosal',d:c=>`El núcleo de ${c.p.name} es extraordinariamente rico en metales pesados.`,o:[
  {l:'Registrarla para una futura colonia',h:'+1.500 de mineral en la veta',f:c=>{c.p.dOre+=1500;c.p.ore+=100;return `La veta de ${c.p.name} crece en 1.500 de mineral. Colonízalo para explotarla.`}},
  {l:'Vender los derechos de extracción',h:'+200 créditos',f:()=>{G.f[0].cr+=200;return 'Un consorcio minero paga 200 créditos por los derechos.'}}]},
 deuterio:{t:'Océano de deuterio',d:c=>`Bajo la corteza de ${c.p.name} se extiende un mar de combustible.`,o:[
  {l:'Cartografiar el yacimiento',h:'+1.200 de combustible en la veta',f:c=>{c.p.dFuel+=1200;c.p.fuel+=150;return 'El yacimiento queda registrado para el futuro.'}},
  {l:'Bombear y vender el excedente',h:'+90 créditos y depósito lleno',f:c=>{G.f[0].cr+=90;if(c.s)c.s.fuel=T[c.s.type].tank;return 'Llenas el depósito y vendes el resto por 90 créditos.'}}]},
 biosfera:{t:'Biosfera singular',d:c=>`La vida microbiana de ${c.p.name} sintetiza proteínas que nadie había visto.`,o:[
  {l:'Tomar muestras',h:'+45 de investigación',f:()=>{G.f[0].rp+=45;return 'Las muestras llegan intactas al laboratorio. +45 de investigación.'}},
  {l:'Llevar los microbios a tu mundo natal',h:'60 %: gran avance biológico · 40 %: una plaga',f:()=>{const h=homeP();if(Math.random()<.6){if(TL(0,'bio')<MAXL){G.f[0].tech.bio++;return `Los microbios mejoran tus cultivos. Biología sube al nivel ${TL(0,'bio')}.`}G.f[0].rp+=100;return '+100 de investigación.'}if(h)h.pop*=.85;return `Una plaga se extiende por ${h?h.name:'tu mundo'}: pierdes el 15 % de la población.`}}]},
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
  {l:'Incorporarlos a tu imperio',h:`El planeta pasa a ser tuyo con 25k habitantes`,f:c=>{if(c.p.owner>=0)return 'Otro imperio se te ha adelantado.';Object.assign(c.p,{owner:0,pop:25,tax:10});return `${c.p.name} se une a tu imperio.`}},
  {l:'Llevarlos a tu mundo natal',h:'+25k de población',f:()=>{const h=homeP();if(h)h.pop+=25;return 'Los colonos se instalan en tu mundo natal.'}}]},
 jardin:{t:'Mundo jardín',d:c=>`El clima de ${c.p.name} responde a sus visitantes: unas máquinas antiguas regulan la atmósfera.`,o:[
  {l:'Ajustarlo a tu especie',h:'El planeta pasa a tener tu temperatura ideal',f:c=>{c.p.temp=RC(0).temp;return `${c.p.name} pasa a ${c.p.temp}°: habitabilidad perfecta para tu especie.`}},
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
 refugiados:{t:'Refugiados',d:c=>`Una flota de refugiados de un mundo arrasado pide asilo en ${c.p.name}.`,o:[
  {l:'Acogerlos',h:'+30k de población · cuesta 20 créditos',ok:()=>G.f[0].cr>=20,f:c=>{G.f[0].cr-=20;c.p.pop+=30;return `30.000 refugiados se instalan en ${c.p.name}.`}},
  {l:'Rechazarlos',h:'Sin coste',f:()=>'La flota sigue su camino.'}]},
 meteorito:{t:'Meteorito en ruta',d:c=>`Un asteroide va a impactar en ${c.p.name}.`,o:[
  {l:'Desviarlo',h:'Cuesta 50 créditos',ok:()=>G.f[0].cr>=50,f:()=>{G.f[0].cr-=50;return 'Tus defensas desvían el asteroide.'}},
  {l:'Dejar que impacte',h:'50 %: destrozos · 50 %: 250 de mineral',f:c=>{if(Math.random()<.5){c.p.ore+=250;return 'El impacto cae en una zona deshabitada y deja 250 de mineral.'}c.p.pop*=.85;c.p.mines=Math.max(0,c.p.mines-2);return 'El impacto causa graves daños.'}}]},
 boom:{t:'Edad de oro',d:c=>`La cultura florece en ${c.p.name}. Los ciudadanos quieren invertir su entusiasmo.`,o:[
  {l:'En industria',h:'+5 fábricas',f:c=>{c.p.fac+=5;return '+5 fábricas.'}},
  {l:'En ciencia',h:'+5 laboratorios',f:c=>{c.p.labs+=5;return '+5 laboratorios.'}}]},
 contrabando:{t:'Red de contrabando',d:c=>`Descubres contrabandistas operando desde ${c.p.name}.`,o:[
  {l:'Cobrarles un impuesto',h:'+120 créditos',f:()=>{G.f[0].cr+=120;return 'Los contrabandistas pagan y siguen a lo suyo.'}},
  {l:'Desmantelar la red',h:'Cuesta 30 créditos · +40 de investigación',ok:()=>G.f[0].cr>=30,f:()=>{G.f[0].cr-=30;G.f[0].rp+=40;return 'Requisas su tecnología. +40 de investigación.'}}]},
 /* diplomacy events */
 contact:{art:'dip',t:c=>`Primer contacto: ${emp(c.o)}`,d:c=>`${RC(c.o).lead} (${RC(c.o).n}, ${PERS[RC(c.o).pers].n.toLowerCase()}) aparece en tus pantallas: «${RC(c.o).hi}»`,o:[
  {l:'Saludo cordial',h:'Mejora su opinión de ti',f:c=>{G.dip[c.o].op+=15;return 'El primer contacto es amistoso.'}},
  {l:'Mostrar fuerza',h:'Empeora su opinión, pero no te exigirán tributos en un tiempo',f:c=>{G.dip[c.o].op-=10;G.dip[c.o].fear=G.turn+25;return 'Toman nota de tu determinación.'}},
  {l:'No responder',h:'Sin efecto',f:()=>'Cortas la comunicación.'}]},
 demand:{art:'dip',t:c=>`Exigencia de ${emp(c.o)}`,d:c=>`${RC(c.o).lead}: «Vuestro imperio es débil. Entregadnos ${c.e.n} créditos o lo pagaréis caro.»`,o:[
  {l:'Pagar',h:c=>`Cuesta ${c.e.n} créditos`,ok:c=>G.f[0].cr>=c.e.n,f:c=>{G.f[0].cr-=c.e.n;G.f[c.o].cr+=c.e.n;G.dip[c.o].op+=5;G.dip[c.o].fear=G.turn+15;return 'Se dan por satisfechos. Por ahora.'}},
  {l:'Negarse',h:'Empeora mucho su opinión; pueden declararte la guerra',f:c=>{const d=G.dip[c.o];d.op-=25;if(PERS[RC(c.o).pers].base<0&&ratio(c.o)>1){declare(c.o);G.events.splice(G.events.findIndex(e=>e.k==='war'&&e.o===c.o),1);return `${emp(c.o)} responde con la guerra.`}return 'Se retiran entre amenazas.'}}]},
 tradeoffer:{art:'dip',t:c=>`Propuesta de ${emp(c.o)}`,d:c=>`${RC(c.o).lead} propone un acuerdo comercial: ambos imperios ganaríais 15 créditos por turno.`,o:[
  {l:'Aceptar',h:'+15 créditos por turno y mejora su opinión',f:c=>{G.dip[c.o].trade=true;G.dip[c.o].op+=5;G.stats.trades=(G.stats.trades||0)+1;return 'Acuerdo comercial firmado.'}},
  {l:'Rechazar',h:'Empeora un poco su opinión',f:c=>{G.dip[c.o].op-=5;return 'Rechazas la oferta.'}}]},
 scioffer:{art:'dip',t:c=>`Propuesta de ${emp(c.o)}`,d:c=>`${RC(c.o).lead} propone intercambiar datos científicos: ambos imperios ganaríais 80 de investigación.`,o:[
  {l:'Aceptar',h:'+80 de investigación para ambos',f:c=>{G.f[0].rp+=80;G.f[c.o].rp+=80;G.dip[c.o].op+=5;return 'Intercambio completado. +80 de investigación.'}},
  {l:'Rechazar',h:'Ellos no ganan nada',f:()=>'Rechazas la oferta.'}]},
 war:{art:'dip',t:c=>`${emp(c.o)} te declara la guerra`,d:c=>`${RC(c.o).lead}: «${RC(c.o).wq}» Sus naves de guerra atacarán tus planetas.`,o:[
  {l:'Preparar las defensas',h:'Refuerza tus planetas fronterizos y busca aliados en el panel de diplomacia',f:()=>'Tu imperio entra en guerra.'}]},
 peaceoffer:{art:'dip',t:c=>`${emp(c.o)} pide la paz`,d:c=>`${RC(c.o).lead}: «Esta guerra no nos conviene a ninguno. Propongo un alto el fuego.»`,o:[
  {l:'Aceptar la paz',h:'Tregua de 15 turnos',f:c=>{makePeace(c.o);return 'Las armas callan.'}},
  {l:'Rechazar',h:'La guerra continúa',f:c=>{G.dip[c.o].op-=10;return 'La guerra continúa.'}}]}};
const ANOMK=['ruinas','pecio','veta','deuterio','biosfera','baliza','cristales','criatura','colonia','jardin','socorro'];
const EMPK=['huelga','academia','refugiados','meteorito','boom','contrabando'];
function arrive(p,s){if(G.visited[p.id])return;G.visited[p.id]=1;if(p.owner>=0||Math.random()>.45)return;
 const k=ANOMK[Math.random()*ANOMK.length|0];G.events.push({k,p:p.id,s:s.id});log(`Anomalía en ${p.name}: ${EV[k].t}.`,'g',p.id)}
function empireEvent(){if(G.turn<6||Math.random()>.08)return;const mp=G.planets.filter(p=>p.owner===0);if(mp.length)G.events.push({k:EMPK[Math.random()*EMPK.length|0],p:mp[Math.random()*mp.length|0].id})}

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
 G.missions=G.missions.filter(m=>{if(MIS[m.k].m()<m.goal)return true;const r=m.r,h=homeP();G.f[0].cr+=r.cr||0;G.f[0].rp+=r.rp||0;if(r.ore&&h)h.ore+=r.ore;G.stats.mis=(G.stats.mis||0)+1;log(`Objetivo cumplido: ${MIS[m.k].t(m.n)} (${rTxt(r)}).`,'g');done=true;return false});
 fillMissions();return done}

/* ---------- victorias y puntuación ---------- */
const VIC={
 conq:{n:'Conquista',v:'Victoria por conquista',d:'Elimina a todos los imperios rivales. Siempre activa.'},
 dom:{n:'Dominio',v:'Victoria por dominio',d:'Controla el 60 % de los planetas de la galaxia. Los rivales también pueden lograrla.'},
 sci:{n:'Científica',v:'Victoria científica',d:'Completa las cinco ramas de ciencia y termina la Puerta Estelar en uno de tus astilleros. Los rivales también pueden construirla.'},
 dip:{n:'Diplomática',v:'Victoria diplomática',d:'Mantén la paz, el comercio y una opinión amistosa con todos los imperios supervivientes durante 20 turnos seguidos.'},
 eco:{n:'Económica',v:'Victoria económica',d:'Acumula una gran reserva de créditos.'},
 score:{n:'Por puntos',v:'Victoria por puntos',d:'Ten la mejor puntuación al llegar al límite de turnos.'}};
const GATE={cr:2000,ore:800,t:10},DIPT=20,DOMF=.6;
const ecoGoal=()=>({s:8000,m:12000,l:16000})[G.opt.size]||12000;
const domNeed=()=>Math.ceil(G.planets.length*DOMF);
const techSum=o=>Object.values(G.f[o].tech).reduce((a,b)=>a+b,0);
const nameOf=o=>o===0||(G.dip[o]&&G.dip[o].met)?empA(o):'un imperio desconocido';
const NameOf=o=>{const s=nameOf(o);return s[0].toUpperCase()+s.slice(1)};
function score(o){const f=G.f[o],ps=G.planets.filter(p=>p.owner===o);
 const r={pl:ps.length*10,pop:Math.round(ps.reduce((a,p)=>a+p.pop,0)/10),sci:techSum(o)*15,fl:Math.round(G.ships.filter(s=>s.owner===o).reduce((a,s)=>a+st(s.type,o).atk+s.mhp*.1,0)/4),mis:o?0:(G.stats.mis||0)*5};
 r.tot=r.pl+r.pop+r.sci+r.fl+r.mis;return r}
const ranking=()=>G.f.filter(f=>f.alive).map(f=>({o:f.id,s:score(f.id).tot})).sort((a,b)=>b.s-a.s);
const dipCond=i=>{const d=G.dip[i];return{met:d.met,paz:d.state==='paz',trade:d.trade,op:d.op>=50}};
const dipOk=()=>{const r=rivals().filter(i=>G.f[i].alive);return r.length>0&&r.every(i=>Object.values(dipCond(i)).every(Boolean))};
function startGate(o,p){const f=G.f[o];if(f.gate||techSum(o)<5*MAXL||!p.yard||p.owner!==o||f.cr<GATE.cr||p.ore<GATE.ore)return false;
 f.cr-=GATE.cr;p.ore-=GATE.ore;f.gate={p:p.id,left:GATE.t};
 moment(o===0?`Comienzas la Puerta Estelar en ${p.name}.`:`${NameOf(o)} ${vb(o,'comienza','comienzan')} una Puerta Estelar en ${p.name}.`,o===0?'g':'r');
 if(o===0){log(`Comienza la construcción de la Puerta Estelar en ${p.name}. Se abrirá en ${GATE.t} turnos.`,'g',p.id);
  for(const i of rivals()){const d=G.dip[i];if(!G.f[i].alive||!d.met)continue;d.op-=15;if(d.state==='paz'&&G.turn>d.truce&&PERS[RC(i).pers].base<0&&ratio(i)>.9)declare(i)}}
 else{seen(p);G.events.push({t:'Una Puerta Estelar rival',d:`Tus astrónomos detectan una estructura colosal en órbita de ${p.name}: ${nameOf(o)} ${vb(o,'está','están')} construyendo una Puerta Estelar. Si la termina, ${vb(o,'ganará','ganarán')} la partida.`,r:`Tienes ${GATE.t} turnos para conquistar ${p.name} y detener el proyecto.`});log(`${NameOf(o)} ${vb(o,'construye','construyen')} una Puerta Estelar en ${p.name}.`,'r',p.id)}
 return true}
function endGame(win,k,o){G.over=win?'win':'lose';G.end={k,o,t:G.turn};moment(win?(VIC[k]?VIC[k].v:'Victoria')+'.':k==='fall'?'Tu imperio cae.':`Derrota: ${nameOf(o)} ${vb(o,'gana','ganan')} la partida.`,win?'g':'r');log(win?`${VIC[k]?VIC[k].v:'Victoria'}: ${empA(0)} ${vb(0,'triunfa','triunfan')}.`:k==='fall'?'Tu imperio ha caído.':`Derrota: ${nameOf(o)} ${vb(o,'gana','ganan')} la partida.`,win?'g':'r')}
function checkVictory(){const V=G.opt.vic;
 if(!G.f[0].alive)return endGame(false,'fall',-1);
 if(G.f.slice(1).every(f=>!f.alive))return endGame(true,'conq',0);
 for(const f of G.f){if(!f.gate)continue;const p=P(f.gate.p);
  if(!f.alive||p.owner!==f.id){moment(f.id===0?`Pierdes la Puerta Estelar de ${p.name}.`:`Cae la Puerta Estelar de ${nameOf(f.id)}.`,f.id===0?'r':'g');log(f.id===0?`Has perdido ${p.name}: la Puerta Estelar queda abandonada.`:`La Puerta Estelar de ${nameOf(f.id)} en ${p.name} ha sido destruida.`,f.id===0?'r':'g',p.id);f.gate=null;continue}
  if(--f.gate.left<=0)return endGame(f.id===0,'sci',f.id)}
 if(V.dom){const need=domNeed();for(const f of G.f)if(f.alive&&G.planets.filter(p=>p.owner===f.id).length>=need)return endGame(f.id===0,'dom',f.id)}
 if(V.eco&&G.f[0].cr>=ecoGoal())return endGame(true,'eco',0);
 if(V.dip){const was=G.vic.dip;G.vic.dip=dipOk()?was+1:0;if(was&&!G.vic.dip)log('Se rompe la armonía diplomática: el recuento de la victoria diplomática vuelve a cero.','r');if(G.vic.dip>=DIPT)return endGame(true,'dip',0)}
 if(V.score&&G.turn>G.opt.limit){const r=ranking();return endGame(r[0].o===0,'score',r[0].o)}}
const endKind=()=>(G.end||{}).k||(G.over==='win'?'conq':'fall');
function endText(){const w=G.over==='win',e=G.end||{},o=e.o,t=e.t||G.turn,me=empA(0),Me=EmpA(0);
 const nameOf=x=>empA(x),NameOf=x=>EmpA(x);
 switch(endKind()){
  case 'conq':return `${Me} ${vb(0,'ha','han')} eliminado a ${G.f.length>2?'todos sus rivales':'su único rival'} en ${t} turnos. La galaxia entera responde ahora ante ti.`;
  case 'dom':return w?`${Me} ${vb(0,'controla','controlan')} ${G.planets.filter(p=>p.owner===0).length} de los ${G.planets.length} planetas en el turno ${t}. Ningún imperio puede desafiar ya tu hegemonía.`:`${NameOf(o)} ${vb(o,'controla','controlan',1)} el 60 % de la galaxia en el turno ${t}. Tu imperio sobrevive, pero ya no decide su destino.`;
  case 'sci':return w?`La Puerta Estelar se abre en el turno ${t}. ${Me} ${vb(0,'da','dan')} el salto a otras galaxias y ${vb(0,'deja','dejan')} atrás a sus rivales.`:`${NameOf(o)} ${vb(o,'ha','han',1)} abierto su Puerta Estelar en el turno ${t} y ${vb(o,'ha','han',1)} dado el salto a otras galaxias. Tu imperio queda atrás.`;
  case 'dip':return `Tras ${DIPT} turnos de paz, comercio y amistad, los imperios de la galaxia reconocen a ${me} como guía de una nueva federación.`;
  case 'eco':return `${Me} ${vb(0,'reúne','reúnen')} ${fmt(G.f[0].cr)} créditos en el turno ${t}. Su riqueza compra la lealtad de la galaxia entera.`;
  case 'score':{const r=ranking(),mine=(r.find(x=>x.o===0)||{s:0}).s;return w?`Al llegar el turno ${G.opt.limit}, ${me} ${vb(0,'tiene','tienen')} la mejor puntuación de la galaxia: ${fmt(mine)} puntos.`:`Al llegar el turno ${G.opt.limit}, ${nameOf(o)} te ${vb(o,'supera','superan',1)} en puntuación: ${fmt(r[0].s)} puntos contra tus ${fmt(mine)}.`}
  default:return `${Me} ${vb(0,'ha','han')} caído en el turno ${t}. Sus últimos mundos están en manos enemigas.`}}

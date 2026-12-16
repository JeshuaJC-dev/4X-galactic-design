const $=s=>document.querySelector(s);
const KEY='imperios-vacio-v2',OPTKEY='imperios-vacio-opciones',MAXL=8;let W=1400,H=1000;
const RACES=[
 {n:'Humanos',emp:'Unión Terrana',col:'#4fd8ef',temp:50,tol:40,b:{tax:1.02},lvl:1,d:'Adaptables y comerciantes. Toleran climas muy variados. Sin defectos: la mejor opción para empezar.'},
 {n:'Kessari',emp:'Hegemonía Kessari',col:'#ff6b5b',temp:78,tol:46,b:{atk:1.22,mine:1.1,fac:1.05,sci:.9},d:'Reptiles de mundos desérticos, con una cultura guerrera: fuertes en el campo de batalla, pero poco dados al estudio.'},
 {n:'Vey',emp:'Colmena Vey',col:'#a68bff',temp:25,tol:45,b:{grow:1.4,tax:.8},d:'Insectoides de mundos fríos que se multiplican sin descanso.'},
 {n:'Solanos',emp:'Gremio Solano',col:'#f4c14e',temp:62,tol:42,b:{tax:1.12,mine:1.12,atk:.85},d:'Mercaderes e ingenieros mineros de mundos templados y cálidos.'},
 {n:'Lumini',emp:'Concordia Lumini',col:'#ff8fd0',temp:18,tol:64,b:{sci:1.4,def:1.25,grow:1.2,tax:1.2,mine:1.28,pop:1.1,atk:.9},d:'Seres cristalinos de mundos helados, obsesionados con el saber. Frágiles en la guerra.'},
 {n:'Tharn',emp:'Clanes Tharn',col:'#6fe08a',temp:86,tol:46,b:{spd:1.25,scan:1.3,mine:1.15,grow:1.05,def:.85},d:'Nómadas de mundos volcánicos, exploradores incansables: viven de lo que encuentran y fortifican poco.'},
 {n:'Jesuitas',emp:'Orden Jesuita',col:'#efe6cf',temp:45,tol:50,b:{sci:1.24,stab:6,trade:1.15,tax:1.05,atk:.85,hp:.9},d:'Una orden de eruditos y misioneros que funda colegios y observatorios en cada mundo que alcanza. Pacifistas: sus naves son frágiles.'},
 {n:'Ondari',emp:'Confluencia Ondari',col:'#4a7dff',temp:48,tol:30,b:{pop:1.1,trade:1.1,atk:.85,mine:.9},d:'Anfibios de mundos oceánicos: muy exigentes con el clima, pero sus ciudades flotantes rebosan de gente y comercio.'},
 {n:'Grakk',emp:'Dominio Grakk',col:'#c8894a',temp:95,tol:48,b:{mine:1.25,hp:1.18,atk:1.12,fac:1.08,sci:.9,grow:.9},d:'Gigantes de roca que se alimentan de minerales y blindan sus naves con su propia piel. Crecen despacio y desdeñan la ciencia.'},
 {n:'Syllar',emp:'Red Syllar',col:'#b6e340',temp:35,tol:52,b:{scan:1.5,sci:1.35,stab:8,def:1.15,pop:1.2,tax:1.22,atk:.9,mine:.9},d:'Una mente colectiva telepática que percibe lo que ocurre a años luz. Poco dada a la guerra y a la minería.'},
 {n:'Varuun',emp:'Armada Varuun',col:'#2ec4a6',temp:70,tol:45,b:{ship:.91,spd:1.15,tax:.94},d:'Nacidos en flotas generacionales: sus astilleros son los más baratos de la galaxia y sus tripulaciones, las más curtidas.'},
 {n:'Myrr',emp:'Micelio Myrr',col:'#c93a5a',temp:58,tol:40,b:{def:1.2,spd:.85,tax:.9},d:'Una red de hongos que convierte cada colonia en una fortaleza viva.'}];
['la','la','la','el','la','los','la','la','el','la','la','el'].forEach((a,i)=>RACES[i].art=a);
const PIR=-2,MON=-3,CRI=-4,isNeut=o=>o<-1;
const NEUT={[-2]:{n:'Piratas',emp:'Piratas del Vacío',col:'#ff9340',art:'los'},[-3]:{n:'Bestias',emp:'Bestias del Vacío',col:'#d95bff',art:'las'},[-4]:{n:'Crisis',emp:'Crisis Galáctica',col:'#ff2e63',art:'la'}};
const vb=(o,s,p,rev)=>o===CRI?s:o<-1?p:(RC(o).art==='los'&&(rev||o===0||(G.dip&&G.dip[o]&&G.dip[o].met))?p:s),ag=o=>o===CRI?'a':o<-1?(o===MON?'as':'os'):({la:'a',el:'o',los:'os'})[RC(o).art];
const empA=o=>o<-1?NEUT[o].art+' '+NEUT[o].emp:RC(o).art+' '+RC(o).emp,EmpA=o=>{const s=empA(o);return s[0].toUpperCase()+s.slice(1)};
const BL={tax:'ingresos',atk:'ataque',sci:'ciencia',grow:'crecimiento',mine:'minería',spd:'velocidad',scan:'sensores',hp:'casco de naves',def:'defensas planetarias',pop:'población máxima',fac:'fábricas',ship:'coste de naves',stab:'estabilidad',trade:'comercio'};
const traits=r=>Object.entries(r.b).map(([k,v])=>{const good=k==='ship'?v<1:k==='stab'?v>0:v>1,t=k==='stab'?`${v>0?'+':'−'}${Math.abs(v)} ${BL[k]}`:`${v>1?'+':'−'}${Math.round(Math.abs(v-1)*100)} % ${BL[k]}`;return `<span class="${good?'good':'bad'}">${t}</span>`}).join(' · ');
const TECH={
 fis:{n:'Física',d:'+12 % ataque y +9 % velocidad por nivel. Desbloquea cruceros (1), destructores (3) y acorazados (5).'},
 ing:{n:'Ingeniería',d:'+12 % minería, +8 % fábricas y +12 % casco y defensas por nivel. Desbloquea estaciones nv. 2 (2), nv. 3 (4) y acorazados (4).'},
 bio:{n:'Sociedad',d:'+6° de tolerancia térmica, +8 % crecimiento y +8 % comercio y cohesión por nivel. Nivel 3: desbloquea la terraformación.'}};
const TECH_MAX=()=>Object.keys(TECH).length*MAXL;
const tcost=l=>Math.round(80*(l+1)**1.8);
const T={
 exp:{n:'Explorador',spd:95,hp:12,atk:0,cr:40,ore:15,cargo:0,scan:160},
 col:{n:'Colonizador',spd:55,hp:20,atk:0,cr:60,ore:30,cargo:120,scan:80},
 car:{n:'Carguero',spd:60,hp:40,atk:0,cr:90,ore:45,cargo:400,scan:80},
 est:{n:'Estación orbital',fixed:true,spd:0,hp:180,atk:10,cr:180,ore:100,cargo:0,scan:110},
 tro:{n:'Transporte de tropas',spd:62,hp:35,atk:0,cr:70,ore:35,cargo:0,scan:80,troop:true},
 fra:{n:'Fragata',spd:75,hp:45,atk:9,cr:110,ore:60,cargo:0,scan:100},
 cru:{n:'Crucero',spd:62,hp:120,atk:22,cr:240,ore:140,cry:14,cargo:0,scan:110,req:{fis:1}},
 des:{n:'Destructor',spd:70,hp:160,atk:36,cr:340,ore:200,cry:32,cargo:0,scan:120,req:{fis:3}},
 aco:{n:'Acorazado',spd:50,hp:380,atk:70,cr:600,ore:280,cry:85,cargo:0,scan:130,req:{fis:5,ing:4}},
 vil:{n:'Escuadra Viltrumita',special:true,spd:95,hp:320,atk:68,cr:420,ore:0,cargo:0,scan:130},
 cyb:{n:'Escuadrón Ciberpunk',special:true,spd:72,hp:210,atk:42,cr:260,ore:0,cargo:0,scan:115,troop:true},
 tit:{n:'Flota de Titanes',special:true,spd:58,hp:420,atk:62,cr:400,ore:0,cargo:0,scan:100,troop:true},
 sai:{n:'Cápsula Saiyajin',special:true,spd:105,hp:240,atk:58,cr:300,ore:0,cargo:0,scan:120},
 kyb:{n:'Estrella Kyber',special:true,spd:42,hp:850,atk:125,cr:900,ore:0,cargo:0,scan:150},
 halo:{n:'Centinela del Anillo',special:true,spd:78,hp:290,atk:52,cr:340,ore:0,cargo:0,scan:160},
 pir:{n:'Corsario pirata',npc:true,spd:72,hp:65,atk:14,cr:0,ore:0,cargo:0,scan:90},
 pbase:{n:'Base pirata',npc:true,spd:0,hp:280,atk:24,cr:0,ore:0,cargo:0,scan:120},
 mon:{n:'Leviatán del vacío',npc:true,spd:52,hp:220,atk:28,cr:0,ore:0,cargo:0,scan:90},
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
  if(p.owner===0){log(`${o.n} despejado en ${p.name}: ${Object.entries(rw).map(([r,v])=>`+${v} ${({cr:'cr',rp:'ciencia',ore:'mineral',fuel:'combustible'})[r]}`).join(', ')}.`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#e8c37a')}}
 if(p.bioSt==='est'&&--p.bioT<=0){const bi=BIOS[p.bio],rp=Math.round((60+12*techSum(p.owner))*(bi.study||1));p.bioSt='con';f.rp+=rp;
  if(p.owner===0){log(`Estudio de ${bi.n.toLowerCase()} en ${p.name} completado: +${rp} ciencia. Ya puedes aprovecharla.`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,bi.col)}}}
const isGas=p=>!!(PTYPES[p.ptype]&&PTYPES[p.ptype].gas);
const tempType=(t,id=0)=>t<20?'helado':t<40?'tundra':t<=60?(id%11<5?'oceanico':'continental'):t<=80?'arido':'volcanico';
function syncType(p){if(p.ptype==='gaseoso'||p.ptype==='yermo')return;if(p.temp>=40&&p.temp<=60&&(p.ptype==='oceanico'||p.ptype==='continental'))return;p.ptype=tempType(p.temp,p.id)}
const featKnown=(p,k)=>!PFEATS[k].hid||p.owner===0||!!(G&&G.visited&&G.visited[p.id]);
const knownFeats=p=>(p.feats||[]).filter(k=>PFEATS[k]&&featKnown(p,k));
const hiddenFeats=p=>(p.feats||[]).filter(k=>PFEATS[k]&&!featKnown(p,k));
const RPM={def:1,fac:1,ship:1};
function pm(p,k){let m=bioMult(p,k);{const S=G&&G.sys&&p.sys!=null?G.sys[p.sys]:null,sv=S&&S.sv&&SVAR[S.sv];if(sv&&sv.b[k])m*=sv.b[k]}if(RPM[k]&&p.owner>=0&&G&&G.f[p.owner])m*=B(p.owner,k);const pt=PTYPES[p.ptype];if(pt&&pt.b[k])m*=pt.b[k];for(const f of p.feats||[])if(PFEATS[f]&&PFEATS[f].b[k])m*=PFEATS[f].b[k];const sp=p.spec&&SPECS[p.spec];if(sp&&sp.b[k])m*=sp.b[k];return m}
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
  {k:'dis1',n:'Red de sensores',d:'+25 % alcance de sensores'},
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
 armada:{n:'Flota de Emergencia',up:3,d:'+15 % ataque y −15 % coste de naves · −15 % ciencia · −3 cohesión/t'}};
const EDICT_ACT=30;
const RELICS={
 orbe:{n:'Orbe de los Arquitectos',col:'#a68bff',d:'+15 % investigación en todo el imperio.'},
 forja:{n:'Yunque Estelar',col:'#f4a24e',d:'−15 % coste de naves y edificios planetarios.'},
 corazon:{n:'Semilla Primordial',col:'#7be08f',d:'+15° tolerancia térmica y +15 % crecimiento.'},
 baliza:{n:'Baliza Cuántica',col:'#4fd8ef',d:'+35 % sensores y +15 % velocidad de flotas.'},
 corona:{n:'Sello del Cónclave',col:'#f4c14e',d:'+25 % peso diplomático y +3 cohesión/turno.'},
 nucleo:{n:'Núcleo de la Crisis',col:'#ff2e63',d:'+15 % ataque naval y +15 % investigación (trofeo de la Crisis).'}};
const EXC_COST={cr:120,ore:0},EXC_TURNS=4;
const MEGAS={
 matriz:{n:'Matriz de Sensores',cr:1200,ore:600,t:8,col:'#4fd8ef',d:'Revela toda la galaxia y todas las flotas enemigas en tiempo real.'},
 megaast:{n:'Megaastillero',cr:1100,ore:700,t:8,col:'#f4a24e',d:'Bota hasta 2 naves/turno en este planeta y −15 % coste en su astillero.'},
 recolector:{n:'Recolector Estelar',cr:1000,ore:500,t:8,col:'#f4c14e',d:'+130 créditos/turno en este planeta.'}};
const MEGA_REQ=12;
const hasDoc=(o,k)=>o>=0&&G&&G.f[o]&&Array.isArray(G.f[o].doc)&&G.f[o].doc.includes(k);
const hasAsc=(o,k)=>o>=0&&G&&G.f[o]&&G.f[o].asc===k;
const hasLaw=k=>!!(G&&G.council&&Array.isArray(G.council.laws)&&G.council.laws.includes(k));
const hasEdict=(o,k)=>o>=0&&G&&G.f[o]&&Array.isArray(G.f[o].edicts)&&G.f[o].edicts.includes(k);
const hasRelic=(o,k)=>o>=0&&G&&G.f[o]&&Array.isArray(G.f[o].relics)&&G.f[o].relics.includes(k);
const hasMega=(o,k)=>o>=0&&G&&G.planets.some(p=>p.owner===o&&p.megaDone===k);
const buildLim=p=>p.megaDone==='megaast'?2:1;
const canBuildHere=p=>p.yard&&(p.built|0)<buildLim(p);
function loadoutOf(o){
 if(o===CRI){const k=G&&G.crisis&&G.crisis.k;return k==='maquinas'?{w:'laser',d:'escudo'}:{w:'misil',d:'blindaje'}}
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
 nano:{s:'a',n:'Nanorreparadores',c:{cr:25,ore:10},req:{ing:2},d:'Repara un 10 % del casco por turno en cualquier lugar.'}};
const DSG_MAX=12;
const compOk=(o,k)=>!!COMP[k]&&Object.entries(COMP[k].req||{}).every(([b,l])=>TL(o,b)>=l);
const isWarHull=t=>!!HULLS[t];
// diseño estándar: todas las armas y defensas siguen la doctrina táctica del imperio
function stdDesign(o,h){const lo=loadoutOf(o),H=HULLS[h];return{n:T[h].n+' estándar',h,w:Array(H.w).fill(lo.w),d:Array(H.d).fill(lo.d),a:Array(H.a).fill(null)}}
const tplOf=(o,id)=>id==null||o<0||!G.f[o]?null:(G.f[o].tpls||[]).find(t=>t.id===+id)||null;
// modificadores de un diseño sobre el casco base
function dsgMods(ds){if(!ds||!HULLS[ds.h])return null;const r={atk:1,hp:1,spd:1,scan:1,nano:false};
 const w=ds.w||[],d=ds.d||[],a=(ds.a||[]).filter(Boolean);
 if(w.length)r.atk=w.reduce((s,k)=>s+((COMP[k]||{}).m||1),0)/w.length;
 if(d.length)r.hp=d.reduce((s,k)=>s+((COMP[k]||{}).m||1),0)/d.length;
 r.spd=Math.max(.5,1+d.reduce((s,k)=>s+((COMP[k]||{}).spd||0),0));
 for(const k of a){if(k==='motor')r.spd*=1.15;if(k==='sensor')r.scan*=1.5;if(k==='tiro')r.atk*=1.1;if(k==='nano')r.nano=true}
 return r}
function dsgCost(ds){const c={cr:0,ore:0,cry:0};if(!ds||!HULLS[ds.h])return c;const k=HULLS[ds.h].k;
 for(const x of [...(ds.w||[]),...(ds.d||[]),...(ds.a||[])]){const cc=x&&COMP[x]&&COMP[x].c;if(cc){c.cr+=(cc.cr||0)*k;c.ore+=(cc.ore||0)*k;c.cry+=(cc.cry||0)*k}}return c}
const dsgReqOk=(o,ds)=>!ds||[...(ds.w||[]),...(ds.d||[]),...(ds.a||[])].every(k=>!k||compOk(o,k));
// clave de construcción: 'cru' (estándar) o 'cru@3' (plantilla 3)
const kType=k=>String(k).split('@')[0];
const kTpl=(o,k)=>{const i=String(k).split('@')[1];return i==null?null:tplOf(o,i)};
const kName=(o,k)=>{const t=kTpl(o,k);return t?t.n:T[kType(k)].n};
function saveTpl(o,t){const f=G.f[o];if(!f.tpls)f.tpls=[];const H=HULLS[t.h];if(!H)return null;
 const fit=(arr,n,s,def)=>Array.from({length:n},(_,i)=>{const k=arr&&arr[i];return k&&COMP[k]&&COMP[k].s===s?k:def});
 const lo=loadoutOf(o),c={n:String(t.n||T[t.h].n).trim().slice(0,28)||T[t.h].n,h:t.h,w:fit(t.w,H.w,'w',lo.w),d:fit(t.d,H.d,'d',lo.d),a:fit(t.a,H.a,'a',null)};
 if(t.id!=null){const ex=f.tpls.find(x=>x.id===t.id);if(ex){Object.assign(ex,c);return ex}}
 if(f.tpls.length>=DSG_MAX)return null;f.tplN=(f.tplN||0)+1;const nt=Object.assign({id:f.tplN},c);f.tpls.push(nt);return nt}
function delTpl(o,id){const f=G.f[o];if(!f.tpls)return;f.tpls=f.tpls.filter(t=>t.id!==id);for(const p of G.planets)if(p.owner===o&&p.queue)p.queue=p.queue.filter(k=>String(k).split('@')[1]!=String(id));for(const p of G.planets)if(p.owner===o&&p.lastShip&&String(p.lastShip).split('@')[1]==String(id))p.lastShip=kType(p.lastShip)}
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
function wdMult(w,d){if(w==='laser')return d==='blindaje'?1.25:d==='escudo'?.85:1;if(w==='cinetica')return d==='escudo'?1.25:d==='blindaje'?.85:1;if(w==='misil')return d==='punto'?.7:1.2;return 1}
function mixMult(wm,dm){let r=0;for(const w in wm)for(const d in dm)r+=wm[w]*dm[d]*wdMult(w,d);return r||1}
function toggleEdict(o,k){const f=G&&G.f[o];if(!f||!EDICTS[k])return false;if(!f.edicts)f.edicts=[];
 const i=f.edicts.indexOf(k);if(i>=0){f.edicts.splice(i,1);return true}
 if((f.coh||0)<EDICT_ACT)return false;f.coh-=EDICT_ACT;f.edicts.push(k);return true}
const canExc=p=>p.owner>=0&&!p.exc&&!p.excDone&&((p.feats||[]).includes('ruinas')||(p.feats||[]).includes('hogar'))&&canAfford(p,EXC_COST);
function startExc(p){if(!canExc(p))return false;G.f[p.owner].cr-=EXC_COST.cr;p.exc={left:EXC_TURNS};return true}
function grantRelic(o,forced){const f=G&&G.f[o];if(!f)return null;if(!f.relics)f.relics=[];
 const pool=forced?[forced]:['orbe','forja','corazon','baliza','corona'].filter(k=>!f.relics.includes(k));
 const k=pool[0]?pool[Math.random()*pool.length|0]:null;
 if(k&&!f.relics.includes(k)){f.relics.push(k);return k}return null}
function canMega(p,k){const m=MEGAS[k];if(!m||p.owner<0||!p.yard||p.mega||p.megaDone)return false;
 if(techSum(p.owner)<MEGA_REQ||hasMega(p.owner,k)||G.planets.some(q=>q.owner===p.owner&&q.mega&&q.mega.k===k))return false;
 return canAfford(p,{cr:m.cr,ore:m.ore})}
function startMega(p,k){if(!canMega(p,k))return false;const m=MEGAS[k];G.f[p.owner].cr-=m.cr;p.ore-=m.ore;p.mega={k,left:m.t};return true}
function stab(p){if(p.owner<0||!G)return 50;const o=p.owner;
 let s=75+(10-p.tax)*1.5+Math.min(15,p.def*1.2);
 if(p.spec==='fortaleza')s+=12;
 s+=bioMult(p,'st')+(RC(o).b.stab||0);if(p.errT>G.turn)s-=15;
 if(hab(p,o)<.35)s-=10;
 const wars=G.f.filter(f=>f.alive&&f.id!==o&&hostile(o,f.id)).length;
 s-=Math.min(18,wars*6);
 if(hasEdict(o,'marcial'))s+=18;
 if(hasEdict(o,'sobrecarga'))s-=10;
 return Math.max(0,Math.min(100,Math.round(s)))}
const stabMult=p=>{const s=stab(p);return s>=75?1.1:s<40?.8:1};
const docCost=n=>Math.round(60*(n+1)**1.45);
function cohRate(o){if(o<0||!G||!G.f[o]||!G.f[o].alive)return 0;const ps=G.planets.filter(p=>p.owner===o);
 const pop=ps.reduce((a,p)=>a+p.pop,0),pz=o===0?rivals().filter(i=>G.f[i].alive&&G.dip&&G.dip[i]&&G.dip[i].met&&G.dip[i].state==='paz').length:0;
 const up=(G.f[o].edicts||[]).reduce((a,k)=>a+(EDICTS[k]?EDICTS[k].up:0),0);
 return (2+ps.length*1.2+pop/120+pz*.8+(hasRelic(o,'corona')?3:0))*(1+.08*TL(o,'bio'))-up}
function canUnlockDoc(o){const f=G&&G.f[o];if(!f||!f.alive)return false;const n=(f.doc||[]).length;return n<12&&(f.coh||0)>=docCost(n)}
function canPickPerk(o,tree,idx){const f=G.f[o];if(!f)return false;const ds=f.doc||[],pk=DOCTRINES[tree].perks[idx];
 if(ds.includes(pk.k))return false;if(idx>0&&!ds.includes(DOCTRINES[tree].perks[idx-1].k))return false;return (f.coh||0)>=docCost(ds.length)}
function unlockPerk(o,tree,idx){if(!canPickPerk(o,tree,idx))return false;const f=G.f[o];if(!f.doc)f.doc=[];
 f.coh-=docCost(f.doc.length);f.doc.push(DOCTRINES[tree].perks[idx].k);return true}
const canAscend=o=>o>=0&&G&&G.f[o]&&G.f[o].alive&&!G.f[o].asc&&(G.f[o].doc||[]).length>=ASC_NEED;
function pickAsc(o,k){if(!canAscend(o)||!ASCENSIONS[k])return false;G.f[o].asc=k;return true}
function isPeaceMajority(o){if(o<0||!G||!G.f[o])return false;const others=G.f.filter(f=>f.alive&&f.id!==o);if(!others.length)return true;
 return others.filter(f=>!hostile(o,f.id)).length>=others.length/2}
const terraCost=o=>{let m=1;if(hasAsc(o,'biologica'))m*=.5;if(hasLaw('ecologia'))m*=.7;return{cr:Math.round(COST.terra.cr*m),ore:Math.round(COST.terra.ore*m)}};
const strCost=(o,k)=>{const c=COST[k],m=(hasDoc(o,'pro3')?.8:1)*(hasRelic(o,'forja')?.85:1);return{cr:Math.max(1,Math.round(c.cr*m)),ore:Math.round(c.ore*m)}};
const shipCost=(p,key)=>shipCostD(p,kType(key),kTpl(p.owner,key));
const shipCostD=(p,type,ds)=>{const t=T[type],o=p.owner,dc=dsgCost(ds);let k=pm(p,'ship');
 if(type==='col'&&hasDoc(o,'exp2'))k*=.8;
 if(t.atk&&hasDoc(o,'sup2'))k*=.85;
 if(t.atk&&hasLaw('carrera'))k*=.85;
 if(t.atk&&hasEdict(o,'armada'))k*=.85;
 if(hasRelic(o,'forja'))k*=.85;
 if(p.megaDone==='megaast')k*=.85;
 if((type==='cru'||type==='des'||type==='aco')&&hasLaw('desarme'))k*=1.3;
 return{cr:Math.round((t.cr+dc.cr)*k),ore:Math.round((t.ore+dc.ore)*k),cry:Math.round(((t.cry||0)+dc.cry)*k)}};
const needsTerra=(p,o=p.owner)=>!isGas(p)&&(p.temp!==RC(o).temp||(p.feats||[]).includes('toxica'));
const canTerra=p=>p.owner>=0&&!p.terra&&needsTerra(p)&&TL(p.owner,'bio')>=TERRA_REQ&&canAfford(p,terraCost(p.owner));
let G=null,sel=null,view=null,lens='pol',cam={x:W/2,y:H/2,z:.7},visS=new Set(),inR=new Set(),pickRace=0;
const P=id=>G.planets[id];
const RC=o=>(o===0&&G&&G.custom)?G.custom:RACES[G.f[o].race],col=o=>o<-1?NEUT[o].col:RC(o).col,emp=o=>o<-1?NEUT[o].emp:RC(o).emp;
const B=(o,k)=>o<0?1:(RC(o).b[k]||1),TL=(o,k)=>o<0?0:G.f[o].tech[k];
const tolr=o=>RC(o).tol+TL(o,'bio')*6+(hasAsc(o,'sintetica')?25:0)+(hasRelic(o,'corazon')?15:0);
const hab=(p,o)=>isGas(p)?0:Math.max(0,1-Math.abs(p.temp-RC(o).temp)/tolr(o));
const maxPop=(p,o=p.owner)=>isGas(p)?0:Math.max(10,Math.round((20+380*hab(p,o))*pm(p,'pop')*B(o,'pop')*obsM(p,OBS_POP)*(hasAsc(o,'biologica')?1.2:1)));
const cap=p=>Math.floor((10+p.pop*.4)*obsM(p,OBS_CAP));
const capDef=p=>Math.floor((4+p.pop*.1)*pm(p,'defCap')*(hasDoc(p.owner,'sup3')?1.25:1));
const income=p=>{const o=p.owner,lm=(hasLaw('librecom')?1.1:1)*(hasLaw('carrera')?.9:1)*(hasDoc(o,'pro2')?1.15:1)*(hasEdict(o,'fomento')?.85:1)*stabMult(p);
 const facM=(hasAsc(o,'sintetica')?1.2:1)*(hasEdict(o,'sobrecarga')?1.25:1);
 return (p.pop*p.tax*.008*B(o,'tax')*pm(p,'tax')+p.fac*.5*(1+.08*TL(o,'ing'))*pm(p,'fac')*facM)*lm+(p.megaDone==='recolector'?130:0)};
const research=p=>{const o=p.owner,m=(hasDoc(o,'dis2')?1.15:1)*(hasDoc(o,'dis3')?1.12:1)*(hasAsc(o,'energetica')?1.2:1)*(hasLaw('ciencia')&&isPeaceMajority(o)?1.15:1)*(hasEdict(o,'fomento')?1.2:1)*(hasEdict(o,'armada')?.85:1)*(hasRelic(o,'orbe')?1.15:1)*(hasRelic(o,'nucleo')?1.15:1)*stabMult(p);
 return (p.pop*.04+p.labs)*B(o,'sci')*pm(p,'sci')*m};
const mineRate=p=>p.mines*B(p.owner,'mine')*(1+.12*TL(p.owner,'ing'))*pm(p,'mine')*(hasDoc(p.owner,'pro1')?1.2:1)*(hasAsc(p.owner,'sintetica')?1.2:1)*(hasEdict(p.owner,'sobrecarga')?1.25:1)*stabMult(p);
const growth=p=>{const o=p.owner,g=.06-p.tax*.004;return g>0?g*B(o,'grow')*(1+.08*TL(o,'bio'))*pm(p,'grow')*(hasDoc(o,'exp1')?1.15:1)*(hasAsc(o,'biologica')?1.25:1)*(hasLaw('ecologia')?1.1:1)*(hasEdict(o,'marcial')?.9:1)*(hasRelic(o,'corazon')?1.15:1):g};
const unl=(o,key)=>{const k=kType(key);return !!T[k]&&!T[k].npc&&!T[k].fixed&&!T[k].special&&Object.entries(T[k].req||{}).every(([b,l])=>TL(o,b)>=l)&&dsgReqOk(o,kTpl(o,key))};
const reqTxt=k=>Object.entries(T[k].req||{}).map(([b,l])=>TECH[b].n+' '+l).join(' y ');
function st(type,o,lv,ds){const t=T[type],dm=dsgMods(ds)||{atk:1,hp:1,spd:1,scan:1},fi=lv?(lv.fis??lv.arm??0):TL(o,'fis'),ig=lv?(lv.ing??lv.def??0):TL(o,'ing');
 const spdM=(!t.atk&&hasDoc(o,'exp2')?1.25:1)*(t.atk&&hasDoc(o,'exp3')?1.15:1)*(hasAsc(o,'energetica')?1.2:1)*(hasRelic(o,'baliza')?1.15:1);
 const atkM=(hasDoc(o,'sup1')?1.15:1)*(hasAsc(o,'energetica')?1.2:1)*(hasLaw('carrera')?1.1:1)*(hasEdict(o,'armada')?1.15:1)*(hasRelic(o,'nucleo')?1.15:1);
 const scanM=(hasDoc(o,'dis1')?1.25:1)*(hasAsc(o,'energetica')?1.3:1)*(hasRelic(o,'baliza')?1.35:1);
 return{spd:Math.round(t.spd*B(o,'spd')*(1+.09*fi)*spdM*dm.spd),atk:Math.round(t.atk*B(o,'atk')*(1+.12*fi)*atkM*dm.atk),hp:Math.round(t.hp*(1+.12*ig)*B(o,'hp')*dm.hp),scan:Math.round(t.scan*B(o,'scan')*scanM*dm.scan)}}
const shSt=s=>T[s.type].fixed?staSt(s):st(s.type,s.owner,s.lv,s.ds);
/* ---------- estaciones orbitales: una «nave» fija con nivel (slv) y módulos (mods) ---------- */
const STAMOD={bat:{n:'Baterías',d:'+120 % ataque y +50 % casco.'},mue:{n:'Muelle',d:'Repara un 25 % por turno a tus naves en órbita.'},rad:{n:'Radar',d:'+150 de alcance de sensores.'},col:{n:'Colector',d:'Solo en gigantes gaseosos: extrae +5 de cristal por turno de la atmósfera.'},lon:{n:'Lonja',d:'Centro comercial: recoge el comercio de los planetas cercanos (lente Comercio).'}};
const STA_UP=[null,{cr:180,ore:100},{cr:260,ore:130,req:['ing',2]},{cr:400,ore:200,cry:40,req:['ing',4]}],STA_MOD={cr:120,ore:60};
function staSt(s){const b=st('est',s.owner,s.lv),L=s.slv||1,m=s.mods||[];
 return Object.assign({},b,{hp:Math.round(b.hp*L*(m.includes('bat')?1.5:1)),atk:Math.round(b.atk*L*(m.includes('bat')?2.2:1)),scan:b.scan+(m.includes('rad')?150:0),spd:0})}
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
function modWhy(s,k){const p=P(s.at);if(k==='col'&&!isGas(p))return 'Solo en gigantes gaseosos';if(s.mods.includes(k))return 'Ya instalado';if(s.mods.length>=s.slv)return 'Sin huecos: mejora la estación';if(!payable(p,s.owner,staPay(p,s.owner,STA_MOD)))return 'Faltan recursos';return ''}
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
const garMax=p=>p.owner<0?0:Math.round((8+p.pop/6+p.def*2)*(1+.08*TL(p.owner,'ing'))*B(p.owner,'def')*(hasLaw('defensa')?1.25:1)*(hasEdict(p.owner,'marcial')?1.2:1));
const garOf=p=>p.owner<0?0:Math.round(p.gar??garMax(p));
// transportes de tropas necesarios (con margen) para tomar un planeta poblado; 0 en colonias diminutas
const troopsNeed=(p,o)=>p.pop<25?0:Math.max(1,Math.ceil((p.owner>=0?garOf(p):8+p.pop/6)*1.3/(o!=null&&o>=0?armyStr(o):ARMY)));
const troopsAt=(p,o)=>G.ships.filter(s=>s.at===p.id&&s.owner===o&&T[s.type].troop&&(s.dest==null||s.dest===p.id));
const invOdds=(a,d)=>a>=d*1.6?'victoria segura':a>=d*1.25?'favorable':a>=d*.9?'igualada':'desfavorable';
// por qué no se puede desembarcar todavía ('' si se puede)
function landWhy(p,o){if(p.owner<0||!hostile(o,p.owner))return 'paz';if(p.pop<25)return 'vacio';if(p.gb&&p.gb.o!==o)return 'otro';
 if(p.def>=1)return 'def';if(G.ships.some(s=>s.at===p.id&&s.owner===p.owner&&T[s.type].atk>0))return 'flota';if(!troopsAt(p,o).length)return 'tropas';return ''}
function conquerPlanet(p,w,quiet){const old=p.owner;OWNV++;
 Object.assign(p,{owner:w,pop:Math.max(5,p.pop*.5),mines:Math.floor(p.mines*.6),fac:Math.floor(p.fac*.6),labs:Math.floor(p.labs*.5),def:0,tax:10,spec:null,terra:false,exc:null,mega:null,queue:[],lastShip:null,gb:null});
 expelFrom(p,w);
 if(w===0){G.stats.conq++;moment(`Conquistas ${p.name}${old>0&&G.dip[old].met?', que era de '+empA(old):''}.`,'g')}else if(old===0)moment(`${NameOf(w)} te ${vb(w,'arrebata','arrebatan')} ${p.name}.`,'r');
 if(!quiet&&(w===0||old===0||inR.has(p.id)))log(`${emp(w)} conquista ${p.name}, que era de ${emp(old)}.`,w===0?'g':old===0?'r':'',p.id);
 return{from:old,to:w}}
function landTroops(p,o){if(landWhy(p,o))return false;const ts=troopsAt(p,o),str=ts.length*armyStr(o),u=new Set(ts.map(s=>s.id));
 G.ships=G.ships.filter(s=>!u.has(s.id));if(p.gar==null)p.gar=garMax(p);
 if(p.gb&&p.gb.o===o){p.gb.str+=str;p.gb.a0+=str}else p.gb={o,str,a0:str,d0:p.gar,t:G.turn,r:0};
 if(o===0)log(`Tus tropas desembarcan en ${p.name}: fuerza ${str} contra una guarnición de ${Math.round(p.gar)} (${invOdds(p.gb.str,p.gar*GAR_FORT)}).`,'g',p.id);
 else if(p.owner===0){log(`¡${EmpA(o)} ${vb(o,'desembarca','desembarcan')} tropas en ${p.name}! Fuerza ${str} contra tu guarnición de ${Math.round(p.gar)}.`,'r',p.id);moment(`${EmpA(o)} ${vb(o,'invade','invaden')} ${p.name}.`,'r')}
 else if(inR.has(p.id))log(`${EmpA(o)} ${vb(o,'desembarca','desembarcan')} tropas en ${p.name}.`,'',p.id);
 return true}
// tus transportes en órbita de un planeta propio se suman a su guarnición
function reinforce(p){const ts=troopsAt(p,p.owner);if(p.owner<0||!ts.length)return false;const u=new Set(ts.map(s=>s.id));
 if(p.gar==null)p.gar=garMax(p);p.gar=Math.min(garMax(p)*2+ts.length*armyStr(p.owner),p.gar+ts.length*armyStr(p.owner));G.ships=G.ships.filter(s=>!u.has(s.id));
 if(p.owner===0)log(`${ts.length>1?ts.length+' transportes refuerzan':'Un transporte refuerza'} la guarnición de ${p.name} (${Math.round(p.gar)}).`,'g',p.id);return true}
function stepGround(){
 // la IA desembarca cuando sus tropas en órbita superan la guarnición, y refuerza sus planetas invadidos
 for(const p of G.planets){if(p.owner<0)continue;
  for(const o of [...new Set(G.ships.filter(s=>s.at===p.id&&s.owner>0&&T[s.type].troop).map(s=>s.owner))]){
   if(o===p.owner){if(p.gb)reinforce(p);continue}
   if(landWhy(p,o))continue;const str=troopsAt(p,o).length*armyStr(o);if((p.gb&&p.gb.o===o)||str>=garOf(p)*GAR_FORT*1.15)landTroops(p,o)}}
 for(const p of G.planets){
  if(p.owner<0){p.gar=null;p.gb=null;continue}
  const mx=garMax(p);if(p.gar==null)p.gar=mx;const gb=p.gb;
  if(gb&&(!G.f[gb.o]||!G.f[gb.o].alive||!hostile(gb.o,p.owner))){if(gb.o===0||p.owner===0)log(`Cesan los combates en ${p.name}: las tropas invasoras se retiran.`,'',p.id);p.gb=null}
  else if(gb){gb.r++;
   const dA=Math.max(2,gb.str*rnd(.3,.45)),dD=Math.max(1,p.gar*rnd(.3,.45)*GAR_FORT);
   p.gar=Math.max(0,p.gar-dA);gb.str=Math.max(0,gb.str-dD);p.pop=Math.max(5,p.pop*.96);
   const me=gb.o===0||p.owner===0;
   if(p.gar<=.5){const w=gb.o,left=gb.str;conquerPlanet(p,w);p.gar=Math.min(garMax(p),left);
    if(w===0)log(`¡${p.name} es tuyo! La guarnición se rinde tras ${gb.r} turno${gb.r>1?'s':''} de combate terrestre.`,'g',p.id)}
   else if(gb.str<=.5){p.gb=null;
    if(gb.o===0){log(`La invasión de ${p.name} fracasa: tus tropas han sido aniquiladas. Guarnición restante: ${Math.round(p.gar)}.`,'r',p.id);moment(`Fracasa tu invasión de ${p.name}.`,'r')}
    else if(p.owner===0){log(`¡Rechazas la invasión de ${empA(gb.o)} en ${p.name}!`,'g',p.id);moment(`Rechazas la invasión de ${p.name}.`,'g')}}
   else if(me)log(`Combate terrestre en ${p.name}: ${gb.o===0?'tus tropas':'invasores'} ${Math.round(gb.str)} · guarnición ${Math.round(p.gar)}.`,gb.o===0?'':'r',p.id)}
  else if(besieged(p)){const bomb=G.ships.filter(s=>s.at===p.id&&s.post==='ase'&&T[s.type].atk>0&&hostile(s.owner,p.owner)).reduce((a,s)=>a+shSt(s).atk,0);p.gar=Math.max(0,p.gar-Math.max(1,bomb*.05))}
  else p.gar=Math.min(Math.max(mx,p.gar),p.gar+mx*.1);
  if(p.gar>mx*2+60)p.gar=mx*2+60}}
function upgradeDiff(s){const lv=s.lv;if(!lv)return 0;const o=s.owner;return Math.max(0,TL(o,'fis')-(lv.fis||0))+Math.max(0,TL(o,'ing')-(lv.ing||0))+(dsOld(s)&&dsgReqOk(o,tplOf(o,s.ds.tid))?1:0)}
function upgradeCost(s,p){const d=upgradeDiff(s);if(!d)return null;const pl=p||(s.at!=null?P(s.at):null),c=pl?shipCost(pl,s.type):T[s.type],k=Math.min(.75,d*.12);return{cr:Math.max(10,Math.round(c.cr*k)),ore:Math.max(5,Math.round(c.ore*k)),d}}
function upgradeShip(s,p){if(!p||p.owner!==s.owner||!p.yard||s.at!==p.id)return false;const c=upgradeCost(s,p);if(!c||!canAfford(p,c))return false;G.f[s.owner].cr-=c.cr;p.ore-=c.ore;const oldM=s.mhp;s.lv={fis:TL(s.owner,'fis'),ing:TL(s.owner,'ing')};if(dsOld(s)){const t=tplOf(s.owner,s.ds.tid);s.ds=snapDs(t);s.name=s.name.replace(/^.*?(\s\d+)$/,t.n+'$1')}const nm=shSt(s).hp;s.mhp=nm;s.hp=Math.min(nm,s.hp+Math.max(0,nm-oldM));return true}
let RNG=Math.random;
const rnd=(a,b)=>a+RNG()*(b-a);
function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}let a=h>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const newSeed=()=>Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join('');
const fmt=n=>Math.floor(n).toLocaleString('es-ES');
const dst=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const climate=t=>t<20?'Helado':t<40?'Frío':t<=60?'Templado':t<=80?'Cálido':'Abrasador';
const nearest=(o,list,extra)=>{let b=null,bs=1e9;for(const q of list){const s=dst(o,q)+(extra?extra(q):0);if(s<bs){bs=s;b=q}}return b};
const rpOf=o=>G.planets.filter(p=>p.owner===o).reduce((a,p)=>a+research(p),0);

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
const SIZES={s:{n:'Pequeña',pl:30,ns:15,w:860,h:620},m:{n:'Media',pl:54,ns:27,w:1120,h:800},l:{n:'Grande',pl:90,ns:45,w:1440,h:1040}};
const SHAPES={disco:'Disco',espiral:'Espiral',anillo:'Anillo',cumulos:'Cúmulos'};
const DIFF={facil:{n:'Fácil',d:'Los rivales ingresan e investigan un 25 % menos.',inc:.75,sci:.75,cr:300},
 normal:{n:'Normal',d:'Los rivales juegan con tus mismas reglas.',inc:1,sci:1,cr:450},
 dificil:{n:'Difícil',d:'Los rivales ingresan un 18 % más e investigan un 15 % más.',inc:1.18,sci:1.15,cr:550},
 brutal:{n:'Brutal',d:'Los rivales ingresan un 50 % más, investigan un 45 % más y empiezan con más créditos.',inc:1.5,sci:1.45,cr:800}};
const LANES_OPT={libre:'Espacio libre',rutas:'Rutas estelares'};
const CRISIS_OPT={on:'Activa',off:'Desactivada'};
const LEGEND_OPT={on:'Activos',off:'Desactivados'};
const DEFVIC={conq:true,dom:true,sci:true,dip:true,eco:true,score:true};
const DEFOPT={size:'m',shape:'disco',lanes:'libre',crisis:'on',legend:'on',rivals:3,diff:'normal',seed:'',limit:200,vic:DEFVIC};
const inNeb=(x,y)=>!!(G&&G.nebs&&G.nebs.some(n=>(x-n.x)**2+(y-n.y)**2<=n.r*n.r));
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
const tradeVal=p=>p.pop*TRADE_K*pm(p,'tax')*B(p.owner,'trade')*(1+.08*TL(p.owner,'bio'));
function tradePartners(o){if(o===0)return G.dip.filter(d=>d&&d.trade&&d.state==='paz').length;
 return (G.dip[o]&&G.dip[o].trade&&G.dip[o].state==='paz'?1:0)+G.f.filter(x=>x.id&&x.id!==o&&x.alive&&getAid&&getAid(o,x.id)&&getAid(o,x.id).state==='ali').length}
function segD(s,a,b){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((s.x-a.x)*dx+(s.y-a.y)*dy)/l));return Math.hypot(a.x+t*dx-s.x,a.y+t*dy-s.y)}
let tradeMemo={};
function clearCaches(){tradeMemo={};laneCache={lanes:null,prev:{}}}
function tradeNet(o){const f=G.f[o];if(!f||!f.alive)return {routes:[],hubs:[],tot:0,mult:1,cut:0};
 const mine=G.planets.filter(p=>p.owner===o),sts=G.ships.filter(s=>s.owner===o&&isSta(s)&&s.mods.includes('lon')),k=[G.opt.seed,G.turn,o,G.ships.length,mine.length,sts.length,tradePartners(o),mine.reduce((a,p)=>a+(p.spec?p.spec.charCodeAt(0):0),0),G.ships.reduce((a,s)=>a+(s.dest!=null),0)].join('|');
 if(!tradeMemo[o]||tradeMemo[o].k!==k){const cap=capitalOf(o),hubs=[];if(cap)hubs.push({p:cap,lon:sts.some(s=>s.at===cap.id),v:0});
  for(const s of sts)if(!cap||s.at!==cap.id)hubs.push({p:P(s.at),lon:true,v:0});
  const foes=G.ships.filter(s=>T[s.type].atk>0&&s.owner!==o&&hostile(o,s.owner)),lanes=isLanes(),mult=1+.1*tradePartners(o),routes=[];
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
 homes.forEach((h,i)=>{const r=RACES[rs[i]],good=p=>Math.abs(p.temp-r.temp)<=r.tol*.4;
  const zone=planets.filter(p=>!homes.includes(p)&&dst(p,h)<=R&&homes.every(o=>o===h||dst(p,o)>dst(p,h))).sort((a,b)=>dst(a,h)-dst(b,h));
  let n=0;for(const p of zone){if(n>=FAIRGOOD)break;if(!good(p))p.temp=Math.round(Math.max(0,Math.min(100,r.temp+(RNG()*2-1)*r.tol*.35)));protectedP.add(p);n++}});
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
function newGame(race,opt){
 opt=Object.assign({},DEFOPT,opt);opt.vic=Object.assign({},DEFVIC,opt.vic,{conq:true});opt.limit=+opt.limit||200;opt.rivals=Math.max(1,Math.min(RACES.length-1,+opt.rivals||3));if(!opt.seed)opt.seed=newSeed();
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
  let n=0;for(const p of z){if(n>=FAIRGOOD)break;if(Math.abs(p.temp-cr.temp)>cr.tol*.4)p.temp=Math.round(Math.max(0,Math.min(100,cr.temp+(RNG()*2-1)*cr.tol*.35)));protectedP.add(p);n++}}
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
 {const CR=seeded(opt.seed+'|cristal');for(const p of planets)p.dCry=isGas(p)?1500:homes.includes(p)?600:(CR()<.28?Math.round(250+CR()*650):0)}
 const lanes=opt.lanes==='rutas'?genLanes(sys):[];
 const nNeb=({s:2,m:3,l:4})[opt.size]||3,nebs=[];
 for(let i=0;i<nNeb;i++){const x=Math.round(rnd(160,W-160)),y=Math.round(rnd(160,H-160)),r=Math.round(rnd(105,155));if(homes.every(h=>Math.hypot(h.x-x,h.y-y)>r+70))nebs.push({x,y,r})}
 const nWorm=opt.size==='s'?1:2,worms=[],usedW=new Set(homes.map(h=>h.sys));
 for(let k=0;k<nWorm;k++){const cands=sys.filter(q=>!usedW.has(q.id));if(cands.length<2)break;
  const a=cands[RNG()*cands.length|0],far=cands.filter(q=>q.id!==a.id&&dst(a,q)>W*.5).sort((x,y)=>dst(a,y)-dst(a,x));
  const b=far[Math.min(far.length-1,RNG()*Math.min(4,far.length)|0)];if(b){worms.push([a.id,b.id]);usedW.add(a.id);usedW.add(b.id)}}
 RNG=Math.random;
 G={turn:1,W,H,opt,sys,planets,lanes,nebs,worms,ships:[],f:rs.map((r,i)=>({id:i,race:r,cr:i?DIFF[opt.diff].cr:400,alive:true,tech:{fis:0,ing:0,bio:0},res:i?null:'ing',rp:0,cry:20,coh:0,doc:[],asc:null,edicts:[],relics:[],loadout:{w:['laser','cinetica','misil'][r%3],d:['escudo','blindaje','punto'][r%3]}})),known:{},visited:{},events:[],battles:[],log:[],nid:1,over:null};
 if(opt.custom)G.custom=Object.assign({art:'el',lead:'Líder Supremo',pers:'diplomatico'},opt.custom);
 homes.forEach((b,i)=>{const ht=(i===0&&G.custom?G.custom:RACES[rs[i]]).temp;
  Object.assign(b,{owner:i,temp:ht,ptype:ht>=40&&ht<=60?'continental':tempType(ht,b.id),feats:[],spec:null,terra:false,size:9,pop:260,mines:22,fac:22,labs:5,def:12,yard:true,tax:10,ore:320,fuel:300,dOre:2500,dFuel:1800});
  addShip(i,'exp',b);const c=addShip(i,'col',b);take(c,b,'pop',60);take(c,b,'ore',40)});
 // Monstruos espaciales protegiendo planetas ricos lejos de los mundos natales
 const nMon=({s:1,m:2,l:3})[opt.size]||2;
 const mCands=planets.filter(p=>p.owner<0&&!protectedP.has(p)&&!isGas(p)&&homes.every(h=>dst(p,h)>220)).sort((a,b)=>(b.dOre+b.dFuel)-(a.dOre+a.dFuel));
 for(let i=0;i<Math.min(nMon,mCands.length);i++){const mp=mCands[i];mp.dOre+=700;mp.dFuel+=500;if(!mp.feats.includes('ruinas')&&!mp.feats.includes('hogar'))mp.feats.push('ruinas');addNeut(MON,'mon',mp,{fis:0,ing:0})}
 const h=homes[0];G.visited[h.id]=1;cam={x:sys[h.sys].x,y:sys[h.sys].y,z:6};sel={k:'p',id:h.id};view='sel';
 initMeta();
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
function addShip(o,type,p,ds){const t=T[type],lv={fis:TL(o,'fis'),ing:TL(o,'ing')},m=st(type,o,lv,ds).hp;const s={id:G.nid++,owner:o,type,lv,x:p.x,y:p.y,at:p.id,sys:p.sys,dest:null,hp:m,mhp:m,cargo:{pop:0,ore:0},name:(ds?ds.n:t.n)+' '+(G.nid-1)};if(ds)s.ds=ds;G.ships.push(s);if(o===0&&typeof visS!=='undefined')visS.add(s.id);return s}
function addNeut(o,type,p,lv){lv=lv||{fis:0,ing:0};const t=T[type],m=st(type,o,lv).hp;const s={id:G.nid++,owner:o,type,lv,x:p.x,y:p.y,at:p.id,sys:p.sys,dest:null,hp:m,mhp:m,cargo:{pop:0,ore:0},name:t.n};G.ships.push(s);return s}
// mantenimiento: cada nave cuesta un 3 % de su precio por turno, pero las que caben en la capacidad naval (4 + 1 por planeta) no pagan;
// las estaciones pagan siempre la mitad por nivel
const UPK=.04;
const upkOf=s=>{const t=T[s.type];return t.npc||s.owner<0?0:t.cr*UPK*(t.fixed?.5*(s.slv||1):1)*B(s.owner,'ship')};
const navCap=o=>4+G.planets.filter(p=>p.owner===o).length;
function upkeep(o){let st=0,tot=0,n=0;for(const s of G.ships){if(s.owner!==o)continue;if(isSta(s))st+=upkOf(s);else{tot+=upkOf(s);n++}}
 const cap=navCap(o);return st+(n>cap?tot*(n-cap)/n:0)}
function moment(m,c){if(!G.moments)G.moments=[];G.moments.push({t:G.turn,m,c:c||''});if(G.moments.length>150)G.moments.splice(1,1)}
function log(m,c,p,b){G.log.unshift({t:G.turn,m,c:c||'',p:p==null?null:p,b:b==null?null:b});if(G.log.length>90)G.log.length=90}
const room=s=>T[s.type].cargo-s.cargo.pop-s.cargo.ore;
function take(s,p,k,n){n=Math.floor(Math.max(0,Math.min(n,room(s),k==='pop'?p.pop-5:p.ore)));if(n<=0)return 0;s.cargo[k]+=n;p[k]-=n;return n}
const COL_MIN=10;
// descarga parcial: np colonos y no mineral (sin indicar, toda la carga). Una colonia nueva exige COL_MIN colonos como mínimo
function unload(s,p,np,no){
 if(isGas(p)||(p.owner>=0&&p.owner!==s.owner))return false;
 const cl=(v,m)=>v==null?m:Math.min(m,Math.max(0,Math.floor(+v)||0));np=cl(np,s.cargo.pop);no=cl(no,s.cargo.ore);
 if(np+no<=0)return false;
 if(p.owner<0){if(np<=0||np<Math.min(COL_MIN,s.cargo.pop))return false;const so=sysOwner(p);if(so>=0&&so!==s.owner){if(s.owner===0)log(`No puedes colonizar ${p.name}: el sistema ${SY(p.sys).name} pertenece a ${empA(so)}.`,'r',p.id);return false}p.owner=s.owner;OWNV++;p.tax=10;p.built=false;p.spec=null;p.terra=false;expelFrom(p,s.owner);if(s.owner===0){log(`Has fundado una colonia en ${p.name} (habitabilidad ${Math.round(hab(p,0)*100)} %).`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,col(0));if(typeof playSfx==='function')playSfx('col')}}
 p.pop+=np;p.ore+=no;s.cargo.pop-=np;s.cargo.ore-=no;return true}
// ajusta la carga de la nave en un planeta propio hasta «to» unidades a bordo (carga o descarga)
function setCargo(s,p,k,to){if(p.owner!==s.owner||isGas(p))return 0;const cur=s.cargo[k];to=Math.max(0,Math.floor(+to)||0);
 if(to>cur)return take(s,p,k,to-cur);const g=Math.min(cur,cur-to);s.cargo[k]-=g;p[k]+=g;return -g}
const canAfford=(p,c)=>G.f[p.owner].cr>=c.cr&&p.ore>=c.ore&&(G.f[p.owner].cry||0)>=(c.cry||0);
function buildStr(p,k,n){const c=strCost(p.owner,k),f=G.f[p.owner];let d=0;for(let i=0;i<n;i++){const lim=k==='def'?capDef(p):cap(p),cur=k==='def'?Math.ceil(p.def):p[k];if(cur>=lim||!canAfford(p,c))break;f.cr-=c.cr;p.ore-=c.ore;p[k]++;d++}return d}
function buildShip(p,key){const c=shipCost(p,key);if(!canBuildHere(p)||!unl(p.owner,key)||!canAfford(p,c))return null;G.f[p.owner].cr-=c.cr;p.ore-=c.ore;if(c.cry)G.f[p.owner].cry-=c.cry;p.built=(p.built|0)+1;const tp=kTpl(p.owner,key);p.lastShip=tp?key:kType(key);return addShip(p.owner,kType(key),p,snapDs(tp))}
function queueShip(p,type){if(!p.yard||!unl(p.owner,type))return false;if(!p.queue)p.queue=[];if(p.queue.length>=8)return false;p.queue.push(type);p.lastShip=kTpl(p.owner,type)?type:kType(type);return true}
function autoExplore(s,taken){
 if(!s.auto||s.owner!==0||s.dest!=null)return false;
 const busy=taken||new Set(G.ships.filter(q=>q.owner===0&&q.id!==s.id&&q.auto&&(q.goal!=null||q.dest!=null)).map(q=>q.goal??q.dest));
 const safe=q=>{const k=G.known[q.id];return canEnter(0,q)&&(!k||k.o<=0||!hostile(0,k.o))&&!G.ships.some(x=>x.at===q.id&&x.owner<0&&visS.has(x.id))};
 const unvis=G.planets.filter(q=>!G.visited[q.id]&&!busy.has(q.id)&&safe(q));
 if(!unvis.length){s.auto=false;log(`${s.name} ha terminado la exploración automática.`,'',s.at);return false}
 const here=startSys(s);
 for(const q of unvis.slice().sort((a,b)=>(dst(s,a)-(a.sys===here?1e4:0))-(dst(s,b)-(b.sys===here?1e4:0)))){if(canReach(s,q.id)){s.dest=q.id;s.goal=q.id;s.cap=null;busy.add(q.id);return true}}
 s.auto=false;log(`${s.name} detiene la exploración automática: sin planetas alcanzables.`,'',s.at);return false}
// importar mineral a un planeta propio, a precio fijo
const ORE_P=3,ORE_LOT=100,DEEP_MINE=.3;
const CRY_P=10,CRY_COL=5,CRY_MINE=.05,MKT_MAX={ore:500,cry:100};
const oreProd=p=>{const m=mineRate(p)*(besieged(p)?.5:1),raw=m*.6,fv=Math.min(p.dOre,raw);return fv+(raw-fv)*DEEP_MINE};
function mktEnsure(){if(!G.market)G.market={offer:null,next:18,oreP:ORE_P,cryP:CRY_P};
 if(G.market.oreP==null)G.market.oreP=ORE_P;if(G.market.cryP==null)G.market.cryP=CRY_P;return G.market}
function mktPrice(k,sell){const m=mktEnsure(),base=k==='cry'?m.cryP:m.oreP;return Math.max(.5,Math.round(base*(sell?.75:1)*10)/10)}
function mktBuy(k,n,pid){if(n<=0)return false;const m=mktEnsure(),pr=mktPrice(k,false),cost=Math.round(n*pr);
 if(G.f[0].cr<cost)return false;
 if(k==='ore'){const p=pid!=null?P(pid):G.planets.filter(x=>x.owner===0).sort((a,b)=>b.pop-a.pop)[0];if(!p||p.owner!==0)return false;
  G.f[0].cr-=cost;p.ore+=n;m.oreP=Math.min(6.5,+(m.oreP+n*.004).toFixed(3));return true}
 if(k==='cry'){G.f[0].cr-=cost;G.f[0].cry=(G.f[0].cry||0)+n;m.cryP=Math.min(22,+(m.cryP+n*.05).toFixed(3));return true}
 return false}
function mktSell(k,n,pid){if(n<=0)return false;const m=mktEnsure(),pr=mktPrice(k,true);
 if(k==='ore'){const p=pid!=null?P(pid):G.planets.filter(x=>x.owner===0).sort((a,b)=>b.ore-a.ore)[0];if(!p||p.owner!==0||p.ore<n)return false;
  const gain=Math.round(n*pr);p.ore-=n;G.f[0].cr+=gain;m.oreP=Math.max(1.8,+(m.oreP-n*.004).toFixed(3));return gain}
 if(k==='cry'){if((G.f[0].cry||0)<n)return false;const gain=Math.round(n*pr);G.f[0].cry-=n;G.f[0].cr+=gain;m.cryP=Math.max(5,+(m.cryP-n*.05).toFixed(3));return gain}
 return false}
function buyCry(o,n){if(o===0)return mktBuy('cry',n);const c=n*CRY_P;if(n<=0||G.f[o].cr<c)return false;G.f[o].cr-=c;G.f[o].cry=(G.f[o].cry||0)+n;return true}
const cryRate=o=>G.planets.filter(p=>p.owner===o&&p.dCry>0).reduce((a,p)=>a+Math.min(p.dCry,mineRate(p)*CRY_MINE),0)+G.ships.filter(s=>s.owner===o&&isSta(s)&&(s.mods||[]).includes('col')).reduce((a,s)=>{const p=P(s.at);return a+(p&&p.dCry>0?Math.min(p.dCry,CRY_COL):0)},0);
function buyOre(p,n){if(p.owner===0)return mktBuy('ore',n,p.id);const c=n*ORE_P;if(p.owner<0||n<=0||G.f[p.owner].cr<c)return false;G.f[p.owner].cr-=c;p.ore+=n;return true}
function buildYard(p){if(p.yard||!canAfford(p,COST.yard))return false;G.f[p.owner].cr-=COST.yard.cr;p.ore-=COST.yard.ore;p.yard=true;return true}
function buildTerra(p){const c=terraCost(p.owner);if(!canTerra(p))return false;G.f[p.owner].cr-=c.cr;p.ore-=c.ore;p.terra=true;return true}

function sensors(o){const m=(hasDoc(o,'dis1')?1.25:1)*(hasAsc(o,'energetica')?1.3:1)*(hasRelic(o,'baliza')?1.35:1);
 return[...G.planets.filter(p=>p.owner===o).map(p=>[p.x,p.y,140*B(o,'scan')*pm(p,'scan')*m]),...G.ships.filter(s=>s.owner===o).map(s=>[s.x,s.y,shSt(s).scan])]}
function seen(p){const first=!G.known[p.id];
 G.known[p.id]={o:p.owner,pop:Math.round(p.pop),def:Math.ceil(p.def),yard:p.yard,t:G.turn};
 if(first&&G.turn>1&&inR.has(p.id)&&p.owner<0&&!isGas(p)&&hab(p,0)>=.6){
  log(`Escáneres descubren un mundo habitable en ${p.name} (${PTYPES[p.ptype].n.toLowerCase()}, ${Math.round(hab(p,0)*100)} %).`,'g',p.id);
  if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#7be08f')}}
function updVis(){const src=sensors(0),allVis=hasMega(0,'matriz');inR=new Set();visS=new Set();
 const intel=o=>o>0&&G.dip&&G.dip[o]&&(G.dip[o].ally||(G.dip[o].spy||0)>G.turn);
 const see=(x,y,own)=>{if(allVis)return true;const nf=!own&&inNeb(x,y)?.48:1;return src.some(([a,b,r])=>(a-x)**2+(b-y)**2<=(r*nf)**2)};
 for(const p of G.planets)if(p.owner===0||intel(p.owner)||see(p.x,p.y,false)){inR.add(p.id);seen(p)}
 for(const s of G.ships)if(s.owner===0||intel(s.owner)||see(s.x,s.y,false))visS.add(s.id);
 if(G.dip)for(let i=1;i<G.f.length;i++){const d=G.dip[i];if(!d.met&&G.f[i].alive&&(G.ships.some(s=>s.owner===i&&visS.has(s.id))||G.planets.some(p=>p.owner===i&&inR.has(p.id)))){d.met=true;d.since=G.turn;G.events.push({k:'contact',o:i});log(`Primer contacto con ${emp(i)}.`,'g');moment(`Primer contacto con ${empA(i)}.`)}}}

function econ(p){const f=G.f[p.owner],sg=besieged(p),m=mineRate(p)*(sg?.5:1);
 if(sg&&!p.sgOn&&p.owner===0)log(`¡${p.name} está bajo asedio! Su producción cae a la mitad y sus defensas se desgastan hasta que lo liberes.`,'r',p.id);p.sgOn=sg;
 // el asedio desgasta las defensas: −10 % por turno
 if(sg)p.def=Math.max(0,p.def*.9-.5);
 if(sg){p.pop*=.97;if(Math.random()<.3){const k=['mines','fac','labs'].sort((a,b)=>p[b]-p[a])[0];if(p[k]>0)p[k]--}}
 const raw=m*.6,fv=Math.min(p.dOre,raw),mo=fv+(raw-fv)*DEEP_MINE;
 p.ore+=mo;p.dOre-=fv;
 if(p.dCry>0){const cc=Math.min(p.dCry,m*CRY_MINE);p.dCry-=cc;f.cry=(f.cry||0)+cc}
 const inc=income(p)*(sg?.5:1);f.cr+=p.owner?inc*DF().inc:inc;
 stepSurface(p);
 if(p.terra){const trg=RC(p.owner).temp,df=trg-p.temp,rate=hasAsc(p.owner,'biologica')?10:5;if(df)p.temp+=Math.sign(df)*Math.min(rate,Math.abs(df));syncType(p);
  if(p.temp===trg){const tx=(p.feats||[]).indexOf('toxica');if(tx>=0)p.feats.splice(tx,1);p.terra=false;if(p.owner===0){log(`Terraformación completada en ${p.name}: ${p.temp}° (${PTYPES[p.ptype].n.toLowerCase()}).`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#7be08f');if(typeof playSfx==='function')playSfx('col')}}}
 if(p.exc&&--p.exc.left<=0){p.exc=null;p.excDone=true;const rk=grantRelic(p.owner);
  if(p.owner===0){if(rk){log(`¡Excavación en ${p.name} descubre una Reliquia: ${RELICS[rk].n}!`,'g',p.id);moment(`Hallazgo arqueológico en ${p.name}: ${RELICS[rk].n}.`,'g')}
   else{f.cr+=220;f.rp+=100;log(`Excavación en ${p.name} completada: +220 cr y +100 ciencia.`,'g',p.id)}
   if(typeof addFx==='function')addFx('pulse',p.x,p.y,'#f4c14e');if(typeof playSfx==='function')playSfx('col')}}
 if(p.mega&&--p.mega.left<=0){const mk=p.mega.k;p.mega=null;p.megaDone=mk;
  if(p.owner===0){log(`¡Megaproyecto completado en ${p.name}: ${MEGAS[mk].n}!`,'g',p.id);moment(`Completas el megaproyecto ${MEGAS[mk].n} en ${p.name}.`,'g');if(typeof addFx==='function')addFx('pulse',p.x,p.y,MEGAS[mk].col);if(typeof playSfx==='function')playSfx('col')}}
 if(stab(p)<25&&p.pop>20&&Math.random()<.25){p.pop=Math.max(10,p.pop*.92);p.def=Math.max(0,p.def-1);
  if(p.owner===0)log(`Disturbios por baja estabilidad en ${p.name}: baja la población y las defensas.`,'r',p.id)}
 const g=growth(p),mp=maxPop(p);
 p.pop+=g>0?p.pop*g*Math.max(0,1-p.pop/mp):p.pop*g;
 if(p.pop>mp)p.pop-=(p.pop-mp)*.1;
 p.built=0;
 if(p.pop<1){if(p.owner===0)log(p.name+' ha quedado deshabitado.','r',p.id);OWNV++;p.owner=-1;p.pop=0;p.def=0;p.spec=null;p.terra=false;p.exc=null;p.mega=null;p.queue=[];p.lastShip=null}
 return inc}
// Movimiento por turno: dentro de un sistema a velocidad sublumínica (SLK) hasta un punto de salto,
// y de ahí por el hiperespacio hasta el punto de entrada del siguiente sistema.
// live=false simula sin efectos (estimar turnos y dibujar rutas).
const MPATH=new Map();
function advance(s,live,rec){if(s.at!=null){const p=P(s.at);s.sys=p.sys;s.hop=null}
 let tau=1,g=0;const fv=Math.min(shSt(s).spd,s.cap||1e9),sv=fv*SLK,wp=rec||(live?[]:null);
 const go=(tx,ty,v)=>{const dd=Math.hypot(tx-s.x,ty-s.y);if(dd<=v*tau+1e-6){tau-=v>0?dd/v:tau;s.x=tx;s.y=ty;if(wp)wp.push([tx,ty]);return true}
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
function arriveAt(s,d){if(s.owner===0){log(s.name+' llega a '+d.name+'.','',d.id);arrive(d,s)}}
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
 const atkOf=o=>here.filter(s=>s.owner===o&&s.hp>0).reduce((a,s)=>a+shipAtk(s,adm[o]),0)+(p.owner===o?p.def*2*(1+.12*TL(o,'ing'))*pm(p,'def')*defM(o):0);
 if(!os.some(a=>atkOf(a)>0&&os.some(b=>hostile(a,b))))return;
 const pin=os.includes(0)&&os.some(x=>hostile(0,x)),rec=pin||inR.has(p.id);
 const cntBy=arr=>{const m={};for(const s of arr)m[s.type]=(m[s.type]||0)+1;return m};
 const initDef=p.owner>=0?p.def:0;
 const start=rec?os.map(o=>{const ss=here.filter(s=>s.owner===o);return{o,ships:cntBy(ss),tot:ss.length,def:p.owner===o?Math.ceil(p.def):0,atk:Math.round(atkOf(o)),lo:loadoutOf(o)}}):null;
 const wmx={},dmx={};for(const o of os){const ss=here.filter(s=>s.owner===o);wmx[o]=mixOf(ss,o,'w',p.owner===o?p.def*2:0);dmx[o]=mixOf(ss,o,'d',p.owner===o?p.def*8:0)}
 const rounds=[];
 for(let r=0;r<10;r++){
  const live=os.filter(o=>here.some(s=>s.owner===o&&s.hp>0)||(p.owner===o&&p.def>0));
  const dmg={};live.forEach(o=>dmg[o]=0);let any=false;
  for(const o of live){const a=atkOf(o),en=live.filter(x=>hostile(o,x));if(!a||!en.length)continue;any=true;for(const e of en)dmg[e]+=a*(o<0||e<0?matchupMult(o,e):mixMult(wmx[o],dmx[e]))*rnd(.8,1.2)/en.length}
  if(!any)break;
  const bAlive=rec?Object.fromEntries(live.map(o=>[o,here.filter(s=>s.owner===o&&s.hp>0).length])):null;
  const bDef=p.def;
  for(const o of live){let d=dmg[o];const arm=p.owner===o?8*(1+.12*TL(o,'ing'))*pm(p,'def')*defM(o):8;while(d>0){const tg=here.filter(s=>s.owner===o&&s.hp>0),hd=p.owner===o&&p.def>0,n=tg.length+(hd?1:0);if(!n)break;const k=Math.random()*n|0,c=Math.min(d,6);if(k<tg.length)tg[k].hp-=c*dmgTaken(tg[k],adm[o]);else p.def=Math.max(0,p.def-c/arm);d-=c}}
  if(rec){const rDmg={},rLost={},rDef={};for(const o of live){rDmg[o]=Math.round(dmg[o]);rLost[o]=bAlive[o]-here.filter(s=>s.owner===o&&s.hp>0).length;if(p.owner===o&&bDef>p.def)rDef[o]=Math.max(0,Math.ceil(bDef)-Math.ceil(p.def))}rounds.push({r:r+1,dmg:rDmg,lost:rLost,def:rDef})}
 }
 const deadPbase=here.filter(s=>s.type==='pbase'&&s.hp<=0);
 const deadMon=here.filter(s=>s.type==='mon'&&s.hp<=0);
 const deadCri=here.filter(s=>s.type==='cri_q'&&s.hp<=0);
 // amenazas abatidas (naves de la Crisis y leviatanes): puntúan para quien luchaba contra ellas
 {const nk=here.filter(s=>s.hp<=0&&(s.owner===CRI||s.owner===MON)).length;if(nk)for(const o of os)if(o>=0&&G.f[o])G.f[o].thr=(G.f[o].thr||0)+nk}
 {const lostBy={};for(const s of here)if(s.hp<=0)lostBy[s.owner]=(lostBy[s.owner]||0)+1;const defHit=initDef>p.def;
  for(const s of here){if(s.hp<=0){if(s.adm&&s.owner===0){log(`El almirante ${s.adm.n} cae con ${s.name} en ${p.name}.`,'r',p.id);moment(`Muere el almirante ${s.adm.n} en ${p.name}.`,'r')}continue}
   if(!(T[s.type].atk>0)||s.owner<0)continue;
   const hit=os.some(x=>hostile(s.owner,x)&&(lostBy[x]||(x===p.owner&&defHit)));
   if(hit){const r0=rankOf(s);s.xp=(s.xp||0)+1;if(s.adm)s.adm.v=(s.adm.v||0)+1;const r1=rankOf(s);if(r1>r0&&s.owner===0)log(`${s.name} asciende a ${RANKS[r1].n.toLowerCase()}.`,'g',p.id)}}}
 G.ships=G.ships.filter(s=>s.hp>0);
 const rem=G.ships.filter(s=>s.at===p.id&&!esc.has(s.id));
 if(deadCri.length){const winO=pin?0:(rem.find(s=>s.owner>=0)||{}).owner;
  G.ships=G.ships.filter(s=>s.owner!==CRI);
  if(G.crisis){G.crisis.active=false;G.crisis.defeated=true;G.crisis.p=null}
  if(winO===0){G.f[0].cr+=800;G.f[0].rp+=300;G.f[0].coh=(G.f[0].coh||0)+250;grantRelic(0,'nucleo');
   moment(`Destruyes el Nexo de la Crisis en ${p.name} y salvas la galaxia.`,'g');
   log(`¡VICTORIA SOBRE LA CRISIS! Destruyes el Nexo en ${p.name}: +800 cr, +300 ciencia, +250 cohesión y Reliquia «Núcleo de la Crisis».`,'g',p.id)}
  else if(winO>0){G.f[winO].cr+=600;grantRelic(winO,'nucleo');moment(`${NameOf(winO)} ${vb(winO,'destruye','destruyen')} el Nexo de la Crisis en ${p.name}.`,'g');log(`${EmpA(winO)} ${vb(winO,'destruye','destruyen')} el Nexo de la Crisis en ${p.name}.`,'g',p.id)}
  else log(`El Nexo de la Crisis ha caído en ${p.name}. La galaxia respira de nuevo.`,'g',p.id)}
 if(deadPbase.length){const winO=pin?0:(rem.find(s=>s.owner>=0)||{}).owner;
  if(G.pirates){G.pirates.base=null;G.pirates.slain=(G.pirates.slain||0)+1}
  if(winO===0){G.f[0].cr+=400;G.f[0].rp+=100;moment(`Destruyes la base pirata de ${p.name}.`,'g');log(`¡Base pirata destruida en ${p.name}! Botín: +400 cr y +100 de investigación.`,'g',p.id)}
  else if(winO>0){G.f[winO].cr+=300;if(inR.has(p.id))log(`${emp(winO)} destruye la base pirata en ${p.name}.`,'',p.id)}}
 if(deadMon.length){const winO=pin?0:(rem.find(s=>s.owner>=0)||{}).owner;
  if(winO===0){G.f[0].cr+=300;G.f[0].rp+=140;moment(`Abates un Leviatán del vacío en ${p.name}.`,'g');log(`¡Leviatán abatido en ${p.name}! Botín: +300 cr y +140 de investigación.`,'g',p.id)}
  else if(winO>0){G.f[winO].cr+=250;G.f[winO].rp+=80;if(inR.has(p.id))log(`${emp(winO)} abate un Leviatán en ${p.name}.`,'',p.id)}}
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
  const rep={id:G.nid++,t:G.turn,p:p.id,pn:p.name,pin,sides,rounds,conq,unseen:pin,win:pin?(conq?conq.to===0:enL>=mineL):null};
  G.battles.unshift(rep);if(G.battles.length>25)G.battles.length=25;bid=rep.id;
  if(typeof addFx==='function')addFx('bat',p.x,p.y,col(os[0]),col(os[1]??os[0]));
  if(pin&&typeof playSfx==='function')playSfx('bat')}
 if(pin){const mine=here.filter(s=>s.owner===0&&s.hp<=0).length,theirs=here.filter(s=>hostile(0,s.owner)&&s.hp<=0).length;G.stats.kills+=theirs;if(mine||theirs||p.owner===0||conq)log(`Batalla en ${p.name}: pierdes ${mine} nave(s) y destruyes ${theirs}.`,conq?(conq.to===0?'g':'r'):theirs>=mine?'g':'r',p.id,bid);
  if(theirs>=3&&(G.stats.heroTurn||0)<=G.turn&&!isTuto()){G.stats.heroTurn=G.turn+12;G.events.push({k:'heroe',p:p.id})}}
 else if(inR.has(p.id)&&here.some(s=>s.hp<=0))log(`Combate entre rivales en ${p.name}.`,'',p.id,bid);
 if(conq&&(conq.to===0||conq.from===0||inR.has(p.id)))log(`${emp(conq.to)} conquista ${p.name}, que era de ${emp(conq.from)}.`,conq.to===0?'g':conq.from===0?'r':'',p.id,bid);
}

function ai(o){
 const f=G.f[o],pers=RC(o).pers,mine=G.planets.filter(p=>p.owner===o).sort((a,b)=>b.pop-a.pop),myS=G.ships.filter(s=>s.owner===o&&!isSta(s));
 if(canUnlockDoc(o)){const pref=({agresivo:['sup','exp','pro','dis'],expansionista:['exp','sup','pro','dis'],cientifico:['dis','pro','exp','sup'],mercader:['pro','dis','exp','sup'],diplomatico:['pro','exp','dis','sup']})[RC(o).pers]||['pro','sup','dis','exp'];
  for(const tr of pref){const idx=DOCTRINES[tr].perks.findIndex((_,j)=>canPickPerk(o,tr,j));if(idx>=0){unlockPerk(o,tr,idx);break}}}
 if(canAscend(o)){const ap=({agresivo:'energetica',cientifico:'energetica',mercader:'sintetica',diplomatico:'sintetica',expansionista:'biologica'})[RC(o).pers]||'sintetica';pickAsc(o,ap)}
 if(!f.res||TL(o,f.res)>=MAXL){const bias={fis:-.4,ing:-.2,bio:.1};f.res=Object.keys(TECH).filter(k=>TL(o,k)<MAXL).sort((a,b)=>TL(o,a)+bias[a]-TL(o,b)-bias[b])[0]||null}
 for(const p of mine){p.tax=p.pop>maxPop(p)*.85?14:8;
  if(!p.spec&&p.pop>=70){const cnt=k=>mine.filter(x=>x.spec===k).length;
   if(p.yard&&cnt('astillero')<1)p.spec='astillero';
   else if((p.feats||[]).includes('ruinas')||(p.feats||[]).includes('hogar')||(cnt('cientifico')<2&&p.labs>=6))p.spec='cientifico';
   else if(p.dOre>1200&&cnt('minero')<2)p.spec='minero';
   else if(p.fac>=12&&cnt('industrial')<2)p.spec='industrial'}}
 // si sobra dinero, compra mineral para sus astilleros (igual que el jugador)
 if(f.cr>900&&(f.cry||0)<60)buyCry(o,Math.min(40,Math.floor((f.cr-800)/CRY_P)));
 if(f.cr>1200)for(const y of mine.filter(p=>p.yard&&p.ore<250)){const n=Math.min(250-y.ore,Math.floor((f.cr-1000)/ORE_P));if(n>0)buyOre(y,n)}
 const cols=myS.filter(s=>s.type==='col'),free=G.planets.filter(p=>p.owner<0&&!isGas(p)&&!(sysOwner(p)>=0&&sysOwner(p)!==o));
 let nWar=myS.filter(s=>T[s.type].atk>0).length,nTro=myS.filter(s=>T[s.type].troop).length;
 const wantGate=G.opt.vic.sci&&!f.gate&&techSum(o)>=TECH_MAX(),gp=wantGate?mine.filter(p=>p.yard).sort((a,b)=>b.ore-a.ore)[0]:null;
 if(gp&&f.cr>=GATE.cr&&gp.ore>=GATE.ore)startGate(o,gp);
 // mientras ahorra para la Puerta Estelar solo construye naves con lo que le sobra
 for(const y of mine.filter(p=>p.yard&&(!wantGate||(p!==gp&&f.cr>GATE.cr+400)))){
  if(cols.length<Math.min(3,free.length)&&y.pop>90){const c=buildShip(y,'col');if(c)cols.push(c)}
  else if(G.turn>12&&nWar>=3&&nTro<Math.min(3,1+Math.floor(nWar/5))&&f.cr>T.tro.cr+60){if(buildShip(y,'tro'))nTro++}
  else if(G.turn>4){const best=['aco','des','cru','fra'].find(k=>unl(o,k)&&y.ore>=shipCost(y,k).ore&&(f.cry||0)>=shipCost(y,k).cry)||'fra';if(!buildShip(y,best)&&G.turn%3===0&&f.cr>shipCost(y,'fra').cr*2)buildShip(y,'fra')}}
 if(f.cr>700){const c=mine.find(p=>!p.yard&&p.pop>80&&p.ore>=150);if(c)buildYard(c)}
 // estaciones: una nueva en el planeta más expuesto y módulos o mejoras para las que hay
 if(f.cr>480&&staCount(o)<maxSta(o)){const foes=G.planets.filter(q=>q.owner>=0&&q.owner!==o);const cp=mine.filter(p=>!staAt(p)&&p.pop>60&&canSta(p,o)).sort((a,b)=>Math.min(...foes.map(q=>dst(a,q)),9e9)-Math.min(...foes.map(q=>dst(b,q)),9e9))[0];if(cp)buildSta(cp,o)}
 else if(f.cr>420){const mOrd=pers==='mercader'?['lon','bat','mue','rad']:pers==='cientifico'?['rad','lon','bat','mue']:['bat','lon','mue','rad'];
  for(const s of G.ships.filter(s=>s.owner===o&&isSta(s))){if(s.mods.length<s.slv){const k=mOrd.find(k=>!s.mods.includes(k));if(k&&addMod(s,k))break}else if(f.cr>650&&upSta(s))break}}
 // superficie: despejar obstáculos y estudiar o aprovechar biosferas cuando sobra dinero
 if(f.cr>320){const cp=mine.filter(p=>!p.clr&&p.obs.length&&p.pop>40).sort((a,b)=>b.pop-a.pop)[0];if(cp){const k=cp.obs.find(k=>canClear(cp,k));if(k)startClear(cp,k)}}
 if(f.cr>260)for(const p of mine.filter(p=>p.bio)){const bi=BIOS[p.bio],bad=Object.values(bi.b).every(v=>v<1)&&!(bi.st>0);
  if(bad&&p.bioSt==='con'&&canBio(p,'err')){bioAct(p,'err');break}if(canBio(p,'est')){bioAct(p,'est');break}if(!bad&&f.cr>500&&canBio(p,'apr')){bioAct(p,'apr');break}}
 if(!wantGate&&TL(o,'bio')>=TERRA_REQ&&f.cr>850){const tp=mine.find(p=>!p.terra&&needsTerra(p,o)&&(Math.abs(p.temp-RC(o).temp)>=20||(p.feats||[]).includes('toxica'))&&canTerra(p));if(tp)buildTerra(tp)}
 if(!wantGate&&f.cr>350){const ep=mine.find(p=>canExc(p));if(ep)startExc(ep)}
 if(!wantGate&&techSum(o)>=MEGA_REQ&&f.cr>1500){const mp=mine.find(p=>p.yard&&!p.mega&&!p.megaDone);if(mp){const mk=['recolector','megaast','matriz'].find(k=>canMega(mp,k));if(mk)startMega(mp,mk)}}
 const w=k=>k==='labs'?(pers==='cientifico'?1.35:2):k==='fac'?(pers==='mercader'?.78:1):1;
 const reserve=wantGate?GATE.cr:G.turn>4?T[['aco','des','cru','fra'].find(k=>unl(o,k))].cr+30:60;
 for(const p of mine){if(p===gp&&p.ore<GATE.ore)continue;let k=0;while(k++<30&&f.cr>reserve){const ord=['mines','fac','labs'].sort((a,b)=>p[a]*w(a)-p[b]*w(b));if(!ord.some(x=>buildStr(p,x,1)))break}
  if(p.def<Math.min(capDef(p),G.turn/2)&&f.cr>80)buildStr(p,'def',2)}
 const taken=new Set(cols.filter(c=>c.goal!=null||c.dest!=null).map(c=>c.goal??c.dest));
 const sendToward=(s,tg)=>sendShipPath(s,tg.id);
 const reachFrom=(fromId,tgId)=>!isLanes()||!!findPath(fromId,tgId,o);
 const pick=s=>{const cands=G.planets.filter(q=>q.owner<0&&!(staAt(q)&&staAt(q).owner!==o)&&!(sysOwner(q)>=0&&sysOwner(q)!==o)&&!isGas(q)&&!taken.has(q.id)&&!G.ships.some(x=>x.at===q.id&&x.owner<0)).sort((a,b)=>(dst(s,a)+(400-maxPop(a,o))*.6)-(dst(s,b)+(400-maxPop(b,o))*.6));
  for(const t of cands){if(sendToward(s,t)){taken.add(t.id);break}}};
 for(const s of cols){if(s.dest!=null||s.at==null)continue;const p=P(s.at);
  if(s.cargo.pop>0){if(p.owner<0)unload(s,p);else pick(s)}
  else if(p.owner===o&&p.pop>50){take(s,p,'pop',Math.min(80,p.pop-35));take(s,p,'ore',30);pick(s)}
  else{const h=nearest(s,mine.filter(q=>q.pop>60));if(h&&h.id!==p.id)sendToward(s,h)}}
 const war=myS.filter(s=>T[s.type].atk>0),idle=war.filter(s=>s.dest==null&&s.at!=null);
 for(const s of idle){const pl=P(s.at);if(pl.owner===o&&pl.yard&&f.cr>280&&upgradeDiff(s)>=2)upgradeShip(s,pl)}
 // almirantes
 if(f.cr>550&&war.length>=5&&admCount(o)<maxAdm(o)){const c=war.filter(s=>!s.adm).sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];if(c)recruitAdm(c,RC(o).pers==='agresivo'?'ofe':'ten')}
 const gates=G.f.filter(x=>x.alive&&x.gate&&hostile(o,x.id)).sort((a,b)=>a.gate.left-b.gate.left);
 const criShip=G.crisis&&G.crisis.active?G.ships.find(s=>s.type==='cri_q'&&s.at!=null):null;
 if(f.gate){const gp0=P(f.gate.p);for(const s of idle)if(s.at!==gp0.id){s.post='agr';sendToward(s,gp0)}return}
 if(gates.length&&idle.length>=2){const tg=P(gates[0].gate.p);for(const s of idle)if(s.at!==tg.id){s.post='agr';sendToward(s,tg)}else s.post='ase';
  // con tropas, para poder ocupar el planeta de la Puerta y detenerla
  const have=G.ships.filter(x=>x.owner===o&&T[x.type].troop&&(x.at===tg.id||x.goal===tg.id||x.dest===tg.id)).length;
  for(const t of myS.filter(t=>T[t.type].troop&&t.dest==null&&t.at!=null&&t.at!==tg.id).sort((a,b)=>dst(a,tg)-dst(b,tg)).slice(0,Math.max(0,troopsNeed(tg)-have)))sendToward(t,tg);
  if(f.cr>T.tro.cr+40&&have+myS.filter(t=>T[t.type].troop).length<troopsNeed(tg)){const y=nearest(tg,mine.filter(q=>canBuildHere(q)&&canAfford(q,shipCost(q,'tro'))));if(y)buildShip(y,'tro')}
  return}
 if(criShip&&idle.length>=3){const tg=P(criShip.at);for(const s of idle)if(s.at!==tg.id){s.post='agr';sendToward(s,tg)}return}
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
  const need=troopsNeed(tg)-G.ships.filter(x=>x.owner===o&&T[x.type].troop&&(x.at===tg.id||x.goal===tg.id||x.dest===tg.id)).length;
  for(const t of tros.filter(t=>t.at!==tg.id).sort((a,b)=>dst(a,tg)-dst(b,tg)).slice(0,Math.max(0,need)))sendToward(t,tg)}
 // 3. ataque: reunir la flota en un planeta propio y lanzarla cuando haya ventaja clara
 if(f.war&&(P(f.war.tg).owner<0||!hostile(o,P(f.war.tg).owner)||P(f.war.rally).owner!==o||G.turn-f.war.t>40))f.war=null;
 const power=pool.reduce((a,s)=>a+shSt(s).atk,0);
 const atkR=pers==='agresivo'?1.15:(pers==='mercader'||pers==='diplomatico')?1.45:1.3;
 if(!f.war&&pool.length>=3){const c={x:pool.reduce((a,s)=>a+s.x,0)/pool.length,y:pool.reduce((a,s)=>a+s.y,0)/pool.length};
  const rallies=mine.filter(q=>!thr.some(x=>x.p===q));
  const cand=G.planets.filter(p=>p.owner>=0&&hostile(o,p.owner)&&defOf(p)*atkR<power+40&&rallies.some(r=>reachFrom(r.id,p.id)));
  const tg=nearest(c,cand,p=>defOf(p)*6-p.pop*.5);
  if(tg){const rally=nearest(tg,rallies.filter(q=>reachFrom(q.id,tg.id)));if(rally)f.war={tg:tg.id,rally:rally.id,t:G.turn}}}
 if(f.war){const tg=P(f.war.tg),rally=P(f.war.rally),at=pool.filter(s=>s.at===rally.id),gp=at.reduce((a,s)=>a+shSt(s).atk,0);
  if(at.length>=2&&gp>=defOf(tg)*atkR+10){for(const s of at){s.post='eva';sendToward(s,tg)}
   const tr=tros.filter(t=>t.at===rally.id).slice(0,troopsNeed(tg));for(const t of tr)sendToward(t,tg);f.war=null}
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
 gas:{n:'Nube de deuterio',w:14,y:{cr:7},d:'Una nube de combustible pesado que se puede recolectar y vender.'},
 geo:{n:'Geoda exótica',w:7,y:{cry:1,sci:2},d:'Una roca hueca tapizada de cristales que no existen en ningún planeta.'},
 pla:{n:'Planetoide helado',w:12,y:{ore:3,sci:1},d:'Un mundo enano de hielo y roca, demasiado pequeño para colonizarlo.'},
 pec:{n:'Pecio antiguo',w:9,y:{sci:2,ore:3},d:'Los restos de una nave de una civilización desaparecida.'},
 neg:{n:'Microagujero negro',w:5,y:{sci:6},d:'Una singularidad diminuta y estable: un laboratorio natural de física extrema.'}};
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
const obYield=(o,k)=>{const m=1+.08*TL(o,'ing')*(1)+(hasDoc(o,'pro1')?.1:0),y=SOBJ[k].y,r={};for(const x in y)r[x]=+(y[x]*m).toFixed(1);return r};
function obWhy(o,S,ob){if(ob.o===o)return 'ya';if(ob.o>=0)return 'otro';if(sysOwnS(S.id)!==o)return 'sistema';const h=obHub(o,S);if(!h||!canAfford(h,OB_COST))return 'coste';return ''}
function buildOb(o,sid,i){const S=SY(sid),ob=S&&S.ob&&S.ob[i];if(!ob||obWhy(o,S,ob))return false;const h=obHub(o,S);G.f[o].cr-=OB_COST.cr;h.ore-=OB_COST.ore;ob.o=o;
 if(ob.k==='pec'){h.ore+=60;G.f[o].rp+=60;if(o===0)log(`Al montar la estación en el ${SOBJ.pec.n.toLowerCase()} de ${S.name} recuperas +60 de mineral y +60 de ciencia.`,'g')}
 return true}
function obsOf(o){const r=[];for(const S of G.sys)for(let i=0;i<(S.ob||[]).length;i++)if(S.ob[i].o===o)r.push([S,S.ob[i],i]);return r}
function obTotals(o){const t={ore:0,cry:0,sci:0,cr:0};for(const [,ob] of obsOf(o)){const y=obYield(o,ob.k);for(const k in y)t[k]+=y[k]}return t}
function stepObs(){for(const S of G.sys){if(!S.ob)continue;const so=sysOwnS(S.id);
  for(const ob of S.ob){if(ob.o<0)continue;
   if(ob.o>=0&&(!G.f[ob.o]||!G.f[ob.o].alive)){ob.o=-1;continue}
   if(so>=0&&so!==ob.o){const old=ob.o;ob.o=so;if(old===0||so===0)log(`${so===0?'Tomas':`${EmpA(so)} ${vb(so,'toma','toman')}`} la estación de extracción del ${SOBJ[ob.k].n.toLowerCase()} de ${S.name}${old===0?'':''}.`,so===0?'g':'r');continue}
   const y=obYield(ob.o,ob.k),f=G.f[ob.o];if(y.cr)f.cr+=y.cr*(ob.o?DF().inc:1);if(y.sci)f.rp+=y.sci*(ob.o?DF().sci:1);if(y.cry)f.cry=(f.cry||0)+y.cry;if(y.ore){const h=obHub(ob.o,S);if(h)h.ore+=y.ore}}}
 // la IA explota los objetos de sus sistemas cuando le sobra dinero
 if(!isTuto())for(let o=1;o<G.f.length;o++){const f=G.f[o];if(!f.alive||f.cr<OB_COST.cr+260)continue;
  for(const S of G.sys){if(!S.ob||sysOwnS(S.id)!==o)continue;const i=S.ob.findIndex(ob=>ob.o<0);if(i>=0&&buildOb(o,S.id,i))break}}}
function endTurn(){
 if(G.over)return;OWNV++;closeCtx();const mark=G.log[0];
 if(!isTuto()){diplo();stepThreats()}
 {const taken=new Set(G.ships.filter(s=>s.owner===0&&s.auto&&s.dest!=null).map(s=>s.dest));
  for(const s of G.ships)if(s.owner===0&&s.auto&&s.dest==null)autoExplore(s,taken)}
 if(!isTuto())for(let i=1;i<G.f.length;i++)if(G.f[i].alive)ai(i);
 move();
 for(const p of G.planets)battle(p);
 if(!isTuto())stepGround();
 let inc=0;for(const p of G.planets)if(p.owner>=0){const r=econ(p);if(p.owner===0)inc+=r}
 stepObs();
 for(const f of G.f){if(!f.alive)continue;const tn=tradeNet(f.id);f.trd=tn.tot;f.cr+=f.id?tn.tot*DF().inc:tn.tot;if(!f.id)inc+=tn.tot;
  if(f.id===0)for(const r of tn.routes){if(r.cut&&!r.src.tcut)log(`Ruta comercial de ${r.src.name} cortada: hay naves hostiles en el camino.`,'r',r.src.id);r.src.tcut=r.cut}}
 // mantenimiento de naves y estaciones: si no llega el dinero, las tripulaciones sin paga dañan las naves
 for(const f of G.f){if(!f.alive)continue;const u=upkeep(f.id);if(!f.id)inc-=Math.min(u,f.cr);if(f.cr>=u){f.cr-=u;continue}
  f.cr=0;for(const s of G.ships)if(s.owner===f.id&&!isSta(s))s.hp=Math.max(s.mhp*.25,s.hp-s.mhp*.05);
  if(f.id===0)log(`No tienes créditos para pagar el mantenimiento de la flota (${Math.round(u)} cr): tus naves se deterioran.`,'r')}
 for(const p of G.planets)if(p.owner===0&&p.yard&&p.queue&&p.queue.length){
  while(canBuildHere(p)&&p.queue.length){const nt=p.queue[0];if(!unl(0,nt)||!canAfford(p,shipCost(p,nt)))break;p.queue.shift();const sh=buildShip(p,nt);if(sh)log(`${sh.name} sale del astillero de ${p.name} (cola).`,'g',p.id)}}
 for(const f of G.f){if(!f.alive)continue;f.rp+=rpOf(f.id)*(f.id?DF().sci:1);f.coh=(f.coh||0)+cohRate(f.id);
  if(f.coh<0){f.coh=0;if(f.edicts&&f.edicts.length){f.edicts=[];if(f.id===0)log('Cohesión agotada: tus edictos activos se han suspendido.','r')}}
  while(f.res&&f.tech[f.res]<MAXL&&f.rp>=tcost(f.tech[f.res])){
   const before=BUILDABLE.filter(k=>unl(f.id,k));
   f.rp-=tcost(f.tech[f.res]);f.tech[f.res]++;
   if(f.id===0){log(`Investigación completada: ${TECH[f.res].n} nivel ${f.tech[f.res]}.`,'g');if(typeof playSfx==='function')playSfx('col');for(const k of BUILDABLE)if(unl(0,k)&&!before.includes(k))log(`Nuevo diseño de nave disponible: ${T[k].n}.`,'g')}
   if(f.tech[f.res]>=MAXL){if(f.id===0)moment(`Completas la rama de ${TECH[f.res].n}.`,'g');const dn=TECH[f.res].n;f.res=null;while(f.rq&&f.rq.length&&!f.res){const nx=f.rq.shift();if(f.tech[nx]<MAXL)f.res=nx}if(f.id===0)log(f.res?`Rama de ${dn} completada: sigue ${TECH[f.res].n} (de tu cola).`:`Rama de ${dn} completada: elige otra investigación.`)}}}
 for(const s of G.ships){if(s.owner<0||isSta(s))continue;const p=s.at!=null?P(s.at):null;
  if(p&&p.owner===s.owner){s.hp=Math.min(s.mhp,s.hp+s.mhp*(p.yard?.25:.1)*pm(p,'rep'));continue}
  if(s.ds&&(s.ds.a||[]).includes('nano'))s.hp=Math.min(s.mhp,s.hp+s.mhp*.1);
  }
 // estaciones: se reparan solas y el Muelle repara a las naves propias en órbita
 for(const a of G.ships.filter(s=>isSta(s)&&(s.mods||[]).includes('col'))){const gp=P(a.at);if(gp&&gp.dCry>0){const cc=Math.min(gp.dCry,CRY_COL);gp.dCry-=cc;G.f[a.owner].cry=(G.f[a.owner].cry||0)+cc}}
 for(const a of G.ships.filter(isSta)){a.hp=Math.min(a.mhp,a.hp+a.mhp*.1);if(a.mods.includes('mue'))for(const s of G.ships)if(s.owner===a.owner&&s.at===a.at&&!isSta(s)){s.hp=Math.min(s.mhp,s.hp+s.mhp*.25)}}
 for(const a of G.ships.filter(s=>s.adm&&s.adm.t==='log'))for(const s of G.ships)if(s.owner===a.owner&&(a.at!=null?s.at===a.at:s.at==null&&Math.abs(s.x-a.x)<1&&Math.abs(s.y-a.y)<1))s.hp=Math.min(s.mhp,s.hp+s.mhp*.1);
 const was=G.f.map(f=>f.alive);
 for(const f of G.f)f.alive=G.planets.some(p=>p.owner===f.id)||G.ships.some(s=>s.owner===f.id);
 G.f.forEach((f,i)=>{if(i&&was[i]&&!f.alive){log(`${EmpA(i)} ${vb(i,'ha','han',1)} sido eliminad${ag(i)} de la galaxia.`,'g');moment(`${NameOf(i)} ${vb(i,'desaparece','desaparecen')} de la galaxia.`)}});
 {const np=G.planets.filter(p=>p.owner===0).length,mx=G.stats.maxPl||1;if(np>mx){for(const m of [2,5,10,20,30,50,75])if(mx<m&&np>=m)moment(m===2?'Fundas tu primera colonia.':`Tu imperio alcanza ${m} planetas.`,'g');G.stats.maxPl=np}}
 G.turn++;
 if(!isTuto()){stepCouncil();stepChains();stepCrisis();stepMarket();empireEvent()}checkMissions();
 log(`Turno ${G.turn}: ${inc<0?'−':'+'}${fmt(Math.abs(inc))} créditos (tras el mantenimiento) y +${fmt(rpOf(0))} de investigación.`);
 checkVictory();record();
 updVis();save();pruneSel();render();toasts(mark?G.log.slice(0,G.log.indexOf(mark)):G.log.slice());
 if(G.over)showEnd();else showEvent();
}
function showEnd(){const w=G.over==='win',k=endKind();$('#endt').textContent=w?(VIC[k]?VIC[k].v:'Victoria'):'Derrota';$('#endt').className=w?'good':'bad';$('#endp').textContent=endText();stFin=true;$('#ends').innerHTML=statsHTML();$('#bcont2').hidden=!(w&&k!=='conq');$('#endc').hidden=false;drawStat()}
const SLOTK=i=>'imperios-vacio-slot-'+i;
const validSave=d=>!!(d&&Array.isArray(d.planets)&&Array.isArray(d.ships)&&Array.isArray(d.f)&&d.f[0]&&d.f[0].tech);
const isTuto=()=>!!(G&&G.opt&&G.opt.tuto);
function save(){try{localStorage.setItem(isTuto()?KEY+'-tuto':KEY,JSON.stringify(G))}catch(e){}}
function loadGame(){try{const d=JSON.parse(localStorage.getItem(KEY));if(validSave(d))return d}catch(e){}return null}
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


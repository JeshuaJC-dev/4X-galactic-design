const $=s=>document.querySelector(s);
const KEY='imperios-vacio-v2',OPTKEY='imperios-vacio-opciones',MAXL=6;let W=1400,H=1000;
const RACES=[
 {n:'Humanos',emp:'Unión Terrana',col:'#4fd8ef',temp:50,tol:53,b:{tax:1.05},d:'Adaptables y comerciantes. Toleran climas muy variados.'},
 {n:'Kessari',emp:'Hegemonía Kessari',col:'#ff6b5b',temp:78,tol:48,b:{atk:1.3,mine:1.1},d:'Reptiles de mundos desérticos, con una cultura guerrera.'},
 {n:'Vey',emp:'Colmena Vey',col:'#a68bff',temp:25,tol:45,b:{grow:1.4,tax:.8},d:'Insectoides de mundos fríos que se multiplican sin descanso.'},
 {n:'Solanos',emp:'Gremio Solano',col:'#f4c14e',temp:62,tol:45,b:{tax:1.1,mine:1.1,atk:.85},d:'Mercaderes e ingenieros mineros de mundos templados y cálidos.'},
 {n:'Lumini',emp:'Concordia Lumini',col:'#ff8fd0',temp:12,tol:48,b:{sci:1.4},d:'Seres cristalinos de mundos helados, obsesionados con el saber.'},
 {n:'Tharn',emp:'Clanes Tharn',col:'#6fe08a',temp:86,tol:48,b:{spd:1.25,scan:1.3,mine:1.2,grow:1.15},d:'Nómadas de mundos volcánicos, exploradores incansables.'}];
['la','la','la','el','la','los'].forEach((a,i)=>RACES[i].art=a);
const vb=(o,s,p,rev)=>RC(o).art==='los'&&(rev||o===0||(G.dip&&G.dip[o]&&G.dip[o].met))?p:s,ag=o=>({la:'a',el:'o',los:'os'})[RC(o).art];
const empA=o=>RC(o).art+' '+RC(o).emp,EmpA=o=>{const s=empA(o);return s[0].toUpperCase()+s.slice(1)};
const BL={tax:'ingresos',atk:'ataque',sci:'ciencia',grow:'crecimiento',mine:'minería',spd:'velocidad',scan:'sensores'};
const traits=r=>Object.entries(r.b).map(([k,v])=>`${v>1?'+':'−'}${Math.round(Math.abs(v-1)*100)} % ${BL[k]}`).join(' · ');
const TECH={
 prop:{n:'Propulsión',d:'+12 % velocidad y −6 % consumo de combustible por nivel.'},
 arm:{n:'Armamento',d:'+15 % ataque por nivel. Desbloquea cruceros (1), destructores (2) y acorazados (4).'},
 def:{n:'Blindaje',d:'+15 % casco de naves nuevas y fuerza de las defensas planetarias por nivel.'},
 ind:{n:'Industria',d:'+15 % minería y +10 % producción de fábricas por nivel.'},
 bio:{n:'Biología',d:'+8° de tolerancia térmica y +10 % crecimiento por nivel: más planetas habitables.'}};
const tcost=l=>Math.round(50*(l+1)**1.7);
const T={
 exp:{n:'Explorador',spd:95,hp:12,atk:0,cr:40,ore:15,tank:120,fc:.08,cargo:0,scan:160},
 col:{n:'Colonizador',spd:55,hp:20,atk:0,cr:60,ore:30,tank:100,fc:.1,cargo:120,scan:80},
 car:{n:'Carguero',spd:60,hp:40,atk:0,cr:90,ore:45,tank:160,fc:.14,cargo:400,scan:80},
 fra:{n:'Fragata',spd:75,hp:45,atk:9,cr:110,ore:60,tank:120,fc:.12,cargo:0,scan:100},
 cru:{n:'Crucero',spd:62,hp:120,atk:22,cr:240,ore:140,tank:170,fc:.18,cargo:0,scan:110,req:{arm:1}},
 des:{n:'Destructor',spd:70,hp:160,atk:36,cr:340,ore:200,tank:180,fc:.2,cargo:0,scan:120,req:{arm:2,prop:1}},
 aco:{n:'Acorazado',spd:50,hp:380,atk:70,cr:600,ore:380,tank:240,fc:.3,cargo:0,scan:130,req:{arm:4,def:3}}};
const COST={mines:{cr:4,ore:0},fac:{cr:6,ore:1},labs:{cr:8,ore:2},def:{cr:10,ore:3},yard:{cr:250,ore:150}};
let G=null,sel=null,view=null,lens='pol',cam={x:W/2,y:H/2,z:.7},visS=new Set(),inR=new Set(),pickRace=0;
const P=id=>G.planets[id];
const RC=o=>RACES[G.f[o].race],col=o=>RC(o).col,emp=o=>RC(o).emp;
const B=(o,k)=>RC(o).b[k]||1,TL=(o,k)=>G.f[o].tech[k];
const tolr=o=>RC(o).tol+TL(o,'bio')*8;
const hab=(p,o)=>Math.max(0,1-Math.abs(p.temp-RC(o).temp)/tolr(o));
const maxPop=(p,o=p.owner)=>Math.round(20+380*hab(p,o));
const cap=p=>Math.floor(10+p.pop*.4);
const capDef=p=>Math.floor(5+p.pop*.15);
const income=p=>p.pop*p.tax*.008*B(p.owner,'tax')+p.fac*.5*(1+.1*TL(p.owner,'ind'));
const research=p=>(p.pop*.04+p.labs)*B(p.owner,'sci');
const mineRate=p=>p.mines*B(p.owner,'mine')*(1+.15*TL(p.owner,'ind'));
const growth=p=>{const g=.06-p.tax*.004;return g>0?g*B(p.owner,'grow')*(1+.1*TL(p.owner,'bio')):g};
const unl=(o,k)=>Object.entries(T[k].req||{}).every(([b,l])=>TL(o,b)>=l);
const reqTxt=k=>Object.entries(T[k].req||{}).map(([b,l])=>TECH[b].n+' '+l).join(' y ');
function st(type,o){const t=T[type];return{spd:Math.round(t.spd*B(o,'spd')*(1+.12*TL(o,'prop'))),atk:Math.round(t.atk*B(o,'atk')*(1+.15*TL(o,'arm'))),hp:Math.round(t.hp*(1+.15*TL(o,'def'))),fc:t.fc*(1-.06*TL(o,'prop')),scan:Math.round(t.scan*B(o,'scan')),tank:t.tank}}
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
 `<path d="M10 14l18 11 18-11M10 26l18 11 18-11M10 38l18 11 18-11" ${sw} stroke-width="4" stroke-linecap="round"/>`];
 return `<svg width="${s}" height="${s}" viewBox="0 0 56 56" aria-hidden="true">${g[i]}</svg>`}

/* ---------- opciones de partida ---------- */
const SIZES={s:{n:'Pequeña',pl:30,w:1100,h:800},m:{n:'Media',pl:54,w:1400,h:1000},l:{n:'Grande',pl:90,w:1800,h:1300}};
const SHAPES={disco:'Disco',espiral:'Espiral',anillo:'Anillo',cumulos:'Cúmulos'};
const DIFF={facil:{n:'Fácil',d:'Los rivales ingresan e investigan un 25 % menos.',inc:.75,sci:.75,cr:300},
 normal:{n:'Normal',d:'Los rivales juegan con tus mismas reglas.',inc:1,sci:1,cr:450},
 dificil:{n:'Difícil',d:'Los rivales ingresan un 25 % más e investigan un 20 % más.',inc:1.25,sci:1.2,cr:600},
 brutal:{n:'Brutal',d:'Los rivales ingresan un 50 % más, investigan un 45 % más y empiezan con más créditos.',inc:1.5,sci:1.45,cr:800}};
const DEFVIC={conq:true,dom:true,sci:true,dip:true,eco:true,score:true};
const DEFOPT={size:'m',shape:'disco',rivals:3,diff:'normal',seed:'',limit:200,vic:DEFVIC};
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
 homes.forEach((h,i)=>{const r=RACES[rs[i]],good=p=>Math.abs(p.temp-r.temp)<=r.tol*.4;
  const zone=planets.filter(p=>!homes.includes(p)&&dst(p,h)<=R&&homes.every(o=>o===h||dst(p,o)>dst(p,h))).sort((a,b)=>dst(a,h)-dst(b,h));
  let n=zone.filter(good).length;for(const p of zone){if(n>=FAIRGOOD)break;if(good(p))continue;p.temp=Math.round(Math.max(0,Math.min(100,r.temp+(RNG()*2-1)*r.tol*.35)));n++}});
 return homes}
const FAIRGOOD=4;

function names(n){const sy=['ka','ri','zon','te','vel','mar','os','ul','den','sa','tor','qui','lun','ax','be','ne','fi','ra','go','ish','dra','me','co','pha','yr'];const out=new Set();while(out.size<n){let s='';const k=2+(RNG()<.4);for(let i=0;i<k;i++)s+=sy[RNG()*sy.length|0];s=s[0].toUpperCase()+s.slice(1);if(RNG()<.16)s+=' '+['II','IV','Prime','Menor','VII'][RNG()*5|0];out.add(s)}return[...out]}

function newGame(race,opt){
 opt=Object.assign({},DEFOPT,opt);opt.vic=Object.assign({},DEFVIC,opt.vic,{conq:true});opt.limit=+opt.limit||200;opt.rivals=Math.max(1,Math.min(RACES.length-1,+opt.rivals||3));if(!opt.seed)opt.seed=newSeed();
 const sz=SIZES[opt.size]||SIZES.m;W=sz.w;H=sz.h;RNG=seeded(opt.seed+'|'+opt.size+'|'+opt.shape+'|'+opt.rivals);
 const gen=shapeGen(opt.shape,opt.rivals+1),pts=[];let tries=0,dmin=opt.shape==='cumulos'?64:72;
 while(pts.length<sz.pl&&tries<20000){tries++;if(tries%3000===0)dmin*=.9;let [x,y]=gen();x=Math.max(50,Math.min(W-50,x));y=Math.max(50,Math.min(H-50,y));if(pts.some(p=>Math.hypot(p.x-x,p.y-y)<dmin))continue;pts.push({x,y})}
 const nm=names(pts.length);
 const planets=pts.map((q,i)=>({id:i,name:nm[i],x:Math.round(q.x),y:Math.round(q.y),temp:Math.round(rnd(0,100)),size:Math.round(rnd(4,9)),owner:-1,pop:0,mines:0,fac:0,labs:0,def:0,yard:false,tax:10,ore:Math.round(rnd(0,80)),fuel:Math.round(rnd(0,60)),dOre:Math.round(rnd(300,1800)),dFuel:Math.round(rnd(200,1200)),built:false}));
 const others=RACES.map((_,i)=>i).filter(i=>i!==race);for(let i=others.length-1;i>0;i--){const j=RNG()*(i+1)|0;[others[i],others[j]]=[others[j],others[i]]}
 const rs=[race,...others.slice(0,opt.rivals)];
 const homes=placeHomes(planets,rs);
 RNG=Math.random;
 G={turn:1,W,H,opt,planets,ships:[],f:rs.map((r,i)=>({id:i,race:r,cr:i?DIFF[opt.diff].cr:400,alive:true,tech:{prop:0,arm:0,def:0,ind:0,bio:0},res:i?null:'ind',rp:0})),known:{},visited:{},events:[],log:[],nid:1,over:null};
 homes.forEach((b,i)=>{
  Object.assign(b,{owner:i,temp:RACES[rs[i]].temp,size:9,pop:260,mines:22,fac:22,labs:5,def:12,yard:true,tax:10,ore:320,fuel:300,dOre:2500,dFuel:1800});
  addShip(i,'exp',b);const c=addShip(i,'col',b);take(c,b,'pop',60);take(c,b,'ore',40)});
 const h=homes[0];G.visited[h.id]=1;cam={x:h.x,y:h.y,z:.9};sel={k:'p',id:h.id};view='sel';
 initMeta();
 moment(`${vb(0,'Nace','Nacen')} ${empA(0)} en ${h.name}.`,'g');
 log(`${vb(0,'Nace','Nacen')} ${empA(0)}. Tu mundo natal es ${h.name}. Explora, investiga y coloniza para crecer.`,'g');
 updVis();save();
}
function addShip(o,type,p){const t=T[type],m=st(type,o).hp;const s={id:G.nid++,owner:o,type,x:p.x,y:p.y,at:p.id,dest:null,hp:m,mhp:m,fuel:0,cargo:{pop:0,ore:0},name:t.n+' '+(G.nid-1)};refuel(s,p);G.ships.push(s);return s}
function refuel(s,p){const k=Math.min(T[s.type].tank-s.fuel,p.fuel);if(k>0){s.fuel+=k;p.fuel-=k}}
function moment(m,c){if(!G.moments)G.moments=[];G.moments.push({t:G.turn,m,c:c||''});if(G.moments.length>150)G.moments.splice(1,1)}
function log(m,c,p){G.log.unshift({t:G.turn,m,c:c||'',p:p==null?null:p});if(G.log.length>90)G.log.length=90}
const room=s=>T[s.type].cargo-s.cargo.pop-s.cargo.ore;
function take(s,p,k,n){n=Math.floor(Math.max(0,Math.min(n,room(s),k==='pop'?p.pop-5:p.ore)));if(n<=0)return 0;s.cargo[k]+=n;p[k]-=n;return n}
function unload(s,p){
 if(p.owner>=0&&p.owner!==s.owner)return false;
 if(p.owner<0){if(s.cargo.pop<=0)return false;p.owner=s.owner;p.tax=10;p.built=false;if(s.owner===0)log(`Has fundado una colonia en ${p.name} (habitabilidad ${Math.round(hab(p,0)*100)} %).`,'g',p.id)}
 p.pop+=s.cargo.pop;p.ore+=s.cargo.ore;s.cargo.pop=0;s.cargo.ore=0;return true}
const canAfford=(p,c)=>G.f[p.owner].cr>=c.cr&&p.ore>=c.ore;
function buildStr(p,k,n){const c=COST[k],f=G.f[p.owner];let d=0;for(let i=0;i<n;i++){const lim=k==='def'?capDef(p):cap(p),cur=k==='def'?Math.ceil(p.def):p[k];if(cur>=lim||!canAfford(p,c))break;f.cr-=c.cr;p.ore-=c.ore;p[k]++;d++}return d}
function buildShip(p,type){const t=T[type];if(!p.yard||p.built||!unl(p.owner,type)||!canAfford(p,t))return null;G.f[p.owner].cr-=t.cr;p.ore-=t.ore;p.built=true;return addShip(p.owner,type,p)}
function buildYard(p){if(p.yard||!canAfford(p,COST.yard))return false;G.f[p.owner].cr-=COST.yard.cr;p.ore-=COST.yard.ore;p.yard=true;return true}

function sensors(o){return[...G.planets.filter(p=>p.owner===o).map(p=>[p.x,p.y,140*B(o,'scan')]),...G.ships.filter(s=>s.owner===o).map(s=>[s.x,s.y,st(s.type,o).scan])]}
function seen(p){G.known[p.id]={o:p.owner,pop:Math.round(p.pop),def:Math.ceil(p.def),yard:p.yard,t:G.turn}}
function updVis(){const src=sensors(0);inR=new Set();visS=new Set();
 const see=(x,y)=>src.some(([a,b,r])=>(a-x)**2+(b-y)**2<=r*r);
 for(const p of G.planets)if(see(p.x,p.y)){inR.add(p.id);seen(p)}
 for(const s of G.ships)if(s.owner===0||see(s.x,s.y))visS.add(s.id);
 if(G.dip)for(let i=1;i<G.f.length;i++){const d=G.dip[i];if(!d.met&&G.f[i].alive&&(G.ships.some(s=>s.owner===i&&visS.has(s.id))||G.planets.some(p=>p.owner===i&&inR.has(p.id)))){d.met=true;d.since=G.turn;G.events.push({k:'contact',o:i});log(`Primer contacto con ${emp(i)}.`,'g');moment(`Primer contacto con ${empA(i)}.`)}}}

function econ(p){const f=G.f[p.owner],m=mineRate(p);
 const mo=Math.min(p.dOre,m*.6),mf=Math.min(p.dFuel,m*.4);
 p.ore+=mo;p.dOre-=mo;p.fuel+=mf;p.dFuel-=mf;
 const inc=income(p);f.cr+=p.owner?inc*DF().inc:inc;
 const g=growth(p),mp=maxPop(p);
 p.pop+=g>0?p.pop*g*Math.max(0,1-p.pop/mp):p.pop*g;
 if(p.pop>mp)p.pop-=(p.pop-mp)*.1;
 p.built=false;
 if(p.pop<1){if(p.owner===0)log(p.name+' ha quedado deshabitado.','r',p.id);p.owner=-1;p.pop=0;p.def=0}
 return inc}
function move(){for(const s of G.ships){if(s.dest==null)continue;const d=P(s.dest),t=st(s.type,s.owner),dd=Math.hypot(d.x-s.x,d.y-s.y);
 const step=Math.min(t.spd,s.cap||1e9,dd,s.fuel/t.fc);
 if(step<.5&&dd>.5){if(s.owner===0)log(s.name+' no tiene combustible para avanzar.','r',s.dest);continue}
 s.fuel=Math.max(0,s.fuel-step*t.fc);
 if(step>=dd-.01){s.x=d.x;s.y=d.y;s.at=d.id;s.dest=null;s.cap=null;if(s.owner===0){log(s.name+' llega a '+d.name+'.','',d.id);arrive(d,s)}}
 else{s.x+=(d.x-s.x)/dd*step;s.y+=(d.y-s.y)/dd*step;s.at=null}}}
function battle(p){
 const here=G.ships.filter(s=>s.at===p.id);
 const os=[...new Set(here.map(s=>s.owner))];
 if(p.owner>=0&&!os.includes(p.owner))os.push(p.owner);
 if(os.length<2)return;
 const atkOf=o=>here.filter(s=>s.owner===o&&s.hp>0).reduce((a,s)=>a+st(s.type,o).atk,0)+(p.owner===o?p.def*2*(1+.15*TL(o,'def')):0);
 if(!os.some(a=>atkOf(a)>0&&os.some(b=>hostile(a,b))))return;
 const pin=os.includes(0)&&os.some(x=>hostile(0,x));
 for(let r=0;r<10;r++){
  const live=os.filter(o=>here.some(s=>s.owner===o&&s.hp>0)||(p.owner===o&&p.def>0));
  const dmg={};live.forEach(o=>dmg[o]=0);let any=false;
  for(const o of live){const a=atkOf(o),en=live.filter(x=>hostile(o,x));if(!a||!en.length)continue;any=true;for(const e of en)dmg[e]+=a*rnd(.8,1.2)/en.length}
  if(!any)break;
  for(const o of live){let d=dmg[o];const arm=p.owner===o?8*(1+.15*TL(o,'def')):8;while(d>0){const tg=here.filter(s=>s.owner===o&&s.hp>0),hd=p.owner===o&&p.def>0,n=tg.length+(hd?1:0);if(!n)break;const k=Math.random()*n|0,c=Math.min(d,6);if(k<tg.length)tg[k].hp-=c;else p.def=Math.max(0,p.def-c/arm);d-=c}}
 }
 if(pin){const mine=here.filter(s=>s.owner===0&&s.hp<=0).length,theirs=here.filter(s=>hostile(0,s.owner)&&s.hp<=0).length;G.stats.kills+=theirs;if(mine||theirs||p.owner===0)log(`Batalla en ${p.name}: pierdes ${mine} nave(s) y destruyes ${theirs}.`,theirs>=mine?'g':'r',p.id)}
 else if(inR.has(p.id)&&here.some(s=>s.hp<=0))log(`Combate entre rivales en ${p.name}.`,'',p.id);
 G.ships=G.ships.filter(s=>s.hp>0);
 const rem=G.ships.filter(s=>s.at===p.id);
 if(p.owner>=0&&p.def<=0&&!rem.some(s=>s.owner===p.owner)){
  const att=[...new Set(rem.filter(s=>T[s.type].atk>0&&hostile(s.owner,p.owner)).map(s=>s.owner))];
  if(att.length){const w=att.sort((a,b)=>atkOf(b)-atkOf(a))[0],old=p.owner;
   Object.assign(p,{owner:w,pop:Math.max(5,p.pop*.5),mines:Math.floor(p.mines*.6),fac:Math.floor(p.fac*.6),labs:Math.floor(p.labs*.5),def:0,tax:10});
   if(w===0){G.stats.conq++;moment(`Conquistas ${p.name}${old>0&&G.dip[old].met?', que era de '+empA(old):''}.`,'g')}else if(old===0)moment(`${NameOf(w)} te ${vb(w,'arrebata','arrebatan')} ${p.name}.`,'r');
   if(w===0||old===0||inR.has(p.id))log(`${emp(w)} conquista ${p.name}, que era de ${emp(old)}.`,w===0?'g':old===0?'r':'',p.id)}}
}

function ai(o){
 const f=G.f[o],mine=G.planets.filter(p=>p.owner===o).sort((a,b)=>b.pop-a.pop),myS=G.ships.filter(s=>s.owner===o);
 if(!f.res||TL(o,f.res)>=MAXL){const bias={arm:-.6,ind:-.3,def:-.2,prop:0,bio:.2};f.res=Object.keys(TECH).filter(k=>TL(o,k)<MAXL).sort((a,b)=>TL(o,a)+bias[a]-TL(o,b)-bias[b])[0]||null}
 for(const p of mine)p.tax=p.pop>maxPop(p)*.85?14:8;
 const cols=myS.filter(s=>s.type==='col'),free=G.planets.filter(p=>p.owner<0);
 const wantGate=G.opt.vic.sci&&!f.gate&&techSum(o)>=5*MAXL,gp=wantGate?mine.filter(p=>p.yard).sort((a,b)=>b.ore-a.ore)[0]:null;
 if(gp&&f.cr>=GATE.cr&&gp.ore>=GATE.ore)startGate(o,gp);
 for(const y of mine.filter(p=>p.yard&&!wantGate)){
  if(cols.length<Math.min(3,free.length)&&y.pop>90){const c=buildShip(y,'col');if(c)cols.push(c)}
  else if(G.turn>4){const best=['aco','des','cru','fra'].find(k=>unl(o,k)&&y.ore>=T[k].ore)||'fra';if(!buildShip(y,best)&&G.turn%3===0&&f.cr>T.fra.cr*2)buildShip(y,'fra')}}
 if(f.cr>700){const c=mine.find(p=>!p.yard&&p.pop>80&&p.ore>=150);if(c)buildYard(c)}
 const w=k=>k==='labs'?2:1;
 const reserve=wantGate?GATE.cr:G.turn>4?T[['aco','des','cru','fra'].find(k=>unl(o,k))].cr+30:60;
 for(const p of mine){if(p===gp&&p.ore<GATE.ore)continue;let k=0;while(k++<30&&f.cr>reserve){const ord=['mines','fac','labs'].sort((a,b)=>p[a]*w(a)-p[b]*w(b));if(!ord.some(x=>buildStr(p,x,1)))break}
  if(p.def<Math.min(capDef(p),G.turn/2)&&f.cr>80)buildStr(p,'def',2)}
 const taken=new Set(cols.filter(c=>c.dest!=null).map(c=>c.dest));
 const pick=s=>{const t=nearest(s,G.planets.filter(q=>q.owner<0&&!taken.has(q.id)),q=>(400-maxPop(q,o))*.6);if(t){s.dest=t.id;taken.add(t.id)}};
 for(const s of cols){if(s.dest!=null||s.at==null)continue;const p=P(s.at);
  if(s.cargo.pop>0){if(p.owner<0)unload(s,p);else pick(s)}
  else if(p.owner===o&&p.pop>50){take(s,p,'pop',Math.min(80,p.pop-35));take(s,p,'ore',30);pick(s)}
  else{const h=nearest(s,mine.filter(q=>q.pop>60));if(h&&h.id!==p.id)s.dest=h.id}}
 const idle=myS.filter(s=>T[s.type].atk>0&&s.dest==null&&s.at!=null);
 const power=idle.reduce((a,s)=>a+st(s.type,o).atk,0);
 if(idle.length>=4||power>=70){
  const c={x:idle.reduce((a,s)=>a+s.x,0)/idle.length,y:idle.reduce((a,s)=>a+s.y,0)/idle.length};
  const tg=nearest(c,G.planets.filter(p=>p.owner>=0&&hostile(o,p.owner)),p=>p.def*8);
  if(tg)for(const s of idle)if(s.at!==tg.id&&s.fuel>=dst(s,tg)*st(s.type,o).fc*1.05)s.dest=tg.id}
}

function endTurn(){
 if(G.over)return;closeCtx();const mark=G.log[0];
 diplo();
 for(let i=1;i<G.f.length;i++)if(G.f[i].alive)ai(i);
 move();
 for(const p of G.planets)battle(p);
 let inc=0;for(const p of G.planets)if(p.owner>=0){const r=econ(p);if(p.owner===0)inc+=r}
 for(const f of G.f){if(!f.alive)continue;f.rp+=rpOf(f.id)*(f.id?DF().sci:1);
  while(f.res&&f.tech[f.res]<MAXL&&f.rp>=tcost(f.tech[f.res])){
   const before=Object.keys(T).filter(k=>unl(f.id,k));
   f.rp-=tcost(f.tech[f.res]);f.tech[f.res]++;
   if(f.id===0){log(`Investigación completada: ${TECH[f.res].n} nivel ${f.tech[f.res]}.`,'g');for(const k of Object.keys(T))if(unl(0,k)&&!before.includes(k))log(`Nuevo diseño de nave disponible: ${T[k].n}.`,'g')}
   if(f.tech[f.res]>=MAXL){if(f.id===0)moment(`Completas la rama de ${TECH[f.res].n}.`,'g');if(f.id===0)log(`Rama de ${TECH[f.res].n} completada: elige otra investigación.`);f.res=null}}}
 for(const s of G.ships){if(s.at==null)continue;const p=P(s.at);if(p.owner!==s.owner)continue;refuel(s,p);s.hp=Math.min(s.mhp,s.hp+s.mhp*(p.yard?.25:.1))}
 const was=G.f.map(f=>f.alive);
 for(const f of G.f)f.alive=G.planets.some(p=>p.owner===f.id)||G.ships.some(s=>s.owner===f.id);
 G.f.forEach((f,i)=>{if(i&&was[i]&&!f.alive){log(`${EmpA(i)} ${vb(i,'ha','han',1)} sido eliminad${ag(i)} de la galaxia.`,'g');moment(`${NameOf(i)} ${vb(i,'desaparece','desaparecen')} de la galaxia.`)}});
 {const np=G.planets.filter(p=>p.owner===0).length,mx=G.stats.maxPl||1;if(np>mx){for(const m of [2,5,10,20,30,50,75])if(mx<m&&np>=m)moment(m===2?'Fundas tu primera colonia.':`Tu imperio alcanza ${m} planetas.`,'g');G.stats.maxPl=np}}
 G.turn++;
 empireEvent();checkMissions();
 log(`Turno ${G.turn}: +${fmt(inc)} créditos y +${fmt(rpOf(0))} de investigación.`);
 checkVictory();record();
 updVis();save();pruneSel();render();toasts(mark?G.log.slice(0,G.log.indexOf(mark)):G.log.slice());
 if(G.over)showEnd();else showEvent();
}
function showEnd(){const w=G.over==='win',k=endKind();$('#endt').textContent=w?(VIC[k]?VIC[k].v:'Victoria'):'Derrota';$('#endt').className=w?'good':'bad';$('#endp').textContent=endText();stFin=true;$('#ends').innerHTML=statsHTML();$('#endc').hidden=false;drawStat()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}}
function loadGame(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.planets&&d.ships&&d.f&&d.f[0].tech)return d}catch(e){}return null}


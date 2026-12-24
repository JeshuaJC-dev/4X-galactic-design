// Reglas del desembarco jugable: mapa, órdenes, daños, objetivos, dificultad y unión con la partida, y sus traducciones. Sin navegador.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), src = f => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const ls = lang => ({ getItem: k => k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null, setItem() {} });
new Function('document', 'localStorage', 'assert', ['i18n.js', 'logic.js', 'meta.js', 'sucesos.js', 'companias.js', 'desembarco.js'].map(src).join('\n') + `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}save=()=>{};showEnd=()=>{};
const near=(a,b)=>assert(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b)),a+' ≠ '+b),mk=(s,str,gar,n=4,w=4)=>dNew({seed:s,type:'x',str,gar,n,w});
// mapas: siempre jugables, repetibles y con los dos bandos completos
for(let s=1;s<=300;s++){const D=mk(s,60+s%90,40+s%70,1+s%9,s%8),f=dFlow(D.c,dhx(0,4));assert.deepEqual(D,mk(s,60+s%90,40+s%70,1+s%9,s%8));for(const k in D.ob){assert(f[D.ob[k].h]<=16);assert.equal(D.c[D.ob[k].h],0)}
 near(dSum(D,0),D.A0);near(dSum(D,1),D.D0);assert.equal(new Set(D.u.map(u=>u.h)).size,D.u.length);for(const u of D.u){assert(D.c[u.h]!==3);assert(u.o?!dZone(u.h):dZone(u.h)===1)}assert(D.u.some(u=>u.g&&u.h===D.ob.man.h))}
// distancias y vecinas coinciden
for(let h=0;h<DW*DH;h++)for(let i=0;i<DW*DH;i++)assert.equal(ddist(h,i)===1,DNB[h].includes(i));
// aterrizar en un flanco cuesta un 15 %
{const D=mk(3,100,80),u=D.u[0],fl=D.c.findIndex((t,h)=>dZone(h)===2&&t!==3);assert(!dPlace(D,u.id,dhx(8,4)));assert(dPlace(D,u.id,fl));const a=u.hp;dStart(D);near(u.hp,a*.85);assert(!dPlace(D,u.id,dhx(0,0)));assert(D.tg!=null)}
// atacar: lo previsto es lo que pasa, y cada unidad ataca una vez
{const D=mk(4,100,80);dStart(D);const a=D.u.find(u=>!u.o&&u.k==='inf'),b=D.u.find(u=>u.o&&u.k==='inf'&&!u.g);a.h=dhx(5,4);b.h=DNB[a.h].find(h=>D.c[h]!==3&&!D.u.some(u=>u!==b&&u.h===h));const p=dPrev(D,a,b),x=a.hp,y=b.hp;assert(p.d>0&&p.b>0);assert.equal(dAttack(D,a.id,b.id).length,1);near(b.hp,y-p.d);near(a.hp,x-p.b);assert.equal(dAttack(D,a.id,b.id).length,0);assert.deepEqual(dReach(D,a),{});assert.equal(dMove(D,a.id,dhx(5,5)).length,0)}
// cobertura, altura y escudo cambian el daño; la artillería no recibe respuesta ni dispara pegada
{const D=mk(5,100,80);D.c.fill(0);D.fase='juego';const a=D.u.find(u=>!u.o&&u.k==='inf'),b=D.u.find(u=>u.o&&u.k==='inf'&&!u.g),far=dhx(4,4);a.h=dhx(3,4);b.h=far;const d=dDmg(D,a,b);D.c[far]=1;near(dDmg(D,a,b),d*.68);D.c[far]=4;near(dDmg(D,a,b),d*.6);D.c[far]=0;D.c[a.h]=2;near(dDmg(D,a,b),d*1.2);D.c[a.h]=0;
 b.h=DNB[D.ob.man.h][0];assert(dShield(D,b.h));near(dDmg(D,a,b),d*.8);D.ob.esc.o=0;assert(!dShield(D,b.h));near(dDmg(D,a,b),d);const r=D.u.find(u=>u.k==='art');assert(!dIn('art',far,DNB[far][0]));assert(dIn('art',far,dhx(7,4)));assert(r)}
// objetivos: la artillería no toma nada; el mando acaba la batalla; los cañones cambian de bando
{const D=mk(6,100,80);D.fase='juego';const u=D.u.find(u=>!u.o&&u.k==='inf'),ev=[];D.u=D.u.filter(x=>x.h!==D.ob.bat.h&&x.h!==D.ob.man.h);u.h=D.ob.bat.h;u.k='art';dTake(D,u,ev);assert.equal(ev.length,0);u.k='inf';dTake(D,u,ev);assert.equal(D.ob.bat.o,0);assert(D.u.find(x=>x.h===D.tg).o===1);u.h=DNB[D.ob.man.h].find(h=>D.c[h]!==3&&!dAt(D,h));u.mv=u.at=false;const e=dMove(D,u.id,D.ob.man.h);assert(e.some(x=>x.k==='fin'));assert.equal(D.win,true)}
// bombardeos: uno por turno, no bajo el escudo, y también hieren a los propios
{const D=mk(7,100,80,4,6);assert.equal(D.orb,3);assert(dBombWhy(D,0));D.fase='juego';assert(dBombWhy(D,D.ob.man.h));const u=D.u.find(u=>!u.o),a=u.hp;assert(dBomb(D,u.h).length);assert(u.hp<a);assert(dBombWhy(D,u.h));assert.equal(dBomb(D,u.h).length,0);assert.equal(mk(7,100,80,4,0).orb,0)}
// partidas enteras: acaban, nada se sale de rango, y la dificultad depende de las fuerzas
const juega=D=>{dStart(D);let n=0;while(D.fase==='juego'){assert(n++<DTURN+1);dAI(D,0);for(const u of D.u)assert(u.hp>=0&&u.hp<=u.mx+1e-9&&D.c[u.h]!==3);assert.equal(new Set(D.u.filter(u=>u.hp>0).map(u=>u.h)).size,D.u.filter(u=>u.hp>0).length);dTurn(D)}return D.win===true};
const GW=r=>{let w=0;for(let i=1;i<=150;i++)w+=juega(mk(i,100*r,100,2+i%5,0));return w/150},w5=GW(.5),w8=GW(.8),w12=GW(1.2);assert(w5<.1&&w8>.1&&w8<.6&&w12>.95,'dificultad: '+[w5,w8,w12]);
// en la partida: condiciones, coste, resultado y salida a medias
const prep=(n,win)=>{newGame(0,{seed:'desembarco',rivals:2,size:'s'});OWNV++;Object.assign(G.dip[1],{met:true,state:'guerra'});G.dip[1].state='war';const p=G.planets.filter(q=>q.owner===1).sort((a,b)=>b.pop-a.pop)[0];p.def=0;p.gar=30;G.ships=G.ships.filter(s=>s.at!==p.id);const h=G.ships.find(s=>s.owner===0);for(let i=0;i<n;i++)G.ships.push({...JSON.parse(JSON.stringify(h)),id:9000+i,type:'tro',at:p.id,sys:p.sys,dest:null,goal:null});return p};
{const p=prep(0);assert.equal(desWhy(p),'tropas');assert.equal(desNew(p),null)}
{const p=prep(4),n=G.ships.length;assert.equal(desWhy(p),'');assert(desNew(p));near(DES.D.A0,4*armyStr(0));near(DES.D.D0,30*GAR_FORT);desClose();assert(!p.gb&&G.ships.length===n,'cancelar antes de bajar no debe gastar tropas')}
{const p=prep(4),n=G.ships.length;desNew(p);const D=DES.D;assert(desGo());assert.equal(G.ships.length,n-4);assert.equal(p.gb.o,0);near(p.gb.str,dSum(D,0));dAI(D,0);dTurn(D);desClose();near(p.gb.str,dSum(D,0));near(p.gar,dSum(D,1)/GAR_FORT);assert(desWhy(p),'no se puede volver a entrar');stepGround();assert(p.gb||p.owner===0)}
{const p=prep(6);desNew(p);const D=DES.D;desGo();while(D.fase==='juego'){dAI(D,0);dTurn(D)}assert.equal(D.win,true);assert.equal(desSync(),'win');assert.equal(p.owner,0);assert(p.gar>0&&!p.gb);desClose();assert.equal(p.owner,0)}
{const p=prep(1);p.gar=90;desNew(p);const D=DES.D;desGo();while(D.fase==='juego'){dAI(D,0);dTurn(D)}assert.equal(D.win,false);desClose();assert(p.owner===1&&!p.gb&&p.gar<=90)}
console.log('Reglas del desembarco correctas (gana el '+[w5,w8,w12].map(x=>Math.round(x*100)+' %').join(', ')+' con el 50, 80 y 120 % de la fuerza y sin flota en órbita).')`)({ querySelector: () => null, getElementById: () => null }, ls('es'), assert);
// traducciones: todos los textos de la pantalla y de las reglas
const txt = [...new Set([...(src('ui-desembarco.js') + src('desembarco.js')).matchAll(/'((?:[A-ZÁÉÍÓÚ{]|ya ha|alc)[^'\\`<>=;]{3,})'/g)].map(m => m[1]).filter(x => / |^[A-Z][a-zíóú]+$/.test(x) && !/^(Escape|Enter|BUTTON)/.test(x)))];
for (const l of ['en', 'pt', 'fr', 'de']) { const f = new Function('document', 'localStorage', src('i18n.js') + '\nreturn tr')({ querySelector: () => null }, ls(l)), same = { pt: ['alcance {0}', 'Turno {0}', 'Cancelar', 'Planeta conquistado', 'Blindados', 'Cobertura', 'Zona segura', 'Terminar turno'] }; assert.deepEqual(txt.filter(x => f(x.replace(/\{(\d)\}/g, (_, i) => 7 + +i)) === x.replace(/\{(\d)\}/g, (_, i) => 7 + +i) && !(same[l] || []).includes(x)), [], 'sin traducir en ' + l); }
console.log(txt.length + ' textos traducidos.');

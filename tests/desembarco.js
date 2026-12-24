// Reglas del desembarco jugable: mapa, órdenes, daños, objetivos, dificultad y unión con la partida, y sus traducciones. Sin navegador.
const { src } = require('./comun');
const assert = require('node:assert/strict');
const ls = lang => ({ getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {} });
new Function(
  'document',
  'localStorage',
  'assert',
  ['i18n.js', 'logic', 'meta', 'sucesos.js', 'companias.js', 'desembarco.js'].map(src).join('\n') +
    `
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
// unidades legendarias: el Titán ignora cobertura y escudo; los Viltrumitas vuelan sobre los cortados, no reciben respuesta y no toman objetivos
{const D=dNew({seed:8,type:'x',str:60,gar:80,n:3,w:0,leg:[{k:'col',f:30,id:901},{k:'cae',f:20,id:902}]});near(D.A0,110);near(dSum(D,0),110);D.fase='juego';const c=D.u.find(u=>u.k==='col'),v=D.u.find(u=>u.k==='cae'),b=D.u.find(u=>u.o&&u.k==='inf'&&!u.g);
 const h=dhx(4,4);D.c.fill(0);D.ob.esc.o=0;b.h=h;c.h=v.h=dhx(3,4);const d=dDmg(D,c,b);D.c[h]=1;near(dDmg(D,c,b),d);D.ob.esc.o=1;D.ob.esc.h=h;near(dDmg(D,c,b),d);D.c[h]=0;c.h=dhx(0,0);assert.equal(dPrev(D,v,b,v.h).b,0);
 D.u=D.u.filter(u=>u===v);for(let y=0;y<DH;y++)D.c[dhx(5,y)]=3;v.h=dhx(4,4);const R=dReach(D,v);assert(R[dhx(6,4)],'los Viltrumitas deben cruzar un cortado');assert(!R[dhx(5,4)]);v.k='inf';assert(!dReach(D,v)[dhx(6,4)]);v.k='cae';const ev=[];v.h=D.ob.bat.h;D.ob.bat.o=1;dTake(D,v,ev);assert.equal(ev.length,0)}
// ayudan si son tuyas y estorban si las tiene el defensor; el total de fuerza es el mismo
const GL=(r,leg,dleg)=>{let w=0;for(let i=1;i<=120;i++){const L=leg.map(([k,f],j)=>({k,f:100*r*f,id:j+1}));w+=juega(dNew({seed:i,type:'x',str:100*r-L.reduce((a,l)=>a+l.f,0),gar:100,n:2+i%5,w:0,leg:L,dleg}))}return w/120};
{const n=GL(.8,[]),c=GL(.8,[['col',.4]]),dc=GL(1,[],'col'),dv=GL(1,[],'cae'),m=GL(1,[]);assert(c>n&&dc<m&&dv<m&&dc>.2&&dv>.2,'legendarias: '+[n,c,m,dc,dv]);console.log('Con el Titán ganas '+Math.round(c*100)+' % en vez de '+Math.round(n*100)+' %; contra uno, '+Math.round(dc*100)+' % y contra Viltrumitas '+Math.round(dv*100)+' % en vez de '+Math.round(m*100)+' %.')}
// en la partida: bajan sin gastarse, vuelven heridas si ganas, se pierden si caen y pueden quedarse arriba
const leg=(p,t)=>{const s=addShip(0,t,p);s.at=p.id;s.name=t==='tit'?'Flota de Titanes':'Escuadra Viltrumita';return s};
{const p=prep(0),s=leg(p,'tit');assert.equal(desWhy(p),'');s.noland=1;assert.equal(desWhy(p),'tropas');s.noland=0;s.hp=s.mhp*.2;assert.equal(desWhy(p),'tropas')}
{const p=prep(5),s=leg(p,'tit'),n=G.ships.length;desNew(p);const D=DES.D;near(D.A0,8*armyStr(0));assert(desGo());assert.equal(G.ships.length,n-6);while(D.fase==='juego'){dAI(D,0);dTurn(D)}assert.equal(D.win,true);const u=D.u.find(u=>u.lg===s.id);desClose();assert.equal(p.owner,0);const q=G.ships.find(x=>x.id===s.id);assert.equal(!!q,u.hp>0);if(q){assert.equal(q.at,p.id);assert(q.hp>0&&q.hp<=q.mhp)}}
{const p=prep(1);p.gar=200;const s=leg(p,'vil');desNew(p);const D=DES.D;desGo();while(D.fase==='juego'){dAI(D,0);dTurn(D)}assert.equal(D.win,false);desClose();assert(!G.ships.some(x=>x.id===s.id),'si pierdes el combate, se pierde')}
{const p=prep(5),s=leg(p,'tit');assert(landTroops(p,0));assert(p.gb.leg.length===1);JSON.parse(JSON.stringify(G));for(let i=0;i<30&&p.gb;i++)stepGround();assert.equal(p.owner,0);assert(G.ships.some(x=>x.id===s.id),'en el combate automático también vuelve')}
// el rival más fuerte se queda con las que nadie reclutó, una vez cada una
{const p=prep(0),m=Math.random;G.opt.legend='on';G.turn=120;p.gar=null;G.legT=null;G.ships=G.ships.filter(s=>!LEGT[s.type]);for(const q of G.planets)if(q.owner>0)q.pop=60;Math.random=()=>0;legStep();legStep();legStep();Math.random=m;const l=G.planets.filter(p=>p.leg);assert(l.length>=1&&l.length<=2);assert(l.every(p=>p.owner>0));const q=l[0],a=garMax(q),k=q.leg;q.leg=null;assert(Math.abs(a-garMax(q)*1.4)<2);q.leg=k;conquerPlanet(q,0);assert.equal(q.leg,null)}
console.log('Reglas del desembarco correctas (gana el '+[w5,w8,w12].map(x=>Math.round(x*100)+' %').join(', ')+' con el 50, 80 y 120 % de la fuerza y sin flota en órbita).')`,
)({ querySelector: () => null, getElementById: () => null }, ls('es'), assert);
// traducciones: todos los textos de la pantalla y de las reglas
const txt = [
  ...new Set(
    [...(src('ui-desembarco.js') + src('desembarco.js')).matchAll(/'((?:[A-ZÁÉÍÓÚ{]|ya ha|alc)[^'\\`<>=;]{3,})'/g)]
      .map(m => m[1])
      .filter(x => / |^[A-Z][a-zíóú]+$/.test(x) && !/^(Escape|Enter|BUTTON)/.test(x)),
  ),
];
for (const l of ['en', 'pt', 'fr', 'de']) {
  const f = new Function('document', 'localStorage', src('i18n.js') + '\nreturn tr')({ querySelector: () => null }, ls(l)),
    same = {
      pt: [
        'Viltrumitas',
        'alcance {0}',
        'Turno {0}',
        'Cancelar',
        'Planeta conquistado',
        'Blindados',
        'Cobertura',
        'Zona segura',
        'Terminar turno',
      ],
    };
  assert.deepEqual(
    txt.filter(
      x => f(x.replace(/\{(\d)\}/g, (_, i) => 7 + +i)) === x.replace(/\{(\d)\}/g, (_, i) => 7 + +i) && !(same[l] || []).includes(x),
    ),
    [],
    'sin traducir en ' + l,
  );
}
console.log(txt.length + ' textos traducidos.');

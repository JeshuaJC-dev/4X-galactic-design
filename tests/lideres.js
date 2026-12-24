// Líderes: ánimo, memoria que se borra con el tiempo, peso en la opinión, frases y traducciones.
const { src } = require('./comun');
const assert = require('node:assert/strict');
const load = lang =>
  new Function(
    'document',
    'localStorage',
    'LG',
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
      'lideres.js',
    ]
      .map(src)
      .join('\n') +
      `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}save=()=>{};showEnd=()=>{};
return function(assert){const near=(a,b,m)=>assert(Math.abs(a-b)<.02,m+': '+a+' ≠ '+b),RND=Math.random;
 const start=()=>{newGame(0,{seed:'LIDER',rivals:3,size:'m',crisis:'off'});G.events=[];G.turn=30;for(const i of [1,2,3]){delete G.dip[i].ct;Object.assign(G.dip[i],{met:true,state:'paz',op:0,trust:0,mem:[],since:0})}return G.dip[1]};
 // cada acto que importa cae en su recuerdo; lo demás no deja marca
 const M={guerra:['Les declaraste la guerra','Entraste en guerra por Vey'],traicion:['Traicionaste tu pacto con Vey','Rompiste la tregua con Vey','Rompiste el pacto defensivo','Abandonaste la federación','Nos abandonaste ante una invasión'],sabotaje:['Saboteasteis su gran obra','Pillaron a tus espías'],
  deuda:['No pagaste tu deuda'],presion:['Tributo exigido','Intento de extorsión','Exigiste su vasallaje','Impuesto embargo comercial','Le cortaste los suministros'],ayuda:['Cumpliste el pacto defensivo','Acogiste a sus refugiados','Les ayudaste sin pedir nada','Les perdonaste una deuda'],trato:['Devolviste tu préstamo','Regalo diplomático','Alianza militar firmada']};
 for(const k in M)for(const m of M[k]){const d=start();addMem(1,m,0);assert.deepEqual(Object.keys(d.rem||{}),[k],m)}
 for(const m of ['Cerraste tus fronteras','Tratado de paz firmado','Reclama tu sistema X']){const d=start();addMem(1,m,0);assert(!d.rem,m)}
 // pesa, se repite, no lo borran otros apuntes y se va con el tiempo
 let d=start();addMem(1,'No pagaste tu deuda',0);near(grudge(1),-10,'recién hecho');for(let i=0;i<8;i++)addMem(1,'Cerraste tus fronteras',0);assert.equal(d.mem.length,6);near(grudge(1),-10,'sigue ahí');
 G.turn+=30;near(grudge(1),-5,'a la mitad');addMem(1,'No pagaste tu deuda',0);near(grudge(1),-12.5,'repetido');G.turn+=60;assert.equal(grudge(1),0);assert.deepEqual(remList(1),[]);addMem(1,'No pagaste tu deuda',0);assert.equal(d.rem.deuda.n,1,'olvidado, empieza de cero');
 for(const m of ['Les declaraste la guerra','Saboteasteis su gran obra','Traicionaste tu pacto'])addMem(1,m,0);assert.equal(grudge(1),GRUDGE_MAX[0]);
 // la opinión tiende a lo que recuerda
 const drift=f=>{start();for(const i of [1,2,3])G.dip[i].truce=999;f();Math.random=()=>.99;for(let i=0;i<20;i++){G.turn++;diplo()}Math.random=RND;return G.dip[1].op};
 const n0=drift(()=>{}),bad=drift(()=>addMem(1,'Saboteasteis su gran obra',0)),good=drift(()=>addMem(1,'Cumpliste el pacto defensivo',0));assert(bad<n0-3&&good>n0+3,[bad,n0,good].join(' '));
 // conquistarle un mundo se recuerda con su nombre, y devolverlo lo borra
 d=start();G.dip[1].state='war';const p=G.planets.find(q=>q.owner===1);conquerPlanet(p,0,true);assert.equal(d.rem.mundo.p,p.name);p.occ={f:1,t:G.turn};settleOcc(0,1,true);assert(p.owner===1&&!d.rem.mundo);
 // que se lo quite otro no es cosa tuya
 d=start();conquerPlanet(G.planets.find(q=>q.owner===1),2,true);assert(!d.rem);
 // ánimo
 d=start();const f=G.f[1],mood=(o,m)=>{Object.assign(d,{vas:false,state:'paz',op:0},o);assert.equal(leadMood(1),m,JSON.stringify(o)+' '+leadMood(1))};
 const fl=(o,n)=>{for(let k=0;k<n;k++){const s=addShip(o,'cru',capitalOf(o));s.hp=s.mhp}};fl(0,4);fl(1,4);mood({},'sereno');mood({op:45},'feliz');mood({op:-30},'frio');mood({op:-60},'furia');mood({state:'war'},'furia');
 fl(1,20);mood({state:'war'},'altivo');mood({op:-30},'altivo');mood({op:45},'feliz');mood({vas:true,op:-5},'hundido');f.pk=empVal(1)*3+400;mood({op:45},'hundido');
 // frases: todas las especies, sin huecos sueltos, y con el recuerdo que toca
 assert.equal(LVOZ.length,RACES.length);const K=[...Object.keys(MOODS),...Object.keys(DEED),'si','no'];
 for(const V of LVOZ){assert.deepEqual(Object.keys(V).sort(),[...K].sort());for(const k of K){assert(V[k].length>8&&V[k].length<125,V[k]);assert.equal(V[k].includes('{0}'),k==='mundo'&&V[k].includes('{0}'))}}
 d=start();fl(0,4);fl(1,4);G.turn=31;d.op=-30;addMem(1,'Saboteasteis su gran obra',0);const seen=new Set();for(let i=0;i<3;i++){seen.add(leadSay(1).k);G.turn++}assert.deepEqual([...seen].sort(),['frio','sabotaje']);
 d.op=45;for(let i=0;i<3;i++){assert.equal(leadSay(1).k,'feliz','no reprocha si está contento');G.turn++}
 if(LG!=='es'){const V=[...LVOZ.flatMap(v=>Object.values(v)),...Object.values(MOODS),...Object.values(DEED).map(x=>x.n)],miss=V.filter(t=>!TRD[LG].has(t)&&!TRP[LG].some(([rx])=>rx.test(t)));assert.deepEqual(miss,[],LG)}
 // guardados antiguos y una partida corta sin errores
 d=start();delete d.rem;initMeta();assert.equal(grudge(1),0);leadSay(1)}`,
  )(
    { documentElement: {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {}, removeItem() {} },
    lang,
  );
for (const l of ['es', 'en', 'pt', 'fr', 'de']) load(l)(assert);
console.log('OK líderes: ánimo, memoria, opinión, 192 frases y traducciones');

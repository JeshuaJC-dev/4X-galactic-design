// Ritmo de la conquista: un jugador mediocre (lo lleva la IA) declara guerras de una en una y somete a quien puede, con todas las reglas.
// Mide cuándo gana, cuántas veces cae y cuándo aparecen la liga y las rendiciones. No es una prueba de aprobado o suspenso.
// Uso: node tests/conquista.js [partidas] [opciones JSON] [conq|paz]   (HILOS=6 las reparte; VER=1 las detalla)
const { src, cambia } = require('./comun');
const code =
  cambia(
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
      .join('\n'),
    'const sitOn=()=>!!G&&!isTuto()&&!isBot(0);',
    'const sitOn=()=>!!G&&!isTuto();',
  ) +
  `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}save=()=>{};showEnd=()=>{};
return (race,opt,pol)=>{newGame(race,opt);G.f[0].bot=true;const X={wars:0,vas:[],elim:[],rend:[],liga:[]},VAS={base:'quo',ask:[],rep:'',vas:true},QUO={base:'quo',ask:[],rep:''};
 while(!G.over){ai(0);
  for(const e of G.events.splice(0)){const E=EV[e.k];if(!E)continue;const c={e,o:e.o,p:e.p!=null?P(e.p):null};let i=E.o.length-1;if(e.k==='liga')X.liga.push(G.turn);if(e.k==='rend')X.rend.push(G.turn);if(e.k==='rend'||e.k==='vasoffer')i=0;
   while(i>0&&E.o[i].ok&&!E.o[i].ok(c))i--;E.o[i].f(c)}
  if(pol==='conq'){const riv=rivals().filter(i=>G.f[i].alive&&G.dip[i].met&&!isVas(i)),en=riv.filter(i=>G.dip[i].state==='war');
   for(const i of en)if(!peaceWhy(i,VAS)&&!(G.dip[i].ask>G.turn)&&offerPeace(i,VAS))X.vas.push(G.turn);
   for(const i of riv)if(G.dip[i].state==='paz'&&vasDemandOk(i)&&vasAccept(i)&&!(G.dip[i].ask>G.turn)&&demandVassal(i))X.vas.push(G.turn);
   if(G.f[0].wx>=85){const i=en.find(i=>hostile(0,i)&&!peaceWhy(i,QUO));if(i!=null)makePeace(i,QUO)}
   if(G.turn>35&&!en.length&&(G.f[0].wx||0)<30){const t=riv.filter(i=>G.dip[i].state==='paz'&&!(G.dip[i].truce>G.turn)&&ratio(i)<.95&&!sameFed(0,i)).sort((a,b)=>ratio(a)-ratio(b))[0];
    if(t!=null){playerDeclareWar(t,Object.keys(CB).find(k=>k!=='def'&&k!=='sin'&&canCB(t,k))||'sin',true);X.wars++}}}
  const al=G.f.map(f=>f.alive);endTurn();G.f.forEach((f,i)=>{if(al[i]&&!f.alive)X.elim.push(G.turn+':'+i)})}
 X.k=G.over+' '+G.end.k;X.t=G.end.t;return X}`;
const run = new Function('document', 'localStorage', code)({ querySelector: () => null }, { getItem: () => null, setItem() {} });
const N = +(process.argv[2] || 24),
  opt = process.argv[3] || '{}',
  pol = process.argv[4] || 'conq',
  H = Math.min(+process.env.HILOS || 1, N),
  G0 = +process.env.PARTE || 0;
const juega = () =>
  Array.from({ length: N }, (_, k) => {
    const g = G0 + k;
    return {
      g,
      ...run(
        g % 12,
        Object.assign(
          { seed: 'JG' + g, rivals: [3, 5, 2, 3][g % 4], size: ['m', 'l', 's', 'm'][g % 4], crisis: 'on', limit: 200 },
          JSON.parse(opt),
        ),
        pol,
      ),
    };
  });
const hilo = (n, g0) =>
  new Promise((ok, ko) => {
    const p = require('child_process').spawn(process.execPath, [__filename, n, opt, pol], {
      env: { ...process.env, HILOS: '1', PARTE: String(g0) },
    });
    let o = '',
      e = '';
    p.stdout.on('data', d => (o += d));
    p.stderr.on('data', d => (e += d));
    p.on('close', c => (c ? ko(new Error(e)) : ok(JSON.parse(o))));
  });
(async () => {
  const k = i => Math.floor((i * N) / H),
    R = H > 1 ? (await Promise.all(Array.from({ length: H }, (_, i) => hilo(k(i + 1) - k(i), k(i))))).flat() : juega();
  if (process.env.PARTE != null) return console.log(JSON.stringify(R));
  if (process.env.VER)
    for (const x of R)
      console.log(
        x.g,
        x.k,
        x.t,
        'guerras',
        x.wars,
        'vasallos',
        x.vas.join(','),
        'caídos',
        x.elim.join(','),
        'rendiciones',
        x.rend.join(','),
        'liga',
        x.liga.join(','),
      );
  const F = {};
  for (const x of R) (F[x.k] = F[x.k] || []).push(x.t);
  console.log(`${N} partidas · jugador ${pol === 'conq' ? 'conquistador' : 'pacífico'}`);
  for (const f in F)
    console.log(` ${f}: ${F[f].length} (${((100 * F[f].length) / N).toFixed(0)} %) · turnos ${F[f].sort((a, b) => a - b).join(' ')}`);
  console.log(
    ` con liga ${R.filter(x => x.liga.length).length} · con algún imperio caído ${R.filter(x => x.elim.length).length} · con rendición ante el jugador ${R.filter(x => x.rend.length).length}`,
  );
})();

/* ---------- préstamos entre imperios ---------- el jugador presta y pide; la IA pide, paga o deja de pagar. Va tras companias.js.
 G.loans [{id, l:quien presta, b:quien debe, a:cantidad, n:cuota, left:cuotas que faltan, miss:cuotas seguidas sin pagar}]
 G.cons [{l, b, t}]: concesión minera, l se lleva la parte CON_P del mineral y el cristal de b hasta el turno t.
 f.credT: turno hasta el que nadie presta a quien dejó una deuda sin pagar · G.askT: turno de la siguiente petición u oferta de la IA al jugador. */
const DEB_T = 20,
  DEB_I = 1.3,
  DEB_MISS = 3,
  DEB_CAP = 0.32,
  DEB_BAN = 40,
  CON_P = 0.25,
  CON_T = 20,
  DEB_ASK = 25;
const debL = () => (corpOn() && G.loans) || [],
  conL = () => (corpOn() && G.cons) || [];
const debOf = (l, b) => debL().find(x => x.l === l && x.b === b) || null,
  debLeft = x => x.n * x.left;
const debQ = a => Math.ceil((a * DEB_I) / DEB_T);
const debInc = o => Math.max(20, corpBase(o, 'com'));
// dos tamaños (k 2 o 4): turnos de ingresos de quien lo recibe o, si te presta una IA, el 40 u 80 % de lo que tiene
const debSize = (b, k) => Math.max(50, Math.round((debInc(b) * k) / 25) * 25),
  debOffer = (l, k) => Math.max(50, Math.floor(Math.min(G.f[l].cr * k * 0.2, debInc(0) * k) / 25) * 25);
const debLoad = b => debL().reduce((a, x) => a + (x.b === b ? x.n : 0), 0) + (b === 0 && G.f[0].loan ? G.f[0].loan.n : 0);
// créditos por turno que entran y salen por préstamos
const debCr = o => debL().reduce((a, x) => a + (x.l === o ? x.n : 0) - (x.b === o ? x.n : 0), 0);
// por qué no se puede: l presta a b (uno de los dos es el jugador)
function debWhy(l, b, a) {
  const i = l || b,
    d = G.dip[i];
  if (!corpOn() || !d || !d.met || !G.f[i].alive) return 'No disponible';
  if (d.state !== 'paz') return 'Estáis en guerra';
  const w = debOf(l, b) || debOf(b, l);
  if (w) return w.l ? 'Ya le debes dinero' : 'Ya te debe dinero';
  if (debLoad(b) + debQ(a) > debInc(b) * DEB_CAP) return l ? 'Ya debes demasiado' : 'Ya debe demasiado';
  if (l === 0) {
    if (d.op < -20) return 'No quiere deberte nada';
    if (G.f[b].cr > debInc(b) * 3) return 'No lo necesita';
    if (G.f[0].cr < a) return 'Faltan créditos';
    return '';
  }
  if ((G.f[0].credT || 0) > G.turn) return `Nadie se fía de ti: ${G.f[0].credT - G.turn} t`;
  if (d.op < 10) return 'No se fía de ti';
  if (G.f[l].cr < a * 1.2) return 'No le sobra dinero';
  return '';
}
function debMake(l, b, a) {
  if (!G.loans) G.loans = [];
  G.f[l].cr -= a;
  G.f[b].cr += a;
  G.loans.push({ id: G.nid++, l, b, a, n: debQ(a), left: DEB_T, miss: 0 });
}
function debLend(i, a) {
  if (debWhy(0, i, a)) return false;
  debMake(0, i, a);
  addMem(i, 'Le prestaste dinero', 8, 4);
  log(`Prestas ${a} créditos a ${empA(i)}: te devolverá ${debQ(a)} por turno durante ${DEB_T} turnos.`, 'g');
  return true;
}
function debAsk(i, a) {
  if (debWhy(i, 0, a)) return false;
  debMake(i, 0, a);
  log(`${EmpA(i)} te ${vb(i, 'presta', 'prestan')} ${a} créditos: devolverás ${debQ(a)} por turno durante ${DEB_T} turnos.`, 'g');
  return true;
}
const debDrop = x => {
  G.loans = G.loans.filter(y => y !== x);
};
// saldarlo de golpe ahorra la mitad de los intereses que faltan
const debPayN = x => Math.ceil((debLeft(x) * (1 + 1 / DEB_I)) / 2);
function debPay(id) {
  const x = debL().find(y => y.id === +id);
  if (!x || x.b !== 0 || G.f[0].cr < debPayN(x)) return false;
  const n = debPayN(x);
  G.f[0].cr -= n;
  G.f[x.l].cr += n;
  debDrop(x);
  addMem(x.l, 'Saldaste tu deuda', 6, 4);
  log(`Saldas tu deuda con ${empA(x.l)}.`, 'g');
  return true;
}
/* ---------- impago ---------- */
// valor de las acciones de un imperio y traspaso de las que hagan falta para cubrir una deuda (sin saltarse el máximo de compañías controladas)
const debSh = o => corpAll().reduce((a, c) => a + c.px * corpHas(c, o), 0);
function debSeize(from, to, v) {
  let left = v * 1.2,
    n = 0;
  for (const c of corpAll()
    .filter(c => corpHas(c, from))
    .sort((a, b) => b.px - a.px)) {
    if (left <= 0) break;
    const k = corpCtl(c),
      q = Math.min(corpHas(c, from), corpCapN(c, to), Math.ceil(left / c.px));
    if (q < 1) continue;
    c.sh[from] -= q;
    if (!c.sh[from]) delete c.sh[from];
    c.sh[to] = corpHas(c, to) + q;
    left -= q * c.px;
    n += q;
    corpTurned(c, k);
  }
  return { n, left: Math.max(0, left / 1.2) };
}
const debCon = (l, b) => {
  G.cons = conL()
    .filter(x => !(x.l === l && x.b === b))
    .concat({ l, b, t: G.turn + CON_T });
};
const debVasOk = (i, v) => {
  const d = G.dip[i];
  return !!(
    d &&
    G.f[i].alive &&
    d.state === 'paz' &&
    !d.vas &&
    !sameFed(0, i) &&
    v >= debInc(i) * 2 &&
    ratio(i) * vasHard() <= 0.5 &&
    (G.f[0].coh || 0) >= vasCoh()
  );
};
function debFail(x, why) {
  debDrop(x);
  const v = debLeft(x);
  if (x.l === 0) {
    log(`${EmpA(x.b)} ${vb(x.b, 'deja', 'dejan')} de pagarte: te ${vb(x.b, 'debe', 'deben')} ${v} créditos.`, 'r');
    G.events.push({ k: 'impago', o: x.b, v, w: why === 'war' });
    return;
  }
  // si es el acreedor quien te ataca, pierde el dinero y tú no quedas mal
  if (why === 'war' && G.dip[x.l].war?.by !== 0) {
    log(`La guerra anula tu deuda con ${empA(x.l)}.`, 'g');
    return;
  }
  G.f[0].credT = G.turn + DEB_BAN;
  addMem(x.l, 'No pagaste tu deuda', -30, -12);
  for (const i of rivals()) if (i !== x.l && G.f[i].alive && G.dip[i].met) addMem(i, 'Dejaste una deuda sin pagar', -5, -4);
  const q = debSeize(0, x.l, v);
  if (q.n) log(`${EmpA(x.l)} se ${vb(x.l, 'queda', 'quedan')} ${q.n} acciones tuyas por la deuda.`, 'r');
  if (q.left > v * 0.1 && why !== 'war') {
    debCon(x.l, 0);
    log(
      `${EmpA(x.l)} se ${vb(x.l, 'lleva', 'llevan')} el ${Math.round(CON_P * 100)} % de tu mineral y tu cristal durante ${CON_T} turnos por la deuda.`,
      'r',
    );
  }
}
function debStop(id) {
  const x = debL().find(y => y.id === +id);
  if (!x || x.b !== 0) return false;
  debFail(x);
  return true;
}
/* ---------- turno ---------- */
function debStep() {
  if (!corpOn()) return 0;
  let inc = 0;
  for (const x of [...debL()]) {
    const L = G.f[x.l],
      Bo = G.f[x.b];
    if (!L.alive || !Bo.alive) {
      debDrop(x);
      if (x.l === 0) log(`Pierdes los ${debLeft(x)} créditos que te debía un imperio que ya no existe.`, 'r');
      continue;
    }
    if (hostile(x.l, x.b)) {
      debFail(x, 'war');
      continue;
    }
    // una IA que te guarda rencor, o que ya te supera, puede decidir no pagar
    if (x.b && x.l === 0) {
      const op = G.dip[x.b].op;
      if ((op < -30 || (op < 10 && ratio(x.b) > 1.3)) && Math.random() < 0.03) {
        debFail(x);
        continue;
      }
    }
    if (Bo.cr >= x.n) {
      Bo.cr -= x.n;
      L.cr += x.n;
      x.miss = 0;
      if (x.l === 0) inc += x.n;
      if (x.b === 0) inc -= x.n;
      if (--x.left <= 0) {
        debDrop(x);
        if (x.l === 0) {
          addMem(x.b, 'Negocios que salieron bien', 6, 5);
          log(`${EmpA(x.b)} ${vb(x.b, 'termina', 'terminan')} de devolverte el préstamo.`, 'g');
        } else {
          addMem(x.l, 'Devolviste tu préstamo', 8, 6);
          log(`Terminas de devolver el préstamo de ${empA(x.l)}.`, 'g');
        }
      }
    } else if (++x.miss >= DEB_MISS) debFail(x);
    else if (x.b === 0) log(`No puedes pagar la cuota de ${empA(x.l)}. Si fallas ${DEB_MISS} seguidas, irá a por tus acciones.`, 'r');
  }
  // concesiones mineras
  for (const x of conL()) {
    if (!G.f[x.l].alive || !G.f[x.b].alive || hostile(x.l, x.b) || G.turn >= x.t) {
      x.t = 0;
      continue;
    }
    const a = capitalOf(x.b),
      b = capitalOf(x.l);
    if (a && b) {
      const q = Math.min(a.ore, corpBase(x.b, 'min') * CON_P);
      a.ore -= q;
      b.ore += q;
    }
    const y = Math.min(G.f[x.b].cry || 0, corpBase(x.b, 'cri') * CON_P);
    G.f[x.b].cry -= y;
    G.f[x.l].cry = (G.f[x.l].cry || 0) + y;
  }
  if (G.cons) G.cons = G.cons.filter(x => x.t);
  if (!isBot(0)) debIA();
  return inc;
}
// de vez en cuando, un imperio necesita dinero o quiere tus acciones
function debIA() {
  if (G.askT == null) G.askT = G.turn + 10;
  if (G.turn < G.askT) return;
  const go = e => {
    G.askT = G.turn + DEB_ASK;
    G.events.push(e);
  };
  for (const i of rivals()) {
    if (!G.f[i].alive || Math.random() > 0.2) continue;
    const a = debSize(i, 2);
    if (G.dip[i].op >= -10 && G.f[i].cr < debInc(i) * 1.5 && G.f[0].cr >= a * 2 && !debWhy(0, i, a)) return go({ k: 'pide', o: i, v: a });
    const q = corpOffer(i);
    if (q) return go({ k: 'opa', o: i, c: q.c, n: q.n, v: q.v });
  }
}
Object.assign(EV, {
  pide: {
    art: 'dip',
    t: 'Un vecino en apuros',
    d: c =>
      `${RC(c.o).lead}: «Nuestras arcas están vacías. Prestadnos ${c.e.v} créditos y os devolveremos ${debQ(c.e.v)} por turno durante ${DEB_T} turnos.»`,
    o: [
      {
        l: 'Prestarles el dinero',
        h: c => `Ganas ${debQ(c.e.v) * DEB_T - c.e.v} si paga · si no, podrás cobrarte la deuda de otra forma`,
        ok: c => !debWhy(0, c.o, c.e.v),
        f: c => {
          debLend(c.o, c.e.v);
          return 'El dinero sale esa misma noche.';
        },
      },
      {
        l: 'Regalarles la mitad',
        h: c => `Cuesta ${Math.round(c.e.v / 2)} créditos · +15 de opinión`,
        ok: c => G.f[0].cr >= c.e.v / 2,
        f: c => {
          const n = Math.round(c.e.v / 2);
          G.f[0].cr -= n;
          G.f[c.o].cr += n;
          addMem(c.o, 'Les ayudaste sin pedir nada', 15, 6);
          return 'No lo olvidarán.';
        },
      },
      {
        l: 'Negarse',
        h: '−3 de opinión',
        f: c => {
          addMem(c.o, 'Les negaste un préstamo', -3, 0);
          return 'Buscarán el dinero en otra parte.';
        },
      },
    ],
  },
  opa: {
    art: 'dip',
    t: 'Una oferta por tus acciones',
    d: c =>
      `${RC(c.o).lead}: «Queremos ${c.e.n} de tus acciones de ${corpId(c.e.c)?.n || '—'} y pagamos ${c.e.v} créditos, bastante más de lo que valen.»`,
    o: [
      {
        l: 'Vender',
        h: c => `+${c.e.v} créditos${corpId(c.e.c) && corpHas(corpId(c.e.c), c.o) + c.e.n >= CORP_CTL ? ' · pasarán a controlarla' : ''}`,
        ok: c => {
          const q = corpId(c.e.c);
          return !!q && corpHas(q, 0) >= c.e.n && G.f[c.o].cr >= c.e.v;
        },
        f: c => {
          corpMove(corpId(c.e.c), 0, c.o, c.e.n, c.e.v);
          addMem(c.o, 'Les vendiste acciones', 5, 2);
          return 'Trato cerrado.';
        },
      },
      { l: 'Rechazar la oferta', h: 'Conservas tus acciones', f: () => 'Se van sin decir nada más.' },
    ],
  },
  impago: {
    art: 'dip',
    t: 'No van a pagarte',
    d: c =>
      c.e.w
        ? `La guerra ha roto el trato: ${empA(c.o)} ${vb(c.o, 'da', 'dan')} por perdidos los ${c.e.v} créditos que te ${vb(c.o, 'debía', 'debían')}.`
        : `${RC(c.o).lead}: «No tenemos con qué pagaros.» Te ${vb(c.o, 'debe', 'deben')} ${c.e.v} créditos. Decide cómo te los cobras.`,
    o: [
      {
        l: 'Quedarte con sus acciones',
        h: c => (debSh(c.o) >= 1 ? `Valen ${Math.round(debSh(c.o))} créditos en total` : 'No tiene acciones'),
        ok: c => debSh(c.o) >= 1,
        f: c => {
          const q = debSeize(c.o, 0, c.e.v);
          addMem(c.o, 'Te quedaste con sus acciones', -8, -2);
          return `Recibes ${q.n} acciones.`;
        },
      },
      {
        l: 'Exigir una concesión minera',
        h: () => `Te llevas el ${Math.round(CON_P * 100)} % de su mineral y su cristal durante ${CON_T} turnos`,
        ok: c => !c.e.w && G.dip[c.o].state === 'paz',
        f: c => {
          debCon(0, c.o);
          addMem(c.o, 'Explotas sus minas por una deuda', -10, -3);
          return 'Tus ingenieros llegan a sus minas.';
        },
      },
      {
        l: 'Exigir vasallaje',
        h: c => `Cuesta ${vasCoh()} de cohesión · solo si deben mucho y son mucho más débiles que tú`,
        ok: c => !c.e.w && debVasOk(c.o, c.e.v),
        f: c => {
          G.f[0].coh -= vasCoh();
          makeVassal(c.o, 'peace');
          moment(`${EmpA(c.o)} se ${vb(c.o, 'convierte', 'convierten')} en tu vasallo por sus deudas.`, 'g');
          return 'Firman. No les queda otra salida.';
        },
      },
      {
        l: 'Olvidar la deuda',
        h: c => (c.e.w ? '+15 de cohesión' : '+20 de opinión'),
        f: c => {
          if (c.e.w) G.f[0].coh = (G.f[0].coh || 0) + 15;
          else addMem(c.o, 'Les perdonaste una deuda', 20, 10);
          return c.e.w ? 'Tu pueblo tiene un motivo más para luchar.' : 'Respiran aliviados.';
        },
      },
    ],
  },
});

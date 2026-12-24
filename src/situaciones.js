/* ---------- situaciones: problemas que avanzan con una barra, y la crisis de media partida ----------
 Solo para el jugador. logic/ y meta/ la llaman si existe: las pruebas que solo cargan esos dos archivos funcionan sin ella.
 G.mid {k:'cau'|'maq', at:turno en que empieza, on:en marcha, t0, n:nombre del caudillo, p:planeta de su nave principal, v:barra 0–100, u:trabajo en la sombra 0–100, uT:turno en que se puede repetir,
  truce:tregua de las máquinas, pay:cuota siguiente, aim:{o,t}, coal:{m:[],t}, cT:turno en que se puede volver a llamar, next:turno de la siguiente nave, pul:turno del siguiente pulso, out:'win'|'sub'|'ia'|'fin'}
 Rebelión: p.rb (0–100) y p.rbT. Impago: f.dbt (0–100) y f.loan {t:turnos,n:cuota}. Primer contacto: d.ct (0–100) y d.cm ('obs' si se observa en silencio). */
const MID_T = 30,
  MID_PAY = 12,
  MID_AIM = 15,
  MID_LEN = 60,
  REB_CR = 60,
  LOAN = { cr: 400, n: 35, t: 14 };
const CAUN = ['Vorga Sin Puerto', 'Dax Rompelunas', 'Ishe la Paciente', 'Korvan Tres Soles', 'La Viuda Orr', 'Maese Tizón'];
const MIDC = {
  cau: {
    n: 'El caudillo pirata',
    col: '#ff9340',
    o: PIR,
    ship: 'cau',
    img: 'crisis-caudillo',
    bar: 'Poder del caudillo',
    d: 'Los piratas ya no pelean entre ellos. Cuanto más roban, más capitanes se unen.',
    end: 'Al llegar a 100 lanza el gran saqueo contra el imperio más rico que no le paga.',
    pay: { l: 'Pagar su cuota', r: 'cr', n: 120 },
    under: { l: 'Sobornar a sus capitanes', cr: 130, v: 12 },
    aim: { l: 'Señalarle un rival', cr: 200 },
  },
  maq: {
    n: 'Los Relojeros',
    col: '#e9edf5',
    o: MAQ,
    ship: 'rel_n',
    img: 'crisis-reloj',
    bar: 'El mecanismo',
    d: 'Unas máquinas antiguas han despertado. Toman un sistema tras otro para completar algo que nadie entiende.',
    end: 'Al llegar a 100 el mecanismo da la hora: cada pocos turnos, un pulso daña las naves y retrasa la ciencia de todos.',
    pay: { l: 'Llevarles mineral', r: 'ore', n: 200 },
    under: { l: 'Descifrar el mecanismo', cr: 140, v: 0 },
    aim: { l: 'Emitir una señal falsa', cr: 200 },
  },
};
Object.assign(RELICS, {
  hora: {
    n: 'Hora Detenida',
    col: '#e9edf5',
    d: '+12 % fábricas, +8 % investigación y +5 % velocidad de naves.',
    b: { fac: 0.12, sci: 0.08, spd: 0.05 },
  },
});
const sitOn = () => !!G && !isTuto() && !isBot(0);
const rbNear = v => Math.round(v * 10) / 10;
/* ---------- crisis de media partida ---------- */
function midOf() {
  if (!sitOn()) return null;
  if (!G.mid) {
    const s = G.opt.seed || 'x',
      L = G.opt.limit || 200;
    G.mid = {
      k: preH(s + '|media') < 0.5 ? 'cau' : 'maq',
      at: Math.max(G.turn + 6, Math.max(42, Math.min(66, Math.round(L * 0.25))) + Math.floor(preH(s + '|cuando') * 8)),
      on: false,
      n: CAUN[(preH(s + '|nombre') * CAUN.length) | 0],
      v: 0,
      u: 0,
      out: null,
    };
  }
  return G.mid;
}
const midOn = () => !!(G && G.mid && G.mid.on),
  midIs = k => midOn() && G.mid.k === k,
  midC = () => MIDC[G.mid.k];
const midShip = () => (midOn() ? G.ships.find(s => s.type === midC().ship) || null : null);
const midTruce = () => (!midOn() ? 0 : Math.max(0, ((G.mid.k === 'cau' ? G.pirates.truce : G.mid.truce) || 0) - G.turn));
const midPayN = () => G.mid.pay || midC().pay.n;
// sistemas que ocupan las máquinas (hay al menos una en órbita) y cuántos necesitan
const maqSys = () => new Set(G.ships.filter(s => s.owner === MAQ && s.at != null).map(s => P(s.at).sys));
const maqNeed = () => Math.max(4, Math.min(8, Math.round(G.sys.length * 0.16)));
const pirMax = () => (midIs('cau') ? 4 + Math.floor(G.mid.v / 20) : 4),
  pirLoot = () => (midIs('cau') ? 25 + Math.round(G.mid.v * 0.45) : 25);
// a quién apunta la amenaza: el rival señalado por el jugador, si sigue en pie
const midAim = () => (midOn() && G.mid.aim && G.mid.aim.t > G.turn && G.f[G.mid.aim.o].alive ? G.mid.aim.o : null);
function midStart() {
  const m = midOf(),
    C = MIDC[m.k],
    h = capitalOf(0);
  if (!h) return false;
  let bp = null;
  const old = G.ships.find(s => s.type === 'pbase' && s.at != null);
  if (m.k === 'cau' && old) bp = P(old.at);
  else {
    const f0 = p => p.owner < 0 && p.sys !== h.sys && sysOwner(p) !== 0 && !G.ships.some(s => s.at === p.id && s.owner !== PIR),
      L = [p => f0(p) && !isGas(p) && sysOwner(p) < 0 && preGo(p), p => f0(p) && sysOwner(p) < 0, p => f0(p)]
        .map(f => G.planets.filter(f))
        .find(l => l.length);
    if (L) {
      L.sort((a, b) => dst(a, h) - dst(b, h) || a.id - b.id);
      bp = L[Math.min(L.length - 1, (L.length * (m.k === 'cau' ? 0.35 : 0.5)) | 0)];
    }
  }
  if (!bp) return false;
  // la nave principal aguanta más cuanto más fuertes son ya las flotas de la galaxia
  const al = G.f.filter(f => f.alive),
    pw = al.reduce((a, f) => a + G.ships.reduce((b, s) => b + (s.owner === f.id && T[s.type].atk > 0 ? shSt(s).atk : 0), 0), 0) / al.length;
  m.pw = Math.max(0.8, Math.min(3.5, pw / 160));
  const lv = { fis: 2, ing: 2 };
  Object.assign(m, {
    on: true,
    t0: G.turn,
    p: bp.id,
    v: m.k === 'cau' ? 20 : 0,
    u: 0,
    uT: 0,
    cT: 0,
    pay: C.pay.n,
    next: G.turn + 4,
    aim: null,
    coal: null,
  });
  {
    const s = addNeut(C.o, C.ship, bp, lv);
    s.mhp = s.hp = Math.round(s.mhp * m.pw);
  }
  if (m.k === 'cau') {
    if (!old) addNeut(PIR, 'pbase', bp, lv);
    G.pirates.spawned = true;
    G.pirates.base = bp.id;
    G.pirates.nextRaid = G.turn + 4;
    G.pirates.truce = G.turn + 2;
    const n = G.ships.filter(s => s.type === 'pir').length;
    for (let i = n; i < 4; i++) addNeut(PIR, 'pir', bp, lv);
  } else {
    for (let i = 0; i < 3; i++) midRel(bp);
  }
  seen(bp);
  G.events.push({ k: 'mid_' + m.k + '_1', p: bp.id });
  if (m.k === 'cau') {
    log(`${tr(m.n)} une a todos los piratas en ${bp.name}.`, 'r', bp.id);
    moment(`${tr(m.n)} une a los piratas de la galaxia.`, 'r');
  } else {
    log(`Las máquinas antiguas de ${bp.name} se ponen en marcha.`, 'r', bp.id);
    moment(`Los Relojeros despiertan en ${bp.name}.`, 'r');
  }
  return true;
}
function midRel(p, l = 2) {
  const s = addNeut(MAQ, 'rel', p, { fis: l, ing: l });
  s.mhp = s.hp = Math.round(s.mhp * Math.max(1, G.mid.pw * 0.75));
  return s;
}
// fin de la crisis: ganarla, desmontarla desde dentro, que la resuelva otro o que se apague sola
function midEnd(out, o) {
  const m = G.mid;
  if (!m || !m.on) return;
  const C = MIDC[m.k],
    p = P(m.p);
  m.on = false;
  m.out = out;
  m.tE = G.turn;
  if (m.k === 'maq') {
    G.ships = G.ships.filter(s => s.owner !== MAQ);
    for (const q of G.planets) q.clk = 0;
  } else {
    G.pirates.base = null;
    let k = 0;
    G.ships = G.ships.filter(s => s.owner !== PIR || (s.type === 'pir' && k++ < 2 && out !== 'sub'));
    G.pirates.spawned = true;
  }
  const who = m.coal ? m.coal.m.filter(i => G.f[i].alive) : [];
  if (out === 'win' || out === 'sub') {
    for (const i of who) addMem(i, 'Vencisteis juntos a un enemigo común', 12, 10);
    G.events.push({ k: 'mid_' + m.k + '_fin', p: m.p });
  }
  G.events = G.events.filter(e => !(e.k === 'mid_cau_t' || e.k === 'mid_maq_t' || e.k === 'mid_cau_1' || e.k === 'mid_maq_1'));
  const nm = m.k === 'cau' ? tr(m.n) : tr(C.n);
  if (out === 'win') {
    log(`¡Victoria! ${nm} cae en ${p.name}.`, 'g', p.id);
    moment(`${nm} cae en ${p.name}.`, 'g');
  } else if (out === 'sub') {
    log(`${nm}: tu trabajo en la sombra acaba con la amenaza sin una batalla.`, 'g', p.id);
    moment(`${nm} cae sin una sola batalla.`, 'g');
  } else if (out === 'ia') {
    log(
      o != null && o > 0 && G.dip[o].met
        ? `${EmpA(o)} ${vb(o, 'acaba', 'acaban')} con ${nm} en ${p.name}.`
        : `${nm} cae en ${p.name}, y no has sido tú.`,
      '',
      p.id,
    );
    moment(`${nm} cae a manos de otro imperio.`);
  } else
    log(
      m.k === 'cau'
        ? `${nm} pierde el control de sus capitanes. Los piratas vuelven a pelear entre ellos.`
        : 'Los Relojeros se detienen todos a la vez. Nadie sabe por qué.',
      'g',
      p.id,
    );
}
// logic/ avisa de las naves destruidas en una batalla: dead (naves), w (quien queda en pie) y os (quienes estaban)
function midKill(dead, p, w, os) {
  if (!midOn()) return;
  const m = G.mid,
    mine = os.includes(0);
  if (m.k === 'cau') m.v = Math.max(0, m.v - 2 * dead.filter(s => s.type === 'pir').length);
  if (dead.some(s => s.type === midC().ship))
    midEnd(mine || (m.coal && !m.coal.ia && m.coal.m.some(i => os.includes(i))) ? 'win' : 'ia', w);
}
// un saqueo con éxito da fama al caudillo
const midRob = () => {
  if (midIs('cau')) G.mid.v = Math.min(100, G.mid.v + 2);
};
const midRate = () => {
  const m = G.mid;
  if (!midOn()) return 0;
  return m.k === 'cau' ? 1.5 + (G.pirates.truce > G.turn ? 0.5 : 0) - (m.coal && m.coal.t > G.turn ? 1 : 0) : 0;
};
// objetivo de las flotas de la IA: solo quien está en el frente común
function midFoe(o) {
  const m = G && G.mid;
  if (!m || !m.on || !m.coal || m.coal.t <= G.turn || !m.coal.m.includes(o)) return null;
  const s = midShip();
  return s && s.at != null ? s : null;
}
function midStep() {
  const m = midOf();
  if (!m || m.out) return;
  if (!m.on) {
    if (G.opt.crisis === 'off' || G.opt.scen === 'bastion' || G.turn < m.at) return;
    if (G.crisis && (G.crisis.active || G.crisis.defeated)) {
      m.out = 'fin';
      return;
    }
    if (!midStart()) m.at = G.turn + 3;
    return;
  }
  const s0 = midShip();
  if (!s0) return midEnd('ia');
  if ((G.crisis && G.crisis.active) || G.turn - m.t0 >= MID_LEN) return midEnd('fin');
  const bp = P(m.p);
  // si nadie hace nada, los imperios acaban uniéndose sin el jugador
  if (!m.coal && G.turn - m.t0 >= MID_T + 8) {
    const l = G.f.filter(f => f.id && f.alive && !isVas(f.id)).map(f => f.id);
    if (l.length) {
      m.coal = { m: l, t: G.turn + MID_T, ia: true };
      log('Los demás imperios se unen contra la amenaza sin esperarte.', '', m.p);
    }
  }
  // la tregua se acaba: piden otra vez
  if (m.paid && midTruce() === 1 && !G.events.some(e => e.k === 'mid_' + m.k + '_t')) G.events.push({ k: 'mid_' + m.k + '_t', p: m.p });
  if (m.k === 'cau') {
    m.v = Math.max(0, Math.min(100, m.v + midRate()));
    const n = G.ships.filter(s => s.type === 'pir').length;
    if (G.turn >= m.next) {
      m.next = G.turn + 4;
      if (n < pirMax()) addNeut(PIR, 'pir', bp, { fis: Math.min(5, 1 + ((m.v / 25) | 0)), ing: Math.min(5, 1 + ((m.v / 25) | 0)) });
    }
    if (m.v >= 100) {
      const l = G.f.filter(f => f.alive && hostile(PIR, f.id)).sort((a, b) => b.cr - a.cr),
        aim = midAim(),
        t = aim != null ? G.f[aim] : l[0];
      m.v = 55;
      if (!t) return;
      const c = capitalOf(t.id),
        pirs = G.ships.filter(s => s.type === 'pir' && s.at != null);
      for (let i = pirs.length; i < 9; i++) pirs.push(addNeut(PIR, 'pir', bp, { fis: 4, ing: 4 }));
      for (const s of pirs) if (c) sendShipPath(s, c.id);
      log(
        t.id === 0 ? `¡El gran saqueo! Toda la flota pirata vuela hacia ${c.name}.` : `El gran saqueo pirata cae sobre ${nameOf(t.id)}.`,
        t.id ? '' : 'r',
        c && !t.id ? c.id : null,
      );
      if (!t.id) pushNotif('mil', 'warn', 'El gran saqueo', c.name, { p: c.id });
    }
    return;
  }
  // máquinas: una nave nueva cada pocos turnos, que va al sistema libre más cercano
  const held = maqSys(),
    need = maqNeed();
  m.v = Math.min(100, Math.round((held.size / need) * 100));
  const tru = m.truce > G.turn,
    aim = midAim();
  const free = G.ships.filter(s => s.type === 'rel' && s.dest == null && s.at != null),
    goingS = new Set(G.ships.filter(s => s.type === 'rel' && s.dest != null).map(s => P(s.dest).sys));
  if (G.turn >= m.next && G.ships.filter(s => s.type === 'rel').length < need * 2 + 4) {
    m.next = G.turn + (m.v >= 100 ? 6 : 4);
    const l = Math.min(6, 2 + (((G.turn - m.t0) / 10) | 0));
    for (let i = 0; i < (m.v >= 100 || m.pw < 1.2 ? 1 : 2); i++) free.push(midRel(bp, l));
  }
  // van en grupo: una se queda de guardia en cada sistema tomado y el resto sigue; contra un mundo habitado hacen falta al menos tres
  const by = new Map();
  for (const s of free) {
    if (!by.has(s.at)) by.set(s.at, []);
    by.get(s.at).push(s);
  }
  for (const [at, g] of by) {
    const q = P(at);
    if (q.owner === 0 && tru) {
      for (const s of g) sendShipPath(s, m.p);
      continue;
    }
    if (at !== m.p && q.owner >= 0 && !(q === capitalOf(q.owner) && q.clk >= 90)) continue;
    const go = g.slice(1);
    if (!go.length) continue;
    const c = G.planets.filter(
      t =>
        !held.has(t.sys) &&
        !goingS.has(t.sys) &&
        (t.owner !== 0 || !tru) &&
        !(tru && sysOwner(t) === 0) &&
        (t.owner < 0 || go.length > 2) &&
        (!isLanes() || findPath(at, t.id, MAQ)),
    );
    if (!c.length) continue;
    const w = t =>
      dst(t, bp) +
      (t.owner >= 0 ? (t === capitalOf(t.owner) ? 500 : 60) : sysOwner(t) >= 0 ? 90 : 0) -
      (aim != null && (t.owner === aim || sysOwner(t) === aim) ? 900 : 0);
    c.sort((a, b) => w(a) - w(b) || a.id - b.id);
    goingS.add(c[0].sys);
    for (const s of go) sendShipPath(s, c[0].id);
    if (c[0].owner === 0) log(`Los Relojeros se dirigen a ${c[0].name}.`, 'r', c[0].id);
  }
  // un planeta sin defensas con máquinas en órbita se va parando
  for (const p of G.planets) {
    if (p.owner < 0) {
      p.clk = 0;
      continue;
    }
    const on =
      G.ships.some(s => s.owner === MAQ && s.at === p.id && hostile(MAQ, p.owner)) &&
      p.def <= 0 &&
      !G.ships.some(s => s.owner === p.owner && s.at === p.id && T[s.type].atk > 0);
    if (!on) {
      if (p.clk) p.clk = Math.max(0, p.clk - 20);
      continue;
    }
    p.clk = Math.min(100, (p.clk || 0) + 16);
    if (p.clk >= 100) {
      if (p === capitalOf(p.owner)) {
        p.clk = 90;
        continue;
      }
      const o = p.owner;
      OWNV++;
      Object.assign(p, {
        owner: -1,
        pop: 0,
        mines: Math.floor(p.mines * 0.6),
        fac: Math.floor(p.fac * 0.6),
        labs: Math.floor(p.labs * 0.6),
        def: 0,
        tax: 10,
        spec: null,
        terra: false,
        exc: null,
        mega: null,
        queue: [],
        lastShip: null,
        gb: null,
        subj: null,
        riot: 0,
        mix: null,
        emb: null,
        clk: 0,
        rb: 0,
      });
      if (o === 0) {
        log(`${p.name} se detiene: los Relojeros lo han convertido en una pieza de su mecanismo.`, 'r', p.id);
        moment(`Los Relojeros paran ${p.name}.`, 'r');
      } else if (inR.has(p.id)) log(`Los Relojeros paran ${p.name}, que era de ${emp(o)}.`, '', p.id);
    }
  }
  if (m.v >= 100) {
    if (!m.pul) {
      m.pul = G.turn + 1;
      pushNotif('mil', 'warn', 'El mecanismo está completo', bp.name, { p: m.p });
    }
    if (G.turn >= m.pul) {
      m.pul = G.turn + 6;
      for (const s of G.ships) if (s.owner >= 0 && !isSta(s)) s.hp = Math.max(s.mhp * 0.3, s.hp - s.mhp * 0.12);
      for (const f of G.f) if (f.alive && f.science) for (const b in f.science.bank) f.science.bank[b] *= 0.8;
      log('El mecanismo da la hora: el pulso daña todas las naves y retrasa la ciencia de todos.', 'r', m.p);
    }
  } else m.pul = 0;
}
/* acciones del jugador; midWhy da el motivo por el que no se puede ('' si se puede) */
const midAllies = () => metAI().filter(i => G.dip[i].state === 'paz' && !(G.mid.aim && G.mid.aim.o === i));
const midJoin = i =>
  sameFed(0, i) || isVas(i) || G.dip[i].op + (G.dip[i].trust || 0) * 0.4 + G.mid.v * 0.3 + (G.mid.k === 'maq' ? 12 : 0) >= 8;
const midAimL = () => metAI().filter(i => !isVas(i) && !sameFed(0, i));
function midWhy(a) {
  const m = G.mid;
  if (!midOn()) return 'La amenaza ya ha pasado';
  const C = midC(),
    f = G.f[0];
  if (a === 'pay') {
    if (midTruce() > 2) return `Hay tregua: ${midTruce()} t`;
    const n = midPayN();
    if (C.pay.r === 'cr') return f.cr < n ? 'Créditos insuficientes' : '';
    return (capitalOf(0)?.ore || 0) < n ? 'Falta mineral en la capital' : '';
  }
  if (a === 'under') return m.uT > G.turn ? `Espera ${m.uT - G.turn} t` : f.cr < C.under.cr ? 'Créditos insuficientes' : '';
  if (a === 'coal')
    return m.coal && m.coal.t > G.turn
      ? `Frente común: ${m.coal.t - G.turn} t`
      : m.cT > G.turn
        ? `Espera ${m.cT - G.turn} t`
        : !midAllies().length
          ? 'No conoces a nadie en paz contigo'
          : (f.coh || 0) < 40
            ? 'Requiere 40 de cohesión'
            : '';
  if (a === 'aim')
    return midAim() != null
      ? `Ya apunta a otro: ${m.aim.t - G.turn} t`
      : !midAimL().length
        ? 'No conoces a ningún rival'
        : f.cr < C.aim.cr
          ? 'Créditos insuficientes'
          : '';
  return 'No disponible';
}
function midAct(a, arg) {
  if (midWhy(a)) return false;
  const m = G.mid,
    C = midC(),
    f = G.f[0];
  if (a === 'pay') {
    const n = midPayN();
    if (C.pay.r === 'cr') f.cr -= n;
    else capitalOf(0).ore -= n;
    if (m.k === 'cau') G.pirates.truce = G.turn + MID_PAY;
    else m.truce = G.turn + MID_PAY;
    m.pay = n + Math.round(C.pay.n / 3);
    m.paid = true;
    if (m.k === 'cau') m.v = Math.min(100, m.v + 4);
    log(
      m.k === 'cau'
        ? `Pagas la cuota de ${tr(m.n)}: ${MID_PAY} turnos de tregua.`
        : `Los Relojeros aceptan tu mineral: ${MID_PAY} turnos de tregua.`,
      'g',
      m.p,
    );
    return true;
  }
  if (a === 'under') {
    f.cr -= C.under.cr;
    m.u = Math.min(100, m.u + 20);
    m.uT = G.turn + 5;
    m.v = Math.max(0, m.v - C.under.v);
    log(
      m.k === 'cau' ? 'Un capitán pirata cambia de bando por una bolsa de créditos.' : 'Tus técnicos descifran otra pieza del mecanismo.',
      'g',
      m.p,
    );
    if (m.u >= 100) midEnd('sub');
    return true;
  }
  if (a === 'coal') {
    f.coh -= 40;
    const l = midAllies().filter(midJoin);
    m.cT = G.turn + 12;
    if (!l.length) {
      log('Nadie quiere unirse a tu frente común. Mejora antes tus relaciones.', 'r');
      return true;
    }
    m.coal = { m: l, t: G.turn + MID_T };
    m.paid = false;
    if (m.k === 'cau') G.pirates.truce = 0;
    else m.truce = 0;
    for (const i of l) opAdd(i, 4);
    log(`Frente común contra la amenaza: ${l.map(i => tr(emp(i))).join(', ')}.`, 'g', m.p);
    moment('Reúnes un frente común contra la amenaza.', 'g');
    return true;
  }
  if (a === 'aim') {
    const o = +arg;
    if (!midAimL().includes(o)) return false;
    f.cr -= C.aim.cr;
    m.aim = { o, t: G.turn + MID_AIM };
    if (m.k === 'cau') m.v = Math.min(100, m.v + 4);
    if (Math.random() < 0.35) {
      opAdd(o, -25);
      for (const i of metAI()) if (i !== o) opAdd(i, -6);
      addMem(o, 'Lanzaste la amenaza contra ellos', 0, -15);
      log(`${EmpA(o)} ${vb(o, 'descubre', 'descubren')} quién dirigió la amenaza hacia sus mundos.`, 'r');
    } else log(`La amenaza cambia de rumbo hacia ${tr(emp(o))}. Nadie sospecha de ti.`, 'g');
    return true;
  }
  return false;
}
/* ---------- rebelión ---------- */
const rbRate = p => {
  const s = stab(p),
    g = G.f[0].gov;
  if (s >= 50) return -8;
  if (s >= 40) return -3;
  return rbNear(
    1 + (40 - s) * 0.28 + (p.riot > G.turn ? 2 : 0) + (g?.authority === 'dic' && (g.opp || 0) > 70 ? 2 : 0) + (p.subj?.m === 'som' ? 2 : 0),
  );
};
// de dónde sale el malestar: las dos causas que más pesan
function rbCause(p) {
  const l = [],
    w = G.f.filter(f => f.alive && f.id && hostile(0, f.id)).length,
    g = G.f[0].gov;
  if (p.tax > 12) l.push([(p.tax - 10) * 1.5, 'impuestos altos']);
  if (w) l.push([w * 6, 'guerra']);
  if (p.mix && mixUnrest(p) > 3) l.push([mixUnrest(p), 'convivencia entre especies']);
  if (p.subj) l.push([20, 'planeta sometido']);
  if (p.occ) l.push([9, 'ocupación']);
  if ((G.f[0].wx || 0) > 30) l.push([G.f[0].wx * 0.08, 'desgaste de la guerra']);
  if (hab(p, 0) < 0.35) l.push([10, 'mal clima']);
  if (g?.authority === 'dic' && (g.opp || 0) > 30) l.push([(g.opp - 30) * 0.3, 'opresión']);
  const t = (p.tm || []).concat(G.f[0].tm || []).reduce((a, m) => a + (m.s || 0), 0);
  if (t < 0) l.push([-t, 'sucesos recientes']);
  if (hasEdict(0, 'sobrecarga')) l.push([10, 'edicto de sobrecarga']);
  return l
    .sort((a, b) => b[0] - a[0])
    .slice(0, 2)
    .map(x => x[1]);
}
const rbForce = p => G.ships.some(s => s.owner === 0 && s.at === p.id && (T[s.type].atk > 0 || T[s.type].troop) && !isSta(s));
function rbWhy(p, a) {
  if ((p.rbT || 0) > G.turn && a !== 'tax') return `Espera ${p.rbT - G.turn} t`;
  return a === 'conc'
    ? G.f[0].cr < REB_CR
      ? 'Créditos insuficientes'
      : ''
    : a === 'rep'
      ? rbForce(p)
        ? ''
        : 'Hace falta una nave de guerra o un transporte en órbita'
      : a === 'tax'
        ? p.tax > 5
          ? ''
          : 'Los impuestos ya son bajos'
        : 'No disponible';
}
function rbAct(p, a) {
  if (!p || p.owner !== 0 || rbWhy(p, a)) return false;
  const st = (s, t) => (p.tm = p.tm || []).push({ s, t: G.turn + t });
  if (a === 'tax') {
    p.tax = 5;
    return true;
  }
  p.rbT = G.turn + 5;
  if (a === 'conc') {
    G.f[0].cr -= REB_CR;
    p.rb = Math.max(0, p.rb - 25);
    st(8, 10);
    log(`Concesiones en ${p.name}: la calle se calma un poco.`, 'g', p.id);
  } else {
    p.rb = Math.max(0, p.rb - 45);
    p.pop = Math.max(5, p.pop * 0.94);
    st(-6, 12);
    log(`Tus tropas despejan las calles de ${p.name}.`, '', p.id);
  }
  return true;
}
function rbStep() {
  for (const p of G.planets) {
    if (p.owner !== 0) {
      if (p.rb) p.rb = 0;
      continue;
    }
    const a = p.rb || 0,
      b = (p.rb = Math.max(0, Math.min(100, a + rbRate(p))));
    if (a < 20 && b >= 20) pushNotif('col', 'warn', 'Malestar en ' + p.name, 'Situaciones', { p: p.id });
    if (a < 50 && b >= 50) {
      if (p.pop > 20 && (p.revT || 0) <= G.turn) {
        p.revT = G.turn + 10;
        G.events.push({ k: 'revuelta', p: p.id });
      }
      log(`${p.name} está a medio camino de la rebelión.`, 'r', p.id);
    }
    if (b >= 100) {
      if (p === capitalOf(0)) {
        p.riot = G.turn + 8;
        p.rb = 55;
        log(`La capital arde: disturbios en ${p.name} durante 8 turnos.`, 'r', p.id);
      } else {
        p.rb = 0;
        revolt(p);
      }
    }
  }
}
/* ---------- impago ---------- */
const netCr = () =>
  G.planets.reduce((a, p) => a + (p.owner === 0 ? income(p) : 0), 0) +
  tradeNet(0).tot -
  upkeep(0) +
  estMktAuto(0) +
  branchIncome(0) +
  (typeof corpCr === 'function' ? corpCr(0) + debCr(0) : 0) -
  civilUpkeep(0) -
  (G.f[0].loan ? G.f[0].loan.n : 0);
// logic/ la llama al cobrar el mantenimiento: paid dice si había dinero; devuelve si la flota se deteriora
function dbtPay(paid) {
  const f = G.f[0],
    a = f.dbt || 0;
  f.dbt = paid ? Math.max(0, a - (netCr() >= 0 ? 15 : 5)) : Math.min(100, a + 16);
  return f.dbt >= 40;
}
function dbtStep() {
  const f = G.f[0];
  if (f.loan) {
    f.cr = Math.max(0, f.cr - f.loan.n);
    if (--f.loan.t <= 0) {
      f.loan = null;
      log('Terminas de devolver el préstamo.', 'g');
    }
  }
  if ((f.dbt || 0) >= 100 && !G.events.some(e => e.k === 'sit_deu')) {
    f.dbt = 60;
    G.events.push({ k: 'sit_deu', p: capitalOf(0)?.id });
  }
}
function takeLoan() {
  const f = G.f[0];
  if (f.loan) return false;
  f.cr += LOAN.cr;
  f.loan = { t: LOAN.t, n: LOAN.n };
  f.dbt = Math.max(0, (f.dbt || 0) - 40);
  log(`Pides un préstamo de ${LOAN.cr} créditos: devolverás ${LOAN.n} por turno durante ${LOAN.t} turnos.`, '');
  return true;
}
// licencia un tercio de las naves de guerra, empezando por las más baratas
const dbtSell = () =>
  G.ships
    .filter(s => s.owner === 0 && T[s.type].atk > 0 && !isSta(s) && !s.fed && !T[s.type].special)
    .sort((a, b) => T[a.type].cr - T[b.type].cr || a.id - b.id);
const dbtVal = l => Math.round(l.reduce((a, s) => a + T[s.type].cr * 0.4, 0));
/* ---------- primer contacto ---------- */
// updVis la llama al detectar a un imperio desconocido: el encuentro ya no es instantáneo, hay que entenderse
function ctSee(i) {
  if (!sitOn()) return false;
  const d = G.dip[i];
  if (d.ct == null) {
    d.ct = 0;
    log('Tus sensores captan señales de un imperio desconocido.', 'g');
    pushNotif('dip', 'flag', 'Señales desconocidas', 'Situaciones');
  }
  return true;
}
const ctRate = i => {
  const d = G.dip[i];
  return Math.round((RU(0) === 'dipl' || RU(i) === 'dipl' ? 34 : 20) * (d.cm === 'obs' ? 0.6 : 1));
};
const ctWhy = i => ((G.dip[i].cT || 0) > G.turn ? 'Ya están trabajando en ello' : G.f[0].cr < 40 ? 'Créditos insuficientes' : '');
function ctAct(i, a) {
  const d = G.dip[i];
  if (!d || d.met || d.ct == null) return false;
  if (a === 'mode') {
    d.cm = d.cm === 'obs' ? null : 'obs';
    return true;
  }
  if (ctWhy(i)) return false;
  G.f[0].cr -= 40;
  d.ct = Math.min(100, d.ct + 25);
  d.cT = G.turn + 2;
  return true;
}
function ctStep() {
  for (const i of rivals()) {
    const d = G.dip[i];
    if (d.ct == null) continue;
    if (d.met || !G.f[i].alive) {
      delete d.ct;
      continue;
    }
    d.ct += ctRate(i);
    if (d.ct >= 100) {
      const o = d.cm === 'obs';
      delete d.ct;
      meetEmp(i);
      if (o) {
        d.spy = Math.max(d.spy || 0, G.turn + 15);
        log(`Los has observado en silencio: durante 15 turnos ves lo que ve ${emp(i)}.`, 'g');
      }
    }
  }
}
function sitStep() {
  if (!sitOn()) return;
  ctStep();
  rbStep();
  dbtStep();
  midStep();
}
/* lista para el Diario y el aviso: {id, n:título, c:color, v:0–100, r:avance por turno, d:texto, e:qué pasa a 100, bad, p:planeta} */
function situations() {
  if (!sitOn()) return [];
  const l = [];
  if (midOn()) {
    const m = G.mid,
      C = midC(),
      r = m.k === 'cau' ? midRate() : null;
    l.push({
      id: 'mid',
      nx: m.k === 'maq' ? Math.max(1, m.next - G.turn) : null,
      n: m.k === 'cau' ? m.n : C.n,
      b: C.bar,
      c: C.col,
      v: m.v,
      r,
      d: C.d,
      e: C.end,
      bad: 1,
      p: m.p,
      s: 200,
    });
  }
  for (const p of G.planets)
    if (p.owner === 0 && (p.rb || 0) >= 10) {
      const r = rbRate(p),
        c = rbCause(p);
      l.push({
        id: 'reb:' + p.id,
        n: `Rebelión en ${p.name}`,
        c: '#ff6b5b',
        v: p.rb,
        r,
        why: c,
        e: p === capitalOf(0) ? 'Al llegar a 100 estallan disturbios en la capital.' : 'Al llegar a 100 el planeta se independiza.',
        bad: r > 0,
        p: p.id,
        s: p.rb + (r > 0 ? 30 : 0),
      });
    }
  {
    const f = G.f[0],
      n = netCr(),
      left = n < 0 ? Math.floor(f.cr / -n) : 99;
    if ((f.dbt || 0) > 0 || left < 6)
      l.push({
        id: 'deu',
        n: 'Falta de dinero',
        c: '#f4c14e',
        v: f.dbt || 0,
        r: f.cr + n < 0 ? 16 : -(n >= 0 ? 15 : 5),
        d:
          n < 0
            ? `Pierdes ${Math.round(-n)} créditos por turno. ${left > 0 ? `Te quedan para ${left} turnos.` : 'No te queda nada.'}`
            : 'Vuelves a ganar créditos: la situación mejora.',
        e: 'A partir de 40 la flota se deteriora. Al llegar a 100 tendrás que elegir qué sacrificas.',
        bad: n < 0,
        s: (f.dbt || 0) + (n < 0 ? 25 : 0),
      });
  }
  for (const i of rivals()) {
    const d = G.dip[i];
    if (d.ct != null && !d.met && G.f[i].alive)
      l.push({
        id: 'con:' + i,
        n: 'Primer contacto',
        c: '#4fd8ef',
        v: d.ct,
        r: ctRate(i),
        d:
          d.cm === 'obs'
            ? 'Escucháis sin responder. Tardaréis más, pero sabréis mucho de ellos.'
            : 'Vuestros lingüistas intercambian números, sonidos y dibujos.',
        e: 'Al llegar a 100 podréis hablar.',
        s: 5,
      });
  }
  if ((G.f[0].wx || 0) >= 40)
    l.push({
      id: 'wx',
      n: 'Cansancio de la guerra',
      c: '#ff8a5c',
      v: G.f[0].wx,
      r: null,
      d: 'Las bajas y los planetas perdidos agotan a tu pueblo y restan estabilidad.',
      e: 'Al llegar a 100 exigirán la paz.',
      bad: 1,
      s: G.f[0].wx - 10,
    });
  if (typeof megaSits === 'function') l.push(...megaSits());
  return l.sort((a, b) => b.s - a.s);
}
/* ---------- sucesos ---------- */
const midNm = s => s.replace('{n}', () => tr(G.mid?.n || CAUN[0])),
  midP = c => (c.p ? c.p.name : '…');
const midH = a => () => {
  const m = G.mid,
    C = midC();
  return a === 'pay'
    ? C.pay.r === 'cr'
      ? `−${midPayN()} créditos · ${MID_PAY} turnos de tregua`
      : `−${midPayN()} de mineral · ${MID_PAY} turnos de tregua`
    : '−40 de cohesión · se unirán los que mejor opinión tengan de ti';
};
const midO = k => [
  {
    l: k === 'cau' ? 'Pagar su cuota' : 'Llevarles mineral',
    h: midH('pay'),
    ok: () => !midWhy('pay'),
    f: () => {
      midAct('pay');
      return k === 'cau'
        ? 'Llega un recibo escrito a mano. La letra es impecable.'
        : 'Las máquinas pesan cada carga dos veces. Luego dan media vuelta.';
    },
  },
  {
    l: 'Proponer un frente común',
    h: midH('coal'),
    ok: () => !midWhy('coal'),
    f: () => {
      midAct('coal');
      return G.mid.coal && G.mid.coal.t > G.turn
        ? 'Por una vez, todos los embajadores miran el mismo mapa.'
        : 'Los embajadores toman notas y cambian de tema.';
    },
  },
  {
    l: k === 'cau' ? 'Rechazarlo' : 'No hacer nada todavía',
    h: '+30 de cohesión · podrás decidir otra cosa desde el Diario',
    f: () => {
      G.f[0].coh = (G.f[0].coh || 0) + 30;
      return k === 'cau'
        ? 'Tu respuesta tiene una sola palabra. La repiten en todos los puertos.'
        : 'Tus sensores no dejan de mirarlas. Ellas no te miran.';
    },
  },
];
Object.assign(EV, {
  mid_cau_1: {
    mid: 'cau',
    t: () => midNm('{n} reúne a los piratas'),
    d: c =>
      midNm(
        `Los piratas llevaban siglos robándose entre ellos. {n} los ha sentado a la misma mesa en ${midP(c)}. El mensaje es corto: quien pague dormirá tranquilo.`,
      ),
    o: midO('cau'),
  },
  mid_maq_1: {
    mid: 'maq',
    t: 'Algo ha empezado a andar',
    d: c =>
      `Bajo la corteza de ${midP(c)} había un reloj del tamaño de una ciudad. Esta mañana se ha puesto en marcha y sus máquinas buscan otros mundos donde encajar la siguiente pieza.`,
    o: midO('maq'),
  },
  mid_cau_t: {
    mid: 'cau',
    t: 'La cuota, otra vez',
    d: () => midNm('El cobrador de {n} saluda por tu nombre. La cuota ha subido un poco, dice, como todo.'),
    o: [
      {
        l: 'Pagar otra vez',
        h: midH('pay'),
        ok: () => midOn() && G.f[0].cr >= midPayN(),
        f: () => {
          G.pirates.truce = 0;
          midAct('pay');
          return 'El cobrador cuenta los créditos en voz alta. Están todos.';
        },
      },
      {
        l: 'No pagar más',
        h: '+20 de cohesión · los piratas vuelven a atacarte',
        f: () => {
          G.mid.paid = false;
          G.f[0].coh = (G.f[0].coh || 0) + 20;
          return 'El cobrador se marcha silbando. Eso es lo que preocupa.';
        },
      },
    ],
  },
  mid_maq_t: {
    mid: 'maq',
    t: 'Tienen hambre otra vez',
    d: 'Las máquinas han vuelto a la puerta de tu sistema. No amenazan ni piden. Esperan, con las bodegas abiertas.',
    o: [
      {
        l: 'Llevarles más mineral',
        h: midH('pay'),
        ok: () => midOn() && (capitalOf(0)?.ore || 0) >= midPayN(),
        f: () => {
          G.mid.truce = 0;
          midAct('pay');
          return 'Las bodegas se cierran. Otros doce turnos de silencio.';
        },
      },
      {
        l: 'Cerrarles el paso',
        h: '+20 de cohesión · las máquinas vuelven a buscar tus mundos',
        f: () => {
          G.mid.paid = false;
          G.f[0].coh = (G.f[0].coh || 0) + 20;
          return 'Las bodegas se quedan abiertas un rato más. Luego, no.';
        },
      },
    ],
  },
  mid_cau_fin: {
    mid: 'cau',
    t: 'Una mesa sin nadie',
    d: () =>
      G.mid.out === 'sub'
        ? midNm('Los capitanes que compraste han cambiado las cerraduras. {n} descubre que manda sobre una nave vacía.')
        : midNm('La nave de {n} se parte en dos. En las bodegas hay de todo: cuadros, coronas, juguetes. Todo tenía dueño.'),
    o: [
      {
        l: 'Quedarte con el tesoro',
        h: '+700 créditos · −4 de opinión con todos',
        f: () => {
          G.f[0].cr += 700;
          for (const i of metAI()) opAdd(i, -4);
          return 'El inventario ocupa tres habitaciones.';
        },
      },
      {
        l: 'Devolver lo robado',
        h: '+14 de opinión con todos · +60 de cohesión',
        f: () => {
          for (const i of metAI()) opAdd(i, 14);
          G.f[0].coh = (G.f[0].coh || 0) + 60;
          return 'Las colas para recuperar las cosas dan la vuelta a tres embajadas.';
        },
      },
      {
        l: 'Contratar a sus capitanes',
        h: '3 naves de guerra nuevas en tu capital',
        f: () => {
          const c = capitalOf(0),
            t = unl(0, 'cru') ? 'cru' : 'fra';
          if (c) for (let i = 0; i < 3; i++) addShip(0, t, c);
          return 'Firman el contrato con el nombre verdadero. A algunos les cuesta recordarlo.';
        },
      },
    ],
  },
  mid_maq_fin: {
    mid: 'maq',
    t: 'El reloj se para',
    d: () =>
      G.mid.out === 'sub'
        ? 'La última pieza no era una pieza, era una pregunta. Tus técnicos la contestan y todas las agujas bajan a la vez.'
        : 'El gran reloj cae hacia dentro, engranaje a engranaje. La última aguja se queda marcando una hora que no existe.',
    o: [
      {
        l: 'Estudiar el corazón',
        h: () => `${tr('Reliquia')}: ${tr(RELICS.hora.n)} · ${tr(RELICS.hora.d)}`,
        f: () => {
          grantRelic(0, 'hora');
          return 'Dentro no hay ningún motor. Solo una hora, detenida, que pesa más que el resto.';
        },
      },
      {
        l: 'Desguazarlo',
        h: '+500 créditos · +400 de mineral · +60 de cristal',
        f: () => {
          G.f[0].cr += 500;
          G.f[0].cry = (G.f[0].cry || 0) + 60;
          const c = capitalOf(0);
          if (c) c.ore += 400;
          return 'Un año después, media capital tiene lámparas hechas con engranajes.';
        },
      },
      {
        l: 'Repartir las piezas',
        h: '+16 de opinión con todos · +40 de cohesión',
        f: () => {
          for (const i of metAI()) opAdd(i, 16);
          G.f[0].coh = (G.f[0].coh || 0) + 40;
          return 'Cada imperio se lleva un engranaje. Nadie tendrá nunca el reloj entero.';
        },
      },
    ],
  },
  sit_deu: {
    t: 'Las arcas vacías',
    d: 'Los sueldos llevan semanas sin llegar. En los puertos ya nadie saluda a la bandera: preguntan qué día se cobra.',
    o: [
      {
        l: 'Pedir un préstamo',
        h: `+${LOAN.cr} créditos · devolverás ${LOAN.n} por turno durante ${LOAN.t} turnos`,
        ok: () => !G.f[0].loan,
        f: () => {
          takeLoan();
          return 'El banquero sonríe demasiado. Firmas igual.';
        },
      },
      {
        l: 'Licenciar parte de la flota',
        h: () => {
          const l = dbtSell();
          return `Pierdes ${Math.ceil(l.length / 3)} naves · +${dbtVal(l.slice(0, Math.ceil(l.length / 3)))} créditos`;
        },
        ok: () => dbtSell().length >= 3,
        f: () => {
          const l = dbtSell(),
            x = l.slice(0, Math.ceil(l.length / 3)),
            ids = new Set(x.map(s => s.id));
          G.f[0].cr += dbtVal(x);
          G.ships = G.ships.filter(s => !ids.has(s.id));
          G.f[0].dbt = 20;
          return 'Los tripulantes bajan con la gorra en la mano. Algunos se la dejan en el muelle.';
        },
      },
      {
        l: 'Recortar los sueldos',
        h: '−12 de estabilidad en todo el imperio durante 12 turnos · la situación baja a 25',
        f: () => {
          (G.f[0].tm = G.f[0].tm || []).push({ s: -12, t: G.turn + 12 });
          G.f[0].dbt = 25;
          return 'El recorte cabe en una línea. Las protestas, en doce ciudades.';
        },
      },
    ],
  },
});

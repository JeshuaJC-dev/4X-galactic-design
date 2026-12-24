/* ---------- megaproyectos por fases: decisiones entre fase y fase, obras únicas en la galaxia, sabotaje y cooperación ----------
 logic/ la llama si existe (megaStep, megaAI, megaLoot): las pruebas que solo cargan logic y meta funcionan sin ella.
 p.mega {k, f:fase 0–3, left:turnos que faltan, t:turnos de la fase, wait:fase terminada, falta decidir, v:'a'|'b' para qué servirá, to:sistema del puente, dob:turnos dobles, half:el socio paga la mitad,
  ms:[socios], ya:encendido sin pruebas, gala:inauguración, hold:turno hasta el que está parada, sv:guardia reforzada, sp:{cr,ore} gastado, t0:turno en que empezó, ask:propuesta de socio ya hecha}
 Terminado: p.megaDone=k, p.mv (uso elegido), p.mT (turno), p.ms (socios) y p.brg {a,b} (puente). f.mg es la suma de bonos de imperio, que lee relB; la rellena megaCalc. */
Object.assign(MEGAS, {
  puente: {
    uni: 1,
    n: 'Puente de Luz',
    cr: 1800,
    ore: 900,
    gas: 30,
    mo: 20,
    t: 16,
    col: '#8f7dff',
    d: 'Un paso permanente entre dos sistemas: las naves cruzan en un instante.',
  },
  corona: {
    uni: 1,
    n: 'Corona Solar',
    cr: 2100,
    ore: 1100,
    gas: 40,
    mo: 16,
    t: 16,
    col: '#ff9a3c',
    d: 'Un anillo de púas que exprime una estrella entera para tu imperio.',
  },
  archivo: {
    uni: 1,
    n: 'Archivo Infinito',
    cr: 2000,
    ore: 700,
    gas: 16,
    mo: 30,
    t: 16,
    col: '#4fe0a0',
    d: 'Todo lo que se ha sabido alguna vez, en una torre que no deja de crecer.',
  },
});
const UMEGA_REQ = 14,
  MEGA_SAB = 150,
  MEGA_GALA = 150,
  MEGA_LOST = 0.6;
// dos usos por obra: se elige antes del ensamblaje. b: bonos en todo el imperio
const MEGV = {
  matriz: {
    a: { n: 'Escucharlo todo', d: 'Ves toda la galaxia', b: {} },
    b: { n: 'Dirigir la flota', d: '+6 % ataque y +50 % alcance de sensores', b: { atk: 0.06, scan: 0.5 } },
  },
  megaast: {
    a: { n: 'Dos gradas', d: '2 naves por turno y −15 % de coste aquí', b: {} },
    b: { n: 'Cascos reforzados', d: '+8 % casco en toda la flota y −15 % de coste aquí', b: { hp: 0.08 } },
  },
  recolector: {
    a: { n: 'Vender la energía', d: '+100 créditos por turno', b: {} },
    b: { n: 'Alimentar laboratorios', d: '+55 de investigación por turno', b: {} },
  },
  puente: {
    a: { n: 'Unir tus fronteras', d: 'Hacia tu sistema más lejano · +8 % velocidad y +15 % comercio', b: { spd: 0.08, trade: 0.15 } },
    b: { n: 'Mirar lejos', d: 'Hacia el sistema sin dueño más lejano · +8 % velocidad y +25 % sensores', b: { spd: 0.08, scan: 0.25 } },
  },
  corona: {
    a: { n: 'Forjas solares', d: '+15 % fábricas y minas', b: { fac: 0.15, mine: 0.15 } },
    b: { n: 'Red de luz', d: '+10 % ingresos por impuestos', b: { tax: 0.1 } },
  },
  archivo: {
    a: { n: 'Abierto a todos', d: '+14 % investigación y +10 de opinión con todos', b: { sci: 0.14 } },
    b: {
      n: 'Memoria del imperio',
      d: '+6 % investigación, +6 de estabilidad y +3 de cohesión por turno',
      b: { sci: 0.06, stab: 6, coh: 3 },
    },
  },
};
const megReq = k => (MEGAS[k].uni ? UMEGA_REQ : MEGA_REQ);
const megT = m => (m.ya && m.f === 3 ? 1 : Math.max(1, Math.round((MEGAS[m.k].t / 4) * (m.dob && m.f > 0 ? 0.6 : 1))));
const megCost = (k, m) => {
  const M = MEGAS[k],
    q = (m && m.half ? 0.5 : 1) / 4;
  return {
    cr: Math.round((M.cr * q) / 5) * 5,
    ore: Math.round((M.ore * q) / 5) * 5,
    gas: Math.ceil((M.gas || 0) * q),
    mo: Math.ceil((M.mo || 0) * q),
  };
};
const megAll = k => G.planets.filter(p => p.mega && p.mega.k === k);
const megOwn = k => G.planets.find(p => p.megaDone === k) || null;
// 0–100 y etapa del dibujo (1–4)
const megProg = p => (p.megaDone ? 100 : Math.max(0, Math.min(100, (p.mega.f + (p.mega.wait ? 1 : 1 - p.mega.left / p.mega.t)) * 25)));
const megStage = p => (p.megaDone ? 4 : Math.max(1, p.mega.f + (p.mega.wait ? 1 : 0)));
const megHeld = p => !!(p.mega && (p.mega.hold || 0) > G.turn);
const megHuman = o => o === 0 && !isBot(0) && !isTuto();
// por qué no se puede empezar aquí ('' si se puede)
function megaWhy(p, k) {
  const M = MEGAS[k],
    o = p.owner;
  if (!M || o < 0) return 'No es tuyo';
  if (!p.yard) return 'Falta un astillero';
  if (p.megaDone) return 'Este planeta ya tiene uno';
  if (p.mega) return 'Ya hay una obra aquí';
  if (techSum(o) < megReq(k)) return `Hacen falta ${megReq(k)} niveles de ciencia`;
  if (M.uni) {
    if (megOwn(k)) return 'Ya existe en la galaxia';
    if (G.planets.some(q => q.owner === o && q.mega && MEGAS[q.mega.k].uni)) return 'Solo una obra única a la vez';
    if (k === 'puente' && wormOf(p.sys) != null) return 'Este sistema ya tiene un agujero de gusano';
  } else if (hasMega(o, k) || G.planets.some(q => q.owner === o && q.mega && q.mega.k === k)) return 'Ya tienes uno';
  return canAfford(p, megCost(k)) ? '' : 'Faltan recursos';
}
canMega = (p, k) => !megaWhy(p, k);
function megPay(p, c) {
  const f = G.f[p.owner];
  f.cr -= c.cr;
  spendOre(p, c.ore);
  if (c.gas) f.gas = (f.gas || 0) - c.gas;
  if (c.mo) f.mo = (f.mo || 0) - c.mo;
  const s = (p.mega.sp = p.mega.sp || { cr: 0, ore: 0 });
  s.cr += c.cr;
  s.ore += c.ore;
}
startMega = function (p, k) {
  if (!canMega(p, k)) return false;
  const o = p.owner;
  p.mega = { k, f: 0, left: 1, t: 1, ms: [], t0: G.turn };
  p.mega.left = p.mega.t = megT(p.mega);
  megPay(p, megCost(k));
  if (MEGAS[k].uni && o > 0 && megHuman(0) && megSeen(p)) {
    const n = nameOf(o),
      nn = n[0].toUpperCase() + n.slice(1);
    log(`${nn} ${vb(o, 'empieza', 'empiezan')} a construir: ${MEGAS[k].n}.`, 'r', p.id);
    pushNotif('dip', 'flag', 'Rival en obras', tr(MEGAS[k].n));
  }
  return true;
};
// el jugador se entera de una obra única si conoce el planeta o a quien la construye
const megSeen = p => p.owner === 0 || (p.owner > 0 && (!!G.known[p.id] || G.dip[p.owner]?.met));
/* ---------- decisiones entre fase y fase ---------- */
// con quién se puede compartir: aliado o buen vecino que no esté en la misma carrera, el de mejor opinión
function megMate(p) {
  const m = p.mega,
    o = p.owner;
  if (!m || (m.ms || []).length) return null;
  const busy = i => megAll(m.k).some(q => q.owner === i),
    c = megCost(m.k),
    need = Math.round(c.cr * 1.5);
  const ok = G.f.filter(
    f =>
      f.id !== o &&
      f.alive &&
      !busy(f.id) &&
      f.cr >= need &&
      (o === 0 ? G.dip[f.id].met && G.dip[f.id].state === 'paz' && (allied(0, f.id) || G.dip[f.id].op >= 20) : f.id > 0 && allied(o, f.id)),
  );
  return ok.length ? ok.sort((a, b) => (o === 0 ? G.dip[b.id].op - G.dip[a.id].op : 0) || a.id - b.id)[0].id : null;
}
// adónde llevará el puente según el uso
function megGate(p, v) {
  const o = p.owner,
    A = SY(p.sys),
    l = G.sys.filter(S => S.id !== p.sys && wormOf(S.id) == null && (v === 'a' ? sysOwnS(S.id) === o : sysOwnS(S.id) < 0));
  if (!l.length) return null;
  return l.sort((a, b) => dst(b, A) - dst(a, A) || a.id - b.id)[0].id;
}
const megGo = (p, x) => {
  const m = p.mega;
  Object.assign(m, x);
  m.f++;
  m.wait = false;
  m.left = m.t = megT(m);
  megPay(p, megCost(m.k, m));
};
const megTxt = (p, x = {}) => {
  const m = { ...p.mega, ...x },
    c = megCost(m.k, m),
    t = megT({ ...m, f: m.f + 1 });
  return `${c.cr} créditos · ${c.ore} de mineral · ${t} ${t > 1 ? 'turnos' : 'turno'}`;
};
// opciones de la decisión pendiente: {k, l:título, h:detalle, why:motivo si no se puede, f:hacerlo → texto}
function megOpts(p) {
  const m = p.mega;
  if (!m || !m.wait) return [];
  const pay = x => (canAfford(p, megCost(m.k, { ...m, ...x })) ? '' : 'Faltan recursos'),
    L = [];
  const add = (k, l, h, x, why, res) =>
    L.push({
      k,
      l,
      h: megTxt(p, x) + (h ? ' · ' + h : ''),
      why: why || pay(x),
      f: () => {
        megGo(p, x);
        return res;
      },
    });
  if (m.f === 0) {
    add('prop', 'Con tus propios ingenieros', '', {}, '', 'Las barcazas salen a la hora prevista. Casi todas.');
    add(
      'dob',
      'Turnos dobles',
      'el resto va un 40 % más deprisa · −10 de estabilidad aquí hasta terminar',
      { dob: true },
      '',
      'Las luces de la obra ya no se apagan. En las casas de abajo, tampoco.',
    );
    const i = megMate(p);
    L.push({
      k: 'soc',
      l: 'Buscar un socio',
      h:
        i == null
          ? 'pagará la mitad del resto y disfrutará de un tercio de la ventaja'
          : `${megTxt(p, { half: true })} · ${EmpA(i)}: ${vb(i, 'paga', 'pagan')} la mitad del resto y ${vb(i, 'disfruta', 'disfrutan')} de un tercio de la ventaja`,
      why: i == null ? 'Nadie que se fíe de ti puede pagarlo' : pay({ half: true }),
      f: () => {
        megJoin(p, i);
        megGo(p, { half: true });
        return 'Llegan ingenieros con otras costumbres y otras herramientas. A la semana ya discuten como viejos amigos.';
      },
    });
  } else if (m.f === 1) {
    const V = MEGV[m.k];
    for (const v of ['a', 'b']) {
      const x = { v },
        to = m.k === 'puente' ? megGate(p, v) : null;
      if (to != null) x.to = to;
      add(
        v,
        V[v].n,
        V[v].d,
        x,
        m.k === 'puente' && to == null ? 'No hay un sistema adecuado' : '',
        v === 'a'
          ? 'Los planos se cierran con cinco firmas. Ya no hay vuelta atrás.'
          : 'Medio equipo protesta y el otro medio aplaude. La obra sigue.',
      );
    }
  } else {
    add('seg', 'Hacer todas las pruebas', '', {}, '', 'Mil comprobaciones. La número novecientos encuentra algo, y menos mal.');
    add(
      'ya',
      'Encenderlo ya',
      '25 % de que falle y haya que repetir la fase',
      { ya: true },
      '',
      'Alguien cruza los dedos detrás de cada consola.',
    );
    L.push({
      k: 'gala',
      l: 'Inaugurarlo ante toda la galaxia',
      h: `${megTxt(p)} · ${MEGA_GALA} créditos más · +8 de opinión con todos y +80 de cohesión`,
      why: pay({}) || (G.f[p.owner].cr < megCost(m.k, m).cr + MEGA_GALA ? 'Faltan recursos' : ''),
      f: () => {
        G.f[p.owner].cr -= MEGA_GALA;
        megGo(p, { gala: true });
        return 'Se envían las invitaciones. Hasta tus rivales preguntan qué hay que ponerse.';
      },
    });
  }
  return L;
}
function megaDo(p, k) {
  if (!p || p.owner !== 0 || !p.mega || !p.mega.wait) return false;
  const x = megOpts(p).find(q => q.k === k);
  if (!x || x.why) return false;
  x.f();
  G.events = G.events.filter(e => !(e.p === p.id && /^mega_[123]/.test(e.k)));
  return true;
}
function megJoin(p, i) {
  const m = p.mega,
    half = Math.round((MEGAS[m.k].cr * (3 - m.f)) / 8);
  G.f[i].cr = Math.max(0, G.f[i].cr - half);
  m.ms = [i];
  if (megHuman(p.owner)) addMem(i, 'Construís juntos una obra enorme', 8, 8);
}
/* ---------- turno a turno ---------- */
function megaCalc() {
  for (const f of G.f) f.mg = null;
  for (const p of G.planets) {
    if (!p.megaDone || p.owner < 0) continue;
    const b = MEGV[p.megaDone]?.[p.mv || 'a'].b || {},
      add = (o, q) => {
        const g = (G.f[o].mg = G.f[o].mg || {});
        for (const k in b) g[k] = (g[k] || 0) + b[k] * q;
      };
    add(p.owner, 1);
    for (const i of p.ms || []) if (i !== p.owner && G.f[i]?.alive && !hostile(i, p.owner)) add(i, 1 / 3);
  }
}
function megaInit() {
  for (const p of G.planets)
    if (p.mega && p.mega.f == null) {
      const M = MEGAS[p.mega.k],
        q = Math.max(1, Math.round(M.t / 4)),
        done = Math.max(0, M.t - p.mega.left),
        f = Math.min(3, Math.floor(done / q));
      p.mega = { k: p.mega.k, f, t: q, left: Math.max(1, q - (done - f * q)), ms: [], t0: G.turn, old: true };
    }
  megaCalc();
}
function megaDone(p) {
  const m = p.mega,
    k = m.k,
    o = p.owner,
    M = MEGAS[k];
  p.mega = null;
  p.megaDone = k;
  p.mv = m.v || 'a';
  p.mT = G.turn;
  p.ms = (m.ms || []).filter(i => G.f[i]?.alive);
  if (k === 'puente') {
    let b = m.to;
    if (b == null || wormOf(b) != null) b = megGate(p, p.mv) ?? megGate(p, p.mv === 'a' ? 'b' : 'a');
    if (b != null && wormOf(p.sys) == null) {
      G.worms.push([p.sys, b]);
      p.brg = { a: p.sys, b };
      OWNV++;
    }
  }
  if (o === 0) {
    log(`¡Megaproyecto completado en ${p.name}: ${M.n}!`, 'g', p.id);
    moment(`Completas el megaproyecto ${M.n} en ${p.name}.`, 'g');
    if (typeof addFx === 'function') addFx('pulse', p.x, p.y, M.col);
    if (typeof playSfx === 'function') playSfx('col');
    if (megHuman(0)) {
      pushNotif('dip', 'flag', 'Megaproyecto terminado', tr(M.n));
      if (m.gala) {
        for (const i of metAI()) opAdd(i, 8);
        G.f[0].coh = (G.f[0].coh || 0) + 80;
      }
      if (k === 'archivo' && p.mv === 'a') for (const i of metAI()) opAdd(i, 10);
    }
  } else if (M.uni && megHuman(0)) {
    const n = nameOf(o),
      nn = n[0].toUpperCase() + n.slice(1);
    log(`${nn} ${vb(o, 'termina', 'terminan')} una obra única: ${M.n}.`, 'r', p.id);
    moment(`${nn} ${vb(o, 'termina', 'terminan')} una obra única: ${M.n}.`, 'r');
    pushNotif('dip', 'flag', 'Obra única terminada', tr(M.n));
  }
  if (M.uni)
    for (const q of megAll(k)) {
      const s = q.mega.sp || { cr: 0, ore: 0 };
      if (megHuman(q.owner)) {
        G.events = G.events.filter(e => !(e.p === q.id && /^mega_/.test(e.k)));
        G.events.push({ k: 'mega_late', p: q.id, cr: Math.round(s.cr * MEGA_LOST), ore: Math.round(s.ore * MEGA_LOST), mk: k });
      } else if (q.owner >= 0) {
        G.f[q.owner].cr += Math.round(s.cr * MEGA_LOST);
        q.ore += Math.round(s.ore * MEGA_LOST);
      }
      q.mega = null;
    }
  megaCalc();
}
// la IA decide sola: a quién invita, para qué lo quiere y si se arriesga en el encendido
// f.mgf: lo que la IA va apartando para una obra única (si no, se lo gasta todo cada turno)
function megSave(o) {
  const f = G.f[o],
    on =
      techSum(o) >= UMEGA_REQ &&
      (G.planets.some(p => p.owner === o && p.mega && MEGAS[p.mega.k].uni) || ['puente', 'corona', 'archivo'].some(k => !megOwn(k)));
  if (!on) {
    f.cr += f.mgf || 0;
    f.mgf = 0;
    return;
  }
  const n = Math.min(f.cr * 0.6, 0.25 * G.planets.reduce((a, p) => a + (p.owner === o ? income(p) : 0), 0));
  if ((f.mgf || 0) < 900 && n > 0) {
    f.cr -= n;
    f.mgf = (f.mgf || 0) + n;
  }
}
const megFund = (o, fn) => {
  const f = G.f[o],
    z = f.mgf || 0;
  f.mgf = 0;
  f.cr += z;
  const r = fn();
  f.mgf = Math.min(z, Math.max(0, f.cr));
  f.cr -= f.mgf;
  return r;
};
function megBot(p) {
  const uni = MEGAS[p.mega.k].uni;
  return uni ? megFund(p.owner, () => megBot_(p)) : megBot_(p);
}
function megBot_(p) {
  const m = p.mega,
    o = p.owner,
    f = G.f[o],
    pers = RC(o).pers,
    race = MEGAS[m.k].uni && megAll(m.k).length > 1,
    L = megOpts(p).filter(x => !x.why);
  if (!L.length) return;
  const has = k => L.find(x => x.k === k);
  let x = null;
  if (m.f === 0) x = (race && stab(p) > 50 && has('dob')) || (o > 0 && has('soc')) || has('prop');
  else if (m.f === 1) {
    const w = v => {
      const b = MEGV[m.k][v].b;
      if (m.k === 'recolector') return v === 'b' ? (pers === 'cientifico' ? 2 : 0) : 1;
      let s = v === 'a' ? 0.05 : 0;
      for (const k in b)
        s +=
          b[k] *
          ({
            atk: pers === 'agresivo' ? 3 : 1,
            hp: pers === 'agresivo' ? 3 : 1,
            sci: pers === 'cientifico' ? 3 : 1.5,
            trade: pers === 'mercader' ? 2 : 1,
            tax: pers === 'mercader' ? 2 : 1.4,
            stab: 0.01,
            coh: 0.01,
          }[k] || 0.6);
      return s * (0.6 + Math.random() * 0.8);
    };
    if (m.k === 'megaast' && pers !== 'agresivo') x = has('a');
    x = x || L.map(q => [w(q.k), q]).sort((a, b) => b[0] - a[0])[0][1];
  } else x = (race && Math.random() < 0.5 && has('ya')) || has('seg');
  if (x && f.cr > megCost(m.k, m).cr + 80) x.f();
}
function megaStep() {
  if (isTuto()) return;
  megaCalc();
  const hum = megHuman(0);
  for (const f of G.f) if (f.alive && (f.id || !hum)) megSave(f.id);
  if (hum)
    G.events = G.events.filter(e => {
      if (!/^mega_/.test(e.k || '') || e.k === 'mega_late') return true;
      const q = P(e.p);
      return !!(
        q &&
        q.mega &&
        (e.k === 'mega_inv' ? q.owner === e.o && !megCoopWhy(q, true) : q.owner === 0 && (e.k === 'mega_sab' || q.mega.wait))
      );
    });
  for (const p of G.planets) {
    let m = p.mega;
    if (!m || p.owner < 0) continue;
    if (m.f == null) {
      megaInit();
      m = p.mega;
    }
    if (megHeld(p)) continue;
    if (!m.wait && --m.left <= 0) {
      m.left = 0;
      if (m.f >= 3) {
        if (m.ya && Math.random() < 0.25) {
          m.ya = false;
          m.left = m.t = megT(m);
          p.pop *= 0.95;
          if (p.owner === 0) log(`El encendido falla en ${p.name}: hay que repetir la última fase.`, 'r', p.id);
          continue;
        }
        megaDone(p);
        continue;
      }
      m.wait = true;
      m.ya = false;
      if (megHuman(p.owner)) {
        G.events.push({ k: m.f === 1 ? 'mega_2_' + m.k : m.f ? 'mega_3' : 'mega_1', p: p.id });
        log(`${MEGAS[m.k].n}: termina la fase ${m.f + 1} de 4 en ${p.name}.`, 'g', p.id);
      }
    }
    if (m.wait && !megHuman(p.owner)) megBot(p);
    // un amigo te propone construirla juntos
    if (!p.mega) continue;
    const uni = MEGAS[m.k].uni;
    if (hum && uni && p.owner > 0 && !m.ask && !m.ms.length && m.f < 3 && !megCoopWhy(p, true) && Math.random() < 0.12) {
      m.ask = true;
      G.events.push({ k: 'mega_inv', p: p.id, o: p.owner });
    }
    // sabotajes: quien compite, está en guerra contigo o te quiere mal
    if (m.sv || megHeld(p) || (m.sT || 0) > G.turn) continue;
    const race = uni
      ? megAll(m.k)
          .filter(q => q !== p)
          .map(q => q.owner)
      : [];
    if (p.owner === 0 && hum) {
      const foe = metAI().filter(i => !isVas(i) && !allied(0, i) && (race.includes(i) || hostile(0, i) || G.dip[i].op < -20));
      if (foe.length && G.turn > m.t0 + 1 && Math.random() < (uni ? 0.07 : 0.03)) {
        m.sT = G.turn + 8;
        G.events.push({ k: 'mega_sab', p: p.id, o: foe[(Math.random() * foe.length) | 0] });
      }
    } else if (race.some(i => i > 0 || !hum) && Math.random() < 0.04) {
      m.hold = G.turn + 3;
      m.sT = G.turn + 8;
    }
  }
}
// la IA empieza una obra: las suyas en cuanto puede; las únicas, si le sobra dinero, y con más ganas si otro ya ha empezado
function megaAI(o, f, mine, pers) {
  if (techSum(o) < MEGA_REQ) return;
  const busy = mine.some(p => p.mega),
    l = mine.filter(p => p.yard && !p.megaDone && !p.gb && !besieged(p));
  if (!l.length) return;
  const own = () => {
    if (f.cr > 550 && !busy)
      for (const k of ['recolector', 'megaast', 'matriz']) {
        const p = l.find(p => canMega(p, k));
        if (p) return startMega(p, k);
      }
    return false;
  };
  const uni = () => {
    if (techSum(o) < UMEGA_REQ || f.cr < 650 || mine.some(p => p.mega && MEGAS[p.mega.k].uni)) return false;
    const w = { puente: pers === 'mercader' ? 3 : 1, corona: pers === 'agresivo' ? 3 : 2, archivo: pers === 'cientifico' ? 4 : 2 };
    for (const k in w) if (megAll(k).length) w[k] += 3;
    for (const k of ['puente', 'corona', 'archivo']
      .filter(k => !megOwn(k) && !megAll(k).some(q => q.mega.f > 1))
      .sort((a, b) => w[b] - w[a])) {
      const p = l.find(p => canMega(p, k));
      if (p) return startMega(p, k);
    }
    return false;
  };
  if (
    Math.random() < (['puente', 'corona', 'archivo'].some(k => megAll(k).length) ? 0.6 : (f.wx || 0) > 45 ? 0.25 : 0.4) &&
    megFund(o, uni)
  )
    return;
  own();
}
// al conquistar un planeta en obras, el vencedor se la queda con una fase menos
function megaLoot(p, w) {
  const m = p.mega;
  if (!m || m.f == null || w < 0 || G.f[w] == null) return null;
  const M = MEGAS[m.k];
  if (
    M.uni
      ? G.planets.some(q => q !== p && q.owner === w && q.mega && MEGAS[q.mega.k].uni)
      : hasMega(w, m.k) || G.planets.some(q => q !== p && q.owner === w && q.mega && q.mega.k === m.k)
  )
    return null;
  const f = Math.max(0, m.f - (m.wait ? 0 : 1)),
    n = { k: m.k, f, ms: [], t0: G.turn, sp: { cr: 0, ore: 0 } };
  if (f > 1 && m.v) {
    n.v = m.v;
    n.to = m.to;
  }
  n.left = n.t = megT(n);
  if (w === 0 && !isBot(0)) log(`Las obras de ${p.name} son ahora tuyas: ${M.n}.`, 'g', p.id);
  G.events = G.events.filter(e => !(e.p === p.id && /^mega_/.test(e.k || '')));
  return n;
}
/* ---------- obras de otros: sabotear o cooperar ---------- */
const megCoopN = p => Math.round((MEGAS[p.mega.k].cr * 0.3) / 10) * 10;
function megCoopWhy(p, quiet) {
  const m = p.mega,
    o = p.owner,
    d = G.dip[o];
  if (!m || !d) return 'Ya no hay obras';
  if (!d.met) return 'Aún no os conocéis';
  if (d.state !== 'paz') return 'Estáis en guerra';
  if ((m.ms || []).length) return m.ms.includes(0) ? 'Ya sois socios' : 'Ya tienen socio';
  if (m.f > 2) return 'Está casi terminada';
  if (megAll(m.k).some(q => q.owner === 0)) return 'Construyes la misma obra';
  if (!allied(0, o) && d.op < 20) return 'Necesitas 20 de opinión';
  return !quiet && G.f[0].cr < megCoopN(p) ? 'Créditos insuficientes' : '';
}
function megSabWhy(p) {
  const m = p.mega,
    d = G.dip[p.owner];
  if (!m || !d) return 'Ya no hay obras';
  if (isVas(p.owner) || allied(0, p.owner)) return 'Sois aliados';
  if ((m.ms || []).includes(0)) return 'También es tu obra';
  if (megHeld(p)) return 'Las obras ya están paradas';
  if ((G.f[0].msT || 0) > G.turn) return `Espera ${G.f[0].msT - G.turn} turnos`;
  return G.f[0].cr < MEGA_SAB ? 'Créditos insuficientes' : '';
}
// un espía infiltrado en ese imperio ayuda
const megSabP = p => ((G.dip[p.owner].spy || 0) > G.turn ? 0.8 : 0.6);
function megaAct(p, a) {
  if (!p || !p.mega || p.owner <= 0) return false;
  const m = p.mega,
    o = p.owner;
  if (a === 'coop') {
    if (megCoopWhy(p)) return false;
    const n = megCoopN(p);
    G.f[0].cr -= n;
    G.f[o].cr += n;
    m.ms = [0];
    addMem(o, 'Construís juntos una obra enorme', 10, 8);
    log(`Entras como socio en la obra de ${empA(o)}: ${MEGAS[m.k].n}.`, 'g', p.id);
    return true;
  }
  if (a === 'sab') {
    if (megSabWhy(p)) return false;
    G.f[0].cr -= MEGA_SAB;
    G.f[0].msT = G.turn + 6;
    const ok = Math.random() < megSabP(p);
    if (ok) {
      m.hold = G.turn + 5;
      log(`Sabotaje: las obras de ${p.name} se paran 5 turnos.`, 'g', p.id);
    } else log(`El sabotaje en ${p.name} fracasa.`, 'r', p.id);
    if (Math.random() < 0.35) {
      addMem(o, 'Saboteasteis su gran obra', -25, -10);
      log(`${EmpA(o)} ${vb(o, 'descubre', 'descubren')} que fuiste tú: −25 de opinión.`, 'r', p.id);
    }
    return true;
  }
  return false;
}
/* ---------- lista para el Diario ---------- */
function megaSits() {
  const l = [];
  if (!megHuman(0)) return l;
  for (const p of G.planets) {
    const m = p.mega;
    if (!m || m.f == null || p.owner < 0) continue;
    const me = p.owner === 0,
      M = MEGAS[m.k];
    if (!me && !(M.uni && megSeen(p))) continue;
    l.push({
      id: 'meg:' + p.id,
      n: M.n,
      b: MEGA_PH[m.f],
      c: M.col,
      v: megProg(p),
      nx: null,
      r: null,
      mg: 1,
      o: p.owner,
      d: me
        ? m.wait
          ? 'La fase ha terminado: decide cómo sigue.'
          : megHeld(p)
            ? `Obras paradas: ${m.hold - G.turn} t`
            : `Fase ${m.f + 1} de 4 · faltan ${m.left} t`
        : M.d,
      e: M.uni ? 'Solo habrá una en la galaxia: se la queda quien la termine primero.' : M.d,
      s: me ? (m.wait ? 60 : 12) : 8,
      p: p.id,
    });
  }
  return l;
}
/* ---------- sucesos ---------- */
const megEv = c => (c.p && c.p.mega && c.p.owner === 0 && c.p.mega.wait ? c.p : null),
  megN = c => (c.p && c.p.mega ? MEGAS[c.p.mega.k].n : 'Megaproyecto');
const megO = (k, l) => ({
  l,
  h: c => {
    const x = megEv(c) && megOpts(c.p).find(q => q.k === k);
    return x ? x.h + (x.why ? ' · ' + x.why : '') : '';
  },
  ok: c => {
    const x = megEv(c) && megOpts(c.p).find(q => q.k === k);
    return !!x && !x.why;
  },
  f: c =>
    megOpts(c.p)
      .find(q => q.k === k)
      .f(),
});
const megStop = {
  l: 'Parar las obras por ahora',
  h: 'Podrás seguir desde el planeta o desde el Diario',
  f: () => 'Las grúas se quedan quietas, apuntando a ninguna parte.',
};
Object.assign(EV, {
  mega_1: {
    meg: 1,
    t: c => `${megN(c)}: los cimientos están listos`,
    d: 'Desde la superficie ya se ve a simple vista: una estrella nueva que no parpadea. Los capataces quieren saber quién levantará el resto.',
    o: [megO('prop', 'Con tus propios ingenieros'), megO('dob', 'Turnos dobles'), megO('soc', 'Buscar un socio'), megStop],
  },
  mega_3: {
    meg: 1,
    t: c => `${megN(c)}: solo falta encenderlo`,
    d: 'Todas las piezas están en su sitio. La ingeniera jefe pide diez días más. Los periodistas ya han reservado sitio.',
    o: [megO('seg', 'Hacer todas las pruebas'), megO('ya', 'Encenderlo ya'), megO('gala', 'Inaugurarlo ante toda la galaxia'), megStop],
  },
  mega_sab: {
    meg: 1,
    t: 'Luces en la obra',
    d: c =>
      `Alguien ha entrado de noche en las obras de ${c.p ? c.p.name : '…'}. Los guardias han encontrado una herramienta que no es vuestra, y la marca es de ${empA(c.o)}.`,
    o: [
      {
        l: 'Reforzar la guardia',
        h: '−120 créditos · no hay daños y no volverá a pasar en esta obra',
        ok: c => G.f[0].cr >= 120 && !!c.p?.mega,
        f: c => {
          G.f[0].cr -= 120;
          c.p.mega.sv = true;
          return 'Desde esa noche, hasta las sombras enseñan el pase.';
        },
      },
      {
        l: 'Repararlo en silencio',
        h: 'Las obras se paran 3 turnos',
        f: c => {
          if (c.p?.mega) c.p.mega.hold = G.turn + 4;
          return 'Nadie cuenta nada. Todo el mundo lo sabe.';
        },
      },
      {
        l: 'Acusarlos ante la galaxia',
        h: 'Las obras se paran 3 turnos · −15 de su opinión · +5 con los demás · +25 de cohesión',
        f: c => {
          if (c.p?.mega) c.p.mega.hold = G.turn + 4;
          for (const i of metAI()) opAdd(i, i === c.o ? -15 : 5);
          G.f[0].coh = (G.f[0].coh || 0) + 25;
          return 'Enseñas la herramienta en directo. Al otro lado, alguien apaga la pantalla.';
        },
      },
    ],
  },
  mega_inv: {
    meg: 1,
    art: 'dip',
    t: c => `${megN(c)}: una obra a medias`,
    d: c =>
      `${EmpA(c.o)} ${vb(c.o, 'ha', 'han')} empezado algo más grande que su propio presupuesto. Os ofrecen una parte: un tercio de la ventaja, y vuestro nombre en la placa.`,
    o: [
      {
        l: 'Entrar como socio',
        h: c => (c.p?.mega ? `−${megCoopN(c.p)} créditos · +10 de opinión · un tercio de la ventaja` : ''),
        ok: c => !!c.p?.mega && !megCoopWhy(c.p),
        f: c => {
          megaAct(c.p, 'coop');
          return 'La placa tiene dos nombres. El vuestro está escrito casi bien.';
        },
      },
      { l: 'Desearles suerte', h: 'Sin cambios', f: () => 'Agradecen el gesto. Se nota que esperaban otra cosa.' },
    ],
  },
  mega_late: {
    meg: 1,
    t: 'Se os han adelantado',
    d: c =>
      `${MEGAS[c.e.mk]?.n || 'Megaproyecto'}: otro la ha terminado antes. En vuestra obra se ha hecho el silencio, y miles de personas miran una estructura que ya no será lo que iba a ser.`,
    o: [
      {
        l: 'Desmontarla',
        h: c => `+${c.e.cr} créditos · +${c.e.ore} de mineral`,
        f: c => {
          G.f[0].cr += c.e.cr;
          if (c.p && c.p.owner === 0) c.p.ore += c.e.ore;
          return 'Pieza a pieza, la obra vuelve a ser almacén.';
        },
      },
      {
        l: 'Convertirla en monumento',
        h: '+8 de estabilidad en el planeta para siempre · +60 de cohesión',
        f: c => {
          if (c.p) (c.p.tm = c.p.tm || []).push({ s: 8, t: 99999 });
          G.f[0].coh = (G.f[0].coh || 0) + 60;
          return 'Los niños suben a jugar a lo que quedó a medias. Es el sitio favorito de la ciudad.';
        },
      },
    ],
  },
});
{
  const D = {
    matriz: 'El armazón ya oye cosas: radios viejas, motores lejanos, alguien que canta. Falta decidir qué hará con ellas.',
    megaast: 'La grada está en pie y cabe una ciudad dentro. Hay dos juegos de planos sobre la mesa.',
    recolector: 'Los brazos están abiertos y vacíos. Cada espejo costará lo mismo; lo que cambia es adónde va la luz.',
    puente: 'Las dos agujas ya vibran si acercas la mano. Un puente necesita otra orilla: hay que elegir cuál.',
    corona: 'El anillo rodea la estrella y proyecta una sombra fina sobre vuestros mundos. Toda esa luz tiene que ir a algún sitio.',
    archivo: 'Las primeras plantas ya huelen a papel, aunque no hay papel. La pregunta es quién podrá entrar.',
  };
  for (const k in D)
    EV['mega_2_' + k] = {
      meg: 1,
      t: c => `${megN(c)}: para qué servirá`,
      d: D[k],
      o: [megO('a', MEGV[k].a.n), megO('b', MEGV[k].b.n), megStop],
    };
}

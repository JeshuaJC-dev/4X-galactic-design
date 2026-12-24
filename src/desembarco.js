/* ---------- desembarco jugable: reglas ---------- combate por turnos al invadir un planeta. Sin gráficos ni azar: el daño se ve antes de atacar.
 Solo cuando ataca el jugador y él lo elige; si no, el combate terrestre sigue en stepGround. La vida de cada unidad es fuerza real (p.gb.str, p.gar·GAR_FORT)
 y se apunta en el planeta tras cada turno: si se cierra a medias, sigue en automático desde ahí.
 D {seed,type,t:turno,fase:'zona'|'juego'|'fin',c:[terreno por casilla],ob:{man,esc,bat}{h:casilla,o:dueño},tg:casilla marcada por los cañones,u:[unidades],res:refuerzos,orb:bombardeos,A0,D0,win}
 unidades legendarias: col (Titán: lento y durísimo, rompe coberturas, escudo y mando) y cae (Viltrumitas: vuelan sobre cortados y enemigos)
 unidad {id,o:0 jugador|1 defensa,k:tipo,hp,mx,h:casilla,mv:ya movió,at:ya atacó,g:guardia del mando}. Cada acción devuelve la lista de hechos que el visor reproduce. */
const DW = 13,
  DH = 9,
  DTURN = 8,
  DDEF = 1.4,
  DUN = {
    inf: { n: 'Infantería', mv: 3, r: 1, m: 1, at: 0.4, w: 1 },
    bli: { n: 'Blindados', mv: 4, r: 2, m: 1, at: 0.44, w: 1.15 },
    art: { n: 'Artillería', mv: 2, r: 4, m: 2, at: 0.46, w: 0.75 },
    col: { n: 'Titán', mv: 2, r: 2, m: 1, at: 0.47, w: 1, x: 1, d: 'Aplasta coberturas, escudos y mandos. Lento.' },
    cae: {
      n: 'Viltrumitas',
      mv: 5,
      r: 1,
      m: 1,
      at: 0.48,
      w: 1,
      x: 1,
      fly: 1,
      d: 'Vuelan sobre todo y nadie les devuelve el golpe. No toman objetivos.',
    },
  },
  DNT = { art: 1, cae: 1 };
const DVS = {
  inf: { inf: 1, bli: 0.8, art: 1.35, col: 0.5, cae: 0.7 },
  bli: { inf: 1.15, bli: 1, art: 1.3, col: 0.65, cae: 0.6 },
  art: { inf: 1.1, bli: 0.9, art: 1, col: 0.85, cae: 0.55 },
  col: { inf: 1.2, bli: 1.25, art: 1.4, col: 1, cae: 0.7 },
  cae: { inf: 1.1, bli: 1.15, art: 1.4, col: 1.1, cae: 1 },
};
// terrenos: 0 llano, 1 cobertura, 2 altura, 3 paso cortado, 4 edificios
const DCOV = { 1: 0.68, 4: 0.6 },
  DOBJ = { man: 'Centro de mando', esc: 'Generador del escudo', bat: 'Cañones' };
const dxy = h => [h % DW, (h / DW) | 0],
  dhx = (x, y) => (x < 0 || y < 0 || x >= DW || y >= DH ? -1 : y * DW + x);
const dcube = h => {
    const [x, y] = dxy(h),
      q = x - (y - (y & 1)) / 2;
    return [q, y];
  },
  ddist = (a, b) => {
    const [q, r] = dcube(a),
      [s, t] = dcube(b),
      x = q - s,
      z = r - t;
    return Math.max(Math.abs(x), Math.abs(z), Math.abs(x + z));
  };
const DNB = Array.from({ length: DW * DH }, (_, h) => {
  const [x, y] = dxy(h),
    k = y & 1;
  return [
    [1, 0],
    [k, -1],
    [k - 1, -1],
    [-1, 0],
    [k - 1, 1],
    [k, 1],
  ]
    .map(([a, b]) => dhx(x + a, y + b))
    .filter(i => i >= 0);
});
const dRnd = s => {
  let q = ((s >>> 0) % 2147483646) + 1;
  return () => (q = (q * 48271) % 2147483647) / 2147483647;
};
const dAt = (D, h) => D.u.find(u => u.h === h && u.hp > 0) || null,
  dLive = (D, o) => D.u.filter(u => u.o === o && u.hp > 0),
  dSum = (D, o) => dLive(D, o).reduce((a, u) => a + u.hp, 0) + (o ? D.res : 0);
// zonas de aterrizaje: la playa es segura; en los flancos se cae más cerca, pero la defensa antiaérea se lleva un 15 %
const dZone = h => {
  const [x, y] = dxy(h);
  return x <= 1 ? 1 : x >= 3 && x <= 5 && (y === 0 || y === DH - 1) ? 2 : 0;
};
/* ---------- terreno ---------- */
function dMap(seed) {
  for (let n = 0; n < 40; n++) {
    const r = dRnd(seed * 7 + n * 991),
      c = Array(DW * DH).fill(0),
      up = r() < 0.5,
      man = dhx(11, 4),
      esc = dhx(9, up ? 1 : 7),
      bat = dhx(7 + (r() < 0.5 ? 1 : 0), up ? 6 : 2),
      ob = [man, esc, bat];
    const blob = (k, x0, x1, m, t) => {
      let h = dhx(x0 + ((r() * (x1 - x0 + 1)) | 0), (r() * DH) | 0);
      for (let i = 0; i < m; i++) {
        if (!ob.includes(h) && !dZone(h)) c[h] = t;
        const q = DNB[h];
        h = q[(r() * q.length) | 0];
      }
    };
    blob(0, 4, 7, 5, 3);
    blob(0, 3, 6, 4, 3);
    for (let i = 0; i < 3; i++) blob(0, 2, 8, 3, 2);
    for (let i = 0; i < 6; i++) blob(0, 2, 9, 2, 1);
    for (let h = 0; h < c.length; h++) {
      const d = ddist(h, man);
      if (d && d <= 2 && !ob.includes(h)) c[h] = d === 1 ? (r() < 0.62 ? 4 : 0) : r() < 0.5 ? 4 : 0;
    }
    // todo debe poder alcanzarse desde la playa, y sin rodeos enormes
    const f = dFlow(c, dhx(0, 4));
    if (ob.every(h => f[h] <= 16) && c.filter(x => x === 3).length >= 5)
      return { c, ob: { man: { h: man, o: 1 }, esc: { h: esc, o: 1 }, bat: { h: bat, o: 1 } } };
  }
  return { c: Array(DW * DH).fill(0), ob: { man: { h: dhx(11, 4), o: 1 }, esc: { h: dhx(9, 1), o: 1 }, bat: { h: dhx(7, 6), o: 1 } } };
}
function dFlow(c, from, fly) {
  const f = Array(c.length).fill(99),
    q = [from];
  f[from] = 0;
  while (q.length) {
    const h = q.shift();
    for (const i of DNB[h])
      if ((fly || c[i] !== 3) && f[i] > f[h] + 1) {
        f[i] = f[h] + 1;
        q.push(i);
      }
  }
  return f;
}
/* ---------- preparación ---------- */
// tropas: str y gar son fuerzas ya comparables; n transportes y w naves de guerra en órbita
function dNew({ seed, type, str, gar, n, w, leg = [], dleg }) {
  const { c, ob } = dMap(seed),
    D = {
      seed,
      type,
      t: 1,
      fase: 'zona',
      c,
      ob,
      tg: null,
      u: [],
      res: 0,
      orb: Math.min(3, Math.ceil((w || 0) / 2)),
      A0: str + leg.reduce((a, l) => a + l.f, 0),
      D0: gar,
      win: null,
      nid: 1,
    };
  const mk = (o, ks, tot, hs) => {
    const s = ks.reduce((a, k) => a + DUN[k].w, 0);
    ks.forEach((k, i) =>
      D.u.push({ id: D.nid++, o, k, hp: (tot * DUN[k].w) / s, mx: (tot * DUN[k].w) / s, h: hs[i], mv: false, at: false }),
    );
  };
  const nA = n ? Math.max(3, Math.min(6, n + 1)) : 0,
    A = ['inf', 'bli', 'inf', 'art', 'bli', 'inf'].slice(0, nA),
    free = [dhx(1, 4), dhx(1, 3), dhx(1, 5), dhx(0, 4), dhx(1, 2), dhx(1, 6), dhx(0, 3), dhx(0, 5)];
  if (nA) mk(0, A, str, free);
  leg.forEach((l, i) => {
    const u = { id: D.nid++, o: 0, k: l.k, hp: l.f, mx: l.f, h: free[nA + i], mv: false, at: false, lg: l.id };
    D.u.push(u);
  });
  // la guardia del mando no se mueve; el resto cubre los otros dos objetivos y el centro
  const nD = Math.max(4, Math.min(7, 3 + Math.round((gar / Math.max(1, D.A0)) * 3))),
    B = ['inf', 'inf', 'inf', 'bli', 'art', 'inf', 'bli'].slice(0, nD),
    near = (h, k) => {
      const l = c
        .map((_, i) => i)
        .filter(i => c[i] !== 3 && !D.u.some(u => u.h === i) && !used.has(i) && !Object.values(ob).some(x => x.h === i && i !== h));
      l.sort((a, b) => ddist(a, h) - ddist(b, h) || (c[b] in DCOV) - (c[a] in DCOV) || a - b);
      const q = l[k || 0];
      used.add(q);
      return q;
    },
    used = new Set();
  D.res = gar * 0.14;
  const hs = [ob.man.h, near(ob.esc.h), near(ob.bat.h), near(dhx(8, 4)), near(dhx(10, 4)), near(dhx(7, 4)), near(dhx(9, 4))];
  used.add(ob.man.h);
  const fL = dleg ? (gar - D.res) * 0.286 : 0;
  mk(1, B, gar - D.res - fL, hs);
  if (fL) D.u.push({ id: D.nid++, o: 1, k: dleg, hp: fL, mx: fL, h: near(dhx(9, 4)), mv: false, at: false });
  for (const u of D.u) if (u.o && Object.values(ob).some(x => x.h === u.h)) u.an = u.h;
  /* quien empieza en un objetivo se resiste a dejarlo */ D.u.find(u => u.o === 1).g = 1;
  return D;
}
// cambia de sitio una unidad antes de aterrizar
function dPlace(D, id, h) {
  const u = D.u.find(x => x.id === id);
  if (D.fase !== 'zona' || !u || u.o || !dZone(h) || D.c[h] === 3) return false;
  const o = dAt(D, h);
  if (o) o.h = u.h;
  u.h = h;
  return true;
}
function dStart(D) {
  if (D.fase !== 'zona') return [];
  const ev = [];
  D.fase = 'juego';
  for (const u of dLive(D, 0)) {
    const f = dZone(u.h) === 2 ? u.hp * 0.15 : 0;
    u.hp -= f;
    ev.push({ k: 'baja', u: u.id, h: u.h, d: f });
  }
  dMark(D, ev);
  return ev;
}
/* ---------- movimiento y ataque ---------- */
// casillas a las que puede ir: {casilla: casilla anterior}; se cruza a los propios pero no se para encima
function dReach(D, u) {
  const P = { [u.h]: -1 },
    d = { [u.h]: 0 },
    q = [u.h],
    R = {};
  if (u.mv || u.at) return R;
  while (q.length) {
    const h = q.shift();
    if (d[h] >= DUN[u.k].mv) continue;
    for (const i of DNB[h]) {
      const fl = DUN[u.k].fly;
      if (i in d || (D.c[i] === 3 && !fl)) continue;
      const x = dAt(D, i);
      if (x && x.o !== u.o && !fl) continue;
      d[i] = d[h] + 1;
      P[i] = h;
      q.push(i);
      if (!x && D.c[i] !== 3) R[i] = P;
    }
  }
  return R;
}
const dPath = (P, h) => {
  const l = [];
  while (h >= 0) {
    l.unshift(h);
    h = P[h];
  }
  return l;
};
const dShield = (D, h) => D.ob.esc.o === 1 && (ddist(h, D.ob.man.h) <= 2 || ddist(h, D.ob.esc.h) <= 1);
const dIn = (k, a, b) => {
  const d = ddist(a, b);
  return d <= DUN[k].r && d >= DUN[k].m;
};
// daño de a (con hp de vida, desde la casilla h) a b
function dDmg(D, a, b, h = a.h, hp = a.hp) {
  let m = DUN[a.k].at * DVS[a.k][b.k] * (a.o ? DDEF : 1);
  if (D.c[h] === 2) m *= 1.2;
  const c = DCOV[D.c[b.h]],
    br = a.k === 'col';
  if (c && b.k !== 'bli' && b.k !== 'col' && a.k !== 'art' && !br) m *= c;
  if (b.o === 1 && !br && dShield(D, b.h)) m *= 0.8;
  if (b.g) m *= br ? 0.85 : 0.65;
  return Math.min(b.hp, hp * m);
}
// previsión de un ataque: lo que quita y lo que devuelve quien sobrevive
function dPrev(D, a, b, h = a.h) {
  const d = dDmg(D, a, b, h),
    l = b.hp - d;
  const back =
    l > 0.01 && b.k !== 'art' && (a.k !== 'cae' || b.k === 'cae') && dIn(b.k, b.h, h)
      ? Math.min(a.hp, dDmg(D, { ...b, hp: l }, { ...a, h }) * 0.6)
      : 0;
  return { d, b: back, kill: l <= 0.01 };
}
const dTargets = (D, u, h = u.h) => (u.at ? [] : dLive(D, 1 - u.o).filter(x => dIn(u.k, h, x.h)));
function dMove(D, id, h) {
  const u = D.u.find(x => x.id === id);
  if (D.fase !== 'juego' || !u || u.hp <= 0) return [];
  const R = dReach(D, u);
  if (!(h in R)) return [];
  const ev = [{ k: 'mv', u: id, p: dPath(R[h], h) }];
  u.h = h;
  u.mv = true;
  dTake(D, u, ev);
  dEnd(D, ev);
  return ev;
}
// ocupar un objetivo: ni la artillería ni los Viltrumitas pueden
function dTake(D, u, ev) {
  if (DNT[u.k]) return;
  for (const k in D.ob) {
    const o = D.ob[k];
    if (o.h === u.h && o.o !== u.o) {
      o.o = u.o;
      ev.push({ k: 'cap', ob: k, o: u.o, u: u.id });
      if (k === 'bat') {
        D.tg = null;
        dMark(D, ev);
      }
    }
  }
}
function dKill(D, u, ev) {
  if (u.hp <= 0.01) {
    u.hp = 0;
    ev.push({ k: 'die', u: u.id, h: u.h });
  }
}
function dAttack(D, id, to) {
  const a = D.u.find(x => x.id === id),
    b = D.u.find(x => x.id === to);
  if (D.fase !== 'juego' || !a || !b || a.hp <= 0 || b.hp <= 0 || a.o === b.o || a.at || !dIn(a.k, a.h, b.h)) return [];
  const p = dPrev(D, a, b),
    ev = [{ k: 'at', a: id, b: to, d: p.d, r: p.b, h: a.h, to: b.h }];
  b.hp -= p.d;
  a.hp -= p.b;
  a.at = a.mv = true;
  dKill(D, b, ev);
  dKill(D, a, ev);
  dEnd(D, ev);
  return ev;
}
/* ---------- bombardeo desde la órbita y cañones ---------- */
const dBombWhy = (D, h) =>
  D.fase !== 'juego'
    ? 'No disponible'
    : !D.orb
      ? 'Sin bombardeos'
      : D.bt === D.t
        ? 'Uno por turno'
        : h != null && dShield(D, h)
          ? 'Protegido por el escudo'
          : '';
function dBlast(D, h, f, only, ev) {
  const hit = [];
  for (const u of [...D.u])
    if (u.hp > 0 && (only == null || u.o === only)) {
      const d = ddist(u.h, h);
      if (d > 1) continue;
      const x = Math.min(u.hp, f * (d ? 0.5 : 1) * (DCOV[D.c[u.h]] && d ? 0.8 : 1));
      u.hp -= x;
      hit.push({ u: u.id, d: x });
    }
  ev[ev.length - 1].hit = hit;
  for (const q of hit)
    dKill(
      D,
      D.u.find(u => u.id === q.u),
      ev,
    );
}
function dBomb(D, h) {
  if (dBombWhy(D, h)) return [];
  D.orb--;
  D.bt = D.t;
  const ev = [{ k: 'orb', h }];
  dBlast(D, h, D.D0 * 0.11, null, ev);
  dEnd(D, ev);
  return ev;
}
// los cañones eligen casilla al empezar tu turno y disparan al acabarlo: contra ti o, si los tomas, contra ellos
function dMark(D, ev) {
  const o = D.ob.bat.o,
    l = dLive(D, 1 - o);
  if (!l.length) {
    D.tg = null;
    return;
  }
  const v = h =>
    l.reduce((a, u) => {
      const d = ddist(u.h, h);
      return a + (d > 1 ? 0 : u.hp * (d ? 0.4 : 1));
    }, 0);
  D.tg = l.map(u => u.h).sort((a, b) => v(b) - v(a) || a - b)[0];
  ev.push({ k: 'mark', h: D.tg, o });
}
function dFire(D, o, ev) {
  if (D.tg == null || D.ob.bat.o !== o || D.fase === 'fin') return;
  ev.push({ k: 'bat', h: D.tg, o });
  dBlast(D, D.tg, (o ? D.A0 : D.D0) * 0.09, 1 - o, ev);
  D.tg = null;
  dEnd(D, ev);
}
/* ---------- final ---------- */
function dEnd(D, ev) {
  if (D.fase !== 'juego') return;
  const w = D.ob.man.o === 0 || dSum(D, 1) <= 0.01 ? 0 : dLive(D, 0).length ? null : 1;
  if (w == null) return;
  D.fase = 'fin';
  D.win = w === 0;
  ev.push({ k: 'fin', win: D.win });
}
/* ---------- IA: sirve para la defensa y, en las pruebas, para jugar por el jugador ---------- */
function dAI(D, o) {
  const ev = [],
    man = D.ob.man.h,
    order = dLive(D, o).sort((a, b) => (a.k === 'art' ? -1 : 0) - (b.k === 'art' ? -1 : 0) || a.id - b.id);
  for (const u of order) {
    if (u.hp <= 0 || D.fase !== 'juego') continue;
    const foes = dLive(D, 1 - o);
    if (!foes.length) break;
    const R = u.g ? {} : dReach(D, u),
      hs = [u.h, ...Object.keys(R).map(Number)];
    const near = Math.min(...foes.map(f => ddist(f.h, u.h))),
      wake = o === 0 || D.t >= 3 || near <= 6,
      goals =
        o === 0
          ? [D.ob.man, D.ob.esc, D.ob.bat].filter(x => x.o === 1).map(x => x.h)
          : [
              ...Object.values(D.ob)
                .filter(x => x.o === 0)
                .map(x => x.h),
              ...foes.map(f => f.h),
            ];
    const flow = dFlow(
      D.c,
      o === 0
        ? D.t > 4 || u.id % 2 || D.ob.esc.o === 0
          ? man
          : (goals.sort((a, b) => ddist(a, u.h) - ddist(b, u.h))[0] ?? man)
        : goals.sort((a, b) => ddist(a, u.h) - ddist(b, u.h))[0],
      DUN[u.k].fly,
    );
    let best = null,
      bv = -1e9;
    for (const h of hs) {
      let s = (DCOV[D.c[h]] && u.k !== 'bli' && u.k !== 'col' ? 0.05 : 0) + (D.c[h] === 2 ? 0.03 : 0);
      const ob = Object.keys(D.ob).find(k => D.ob[k].h === h);
      if (ob && D.ob[ob].o !== o && !DNT[u.k]) s += ob === 'man' ? 99 : 0.5;
      if (D.tg != null && D.ob.bat.o !== o && ddist(D.tg, h) <= 1)
        s -= (((ddist(D.tg, h) ? 0.045 : 0.09) * (o ? D.D0 : D.A0)) / u.mx) * 0.9;
      s -= flow[h] * (o === 0 ? 0.055 : wake ? 0.03 : 0);
      if (o === 1 && !wake && h !== u.h) s -= 1;
      if (u.an != null && h !== u.an) s -= 0.22;
      if (u.k === 'art') s -= foes.some(f => ddist(f.h, h) <= 2) ? 0.25 : 0;
      let t = null,
        tv = 0;
      for (const x of foes)
        if (dIn(u.k, h, x.h)) {
          const p = dPrev(D, u, x, h),
            v = (p.d - p.b * (o ? 0.9 : 0.8)) / u.mx + (p.kill ? 0.35 : 0) + (x.g ? 0.05 : 0);
          if (v > tv) {
            tv = v;
            t = x;
          }
        }
      s += tv;
      if (s > bv) {
        bv = s;
        best = { h, t };
      }
    }
    if (best.h !== u.h) ev.push(...dMove(D, u.id, best.h));
    if (best.t && best.t.hp > 0 && D.fase === 'juego') ev.push(...dAttack(D, u.id, best.t.id));
  }
  return ev;
}
/* ---------- fin del turno del jugador: disparan los cañones, juega la defensa, llegan refuerzos ---------- */
function dTurn(D) {
  if (D.fase !== 'juego') return [];
  const ev = [];
  dFire(D, 1, ev);
  dFire(D, 0, ev);
  if (D.fase === 'fin') return ev;
  for (const u of D.u) if (u.o === 1) u.mv = u.at = false;
  ev.push(...dAI(D, 1));
  if (D.fase === 'fin') return ev;
  if (D.t === 3 && D.res > 0) {
    const l = [D.ob.man.h, ...DNB[D.ob.man.h], ...DNB[D.ob.man.h].flatMap(h => DNB[h])].find(h => D.c[h] !== 3 && !dAt(D, h));
    if (l != null) {
      const u = { id: D.nid++, o: 1, k: 'inf', hp: D.res, mx: D.res, h: l, mv: false, at: false };
      D.res = 0;
      D.u.push(u);
      ev.push({ k: 'ref', u: u.id, h: l });
    }
  }
  D.t++;
  for (const u of D.u) u.mv = u.at = false;
  if (D.t > DTURN) {
    D.t = DTURN;
    D.fase = 'fin';
    D.win = null;
    ev.push({ k: 'fin', win: null });
    return ev;
  }
  ev.push({ k: 'turno', t: D.t });
  dMark(D, ev);
  return ev;
}
/* ---------- unión con la partida ---------- */
let DES = null;
const desOn = () => !!G && !isTuto() && !isBot(0);
// motivo por el que no se puede dirigir el desembarco ('' si se puede): mismas condiciones que el automático, y solo al llegar
const desWhy = p => (!desOn() ? 'No disponible' : p.gb ? 'gb' : landWhy(p, 0));
// prepara el combate sin gastar nada todavía; las tropas bajan de verdad con desGo
function desNew(p) {
  if (desWhy(p)) return null;
  if (p.gar == null) p.gar = garMax(p);
  const n = troopsAt(p, 0).length,
    w = G.ships.filter(s => s.at === p.id && s.owner === 0 && T[s.type].atk > 0).length;
  DES = {
    p: p.id,
    D: dNew({
      seed: G.opt.seed ? (corpH(G.opt.seed + '|des|' + p.id + '|' + G.turn) * 2147483000) | 0 : G.turn * 97 + p.id,
      type: p.ptype,
      str: n * armyStr(0),
      gar: Math.max(1, p.gar * GAR_FORT),
      n,
      w,
      leg: legAt(p, 0).map(s => ({ k: LEGT[s.type].k, f: legStr(s), id: s.id })),
      dleg: p.leg && LEGT[p.leg].k,
    }),
  };
  return DES;
}
function desGo() {
  const p = DES && P(DES.p);
  if (!p || desWhy(p) || !landTroops(p, 0)) return null;
  const ev = dStart(DES.D);
  desSync();
  return ev;
}
// apunta en el planeta cómo va el combate y, si ha terminado, lo resuelve igual que el automático
function desSync() {
  if (!DES) return null;
  const p = P(DES.p),
    D = DES.D;
  if (!p.gb || p.gb.o !== 0) {
    return null;
  }
  p.gb.str = p.gb.s0 = dSum(D, 0);
  p.gar = dSum(D, 1) / GAR_FORT;
  for (const e of p.gb.leg || []) {
    const u = D.u.find(u => u.lg === e.s.id);
    if (u) e.q = u.hp / u.mx;
  }
  if (D.fase !== 'fin' || DES.ok) return null;
  DES.ok = 1;
  p.pop = Math.max(5, p.pop * 0.96);
  p.gb.r = 1;
  if (D.win === true) {
    groundWin(p);
    return 'win';
  }
  if (D.win === false) {
    p.gb.str = 0;
    groundLose(p);
    return 'lose';
  }
  log(
    `Tus tropas siguen combatiendo en ${p.name}: fuerza ${Math.round(p.gb.str)} contra una guarnición de ${Math.round(p.gar)}.`,
    '',
    p.id,
  );
  return 'sigue';
}
function desClose() {
  if (DES && DES.D.fase !== 'zona') desSync();
  DES = null;
}
/* ---------- legendarias de los rivales ---------- si el jugador no despertó a los Titanes o no reclutó a los Viltrumitas, el rival más fuerte acaba quedándoselos y guardan su capital */
function legStep() {
  if (!desOn() || G.opt.legend === 'off') return;
  const ch = (G.chains = G.chains || { active: null, done: {} });
  G.legT = G.legT || {};
  for (const [k, c] of [
    ['tit', 'aot'],
    ['vil', 'viltrum'],
  ]) {
    if (G.legT[k] != null) continue;
    if (G.ships.some(s => s.owner === 0 && s.type === k)) {
      G.legT[k] = 0;
      continue;
    }
    if (G.turn < 70 || (ch.active && ch.active.k === c) || Math.random() > (ch.done[c] ? 0.05 : G.turn >= 95 ? 0.04 : 0)) continue;
    const r = ranking().find(x => x.o > 0 && !isVas(x.o) && !G.planets.some(p => p.owner === x.o && p.leg));
    if (!r) continue;
    const p = G.planets.filter(p => p.owner === r.o && p.pop >= 25 && !p.gb).sort((a, b) => b.pop - a.pop)[0];
    if (!p) continue;
    G.legT[k] = r.o;
    ch.done[c] = 1;
    p.gar = garOf(p) * 1.4;
    p.leg = k;
    if (G.dip[r.o] && G.dip[r.o].met) {
      const t =
        k === 'tit'
          ? `Los Titanes despiertan al servicio de ${empA(r.o)} y guardan ${p.name}.`
          : `Los Viltrumitas pactan con ${empA(r.o)} y guardan ${p.name}.`;
      log(t, 'r', p.id);
      moment(t, 'r');
    }
  }
}

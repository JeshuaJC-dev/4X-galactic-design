// Guion de la batalla: convierte el informe ronda a ronda en momentos concretos. Sin gráficos, para poder probarlo con node.
export function guion(data, { cap = 22 } = {}) {
  const R = data.rounds.length,
    D = R > 8 ? 2.7 : R > 5 ? 3.1 : R > 2 ? 3.8 : 5,
    T0 = 2.8,
    end = T0 + R * D + 1.4;
  let q = (data.seed * 16807 + 11) % 2147483647;
  const rnd = () => (q = (q * 48271) % 2147483647) / 2147483647;
  const units = [],
    ev = [],
    n0 = {},
    own = data.sides.find(s => s.o === data.planet.owner),
    warpT = own ? 1 - own.team : 1;
  const tt = [0, 1].map(t =>
    data.sides.filter(s => s.team === t).reduce((a, s) => a + Object.values(s.ships).reduce((x, y) => x + y, 0), 0),
  );
  for (const s of data.sides) {
    n0[s.o] = 0;
    for (const type in s.ships) {
      const n = s.ships[type];
      if (!(n > 0)) continue;
      n0[s.o] += n;
      const k = tt[s.team] > cap ? cap / tt[s.team] : 1,
        m = Math.max(1, Math.min(n, Math.round(n * k))),
        mine = Array.from({ length: m }, () => ({ o: s.o, team: s.team, type, warp: s.team === warpT, die: null }));
      units.push(...mine);
      let dead = 0,
        shown = 0;
      data.rounds.forEach((r, i) => {
        const c = Math.min(n - dead, (r.kt?.[s.o] || {})[type] || 0);
        for (let j = 0; j < c; j++) {
          const t = T0 + i * D + D * (0.3 + (0.62 * (j + 0.2 + rnd() * 0.6)) / c);
          dead++;
          ev.push({ t, o: s.o });
          const want = dead >= n ? m : Math.min(m - 1, Math.round((m * dead) / n));
          if (want > shown) mine[shown++].die = t;
        }
      });
    }
  }
  ev.sort((a, b) => a.t - b.t);
  const def0 = own ? own.def || 0 : 0,
    hits = [];
  let dl = 0;
  const defR = data.rounds.map((r, i) => {
    const n = own ? (r.def || {})[own.o] || 0 : 0;
    for (let j = 0; j < Math.min(3, n); j++) hits.push(T0 + i * D + D * (0.25 + (0.7 * (j + rnd() * 0.7)) / Math.min(3, n)));
    return (dl += n);
  });
  hits.sort((a, b) => a - b);
  const ph = t => Math.max(0, Math.min(R, (t - T0) / D)),
    hfAt = (o, t) => {
      const x = ph(t),
        i = Math.floor(x),
        a = i <= 0 ? 1 : val(o, i - 1),
        b = val(o, Math.min(R - 1, i));
      return n0[o] ? a + (b - a) * (x >= R ? 1 : x - i) : 0;
    };
  const val = (o, i) => {
    const h = data.rounds[i]?.hf?.[o];
    if (h != null) return h;
    let l = 0;
    for (let j = 0; j <= i; j++) for (const k in data.rounds[j]?.kt?.[o] || {}) l += data.rounds[j].kt[o][k];
    return Math.max(0, 1 - l / Math.max(1, n0[o]));
  };
  const defAt = t => {
    const x = ph(t),
      i = Math.floor(x),
      a = i <= 0 ? 0 : defR[i - 1],
      b = defR[Math.min(R - 1, i)] || 0;
    return Math.max(0, Math.round(def0 - (a + (b - a) * (x >= R ? 1 : x - i))));
  };
  const alive = t => {
    const a = { ...n0 };
    for (const e of ev) if (e.t <= t) a[e.o]--;
    return a;
  };
  return {
    R,
    D,
    T0,
    end,
    units,
    hits,
    def0,
    defAt,
    total: tt[0] + tt[1],
    // desgaste visible de quien sobrevive: casco perdido repartido entre las naves que siguen en pie
    wear(o, t) {
      const a = alive(t)[o];
      return a > 0 && n0[o] ? Math.max(0, Math.min(0.55, 1 - (hfAt(o, t) * n0[o]) / a)) : 0;
    },
    at(t) {
      return {
        r: t < T0 ? 0 : Math.min(R, Math.floor((t - T0) / D) + 1),
        R,
        alive: alive(t),
        hf: Object.fromEntries(data.sides.map(s => [s.o, hfAt(s.o, t)])),
        def: defAt(t),
      };
    },
  };
}

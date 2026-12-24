function upgradeDiff(s) {
  const lv = s.lv;
  if (!lv) return 0;
  const o = s.owner;
  return (
    Math.max(0, TL(o, 'fis') - (lv.fis || 0)) +
    Math.max(0, TL(o, 'ing') - (lv.ing || 0)) +
    (dsOld(s) && dsgReqOk(o, tplOf(o, s.ds.tid)) ? 1 : 0)
  );
}
function upgradeCost(s, p) {
  const d = upgradeDiff(s);
  if (!d) return null;
  const pl = p || (s.at != null ? P(s.at) : null),
    c = pl ? shipCost(pl, s.type) : T[s.type],
    k = Math.min(0.75, d * 0.12) * (hasSci(s.owner, 'ing_22') ? 0.5 : 1);
  return { cr: Math.max(10, Math.round(c.cr * k)), ore: Math.max(5, Math.round(c.ore * k)), d };
}
function upgradeShip(s, p) {
  if (!p || p.owner !== s.owner || !p.yard || s.at !== p.id) return false;
  const c = upgradeCost(s, p);
  if (!c || !canAfford(p, c)) return false;
  G.f[s.owner].cr -= c.cr;
  p.ore -= c.ore;
  const oldM = s.mhp;
  s.lv = { fis: TL(s.owner, 'fis'), ing: TL(s.owner, 'ing') };
  if (dsOld(s)) {
    const t = tplOf(s.owner, s.ds.tid);
    s.ds = snapDs(t);
    s.name = s.name.replace(/^.*?(\s\d+)$/, t.n + '$1');
  }
  const nm = shSt(s).hp;
  s.mhp = nm;
  s.hp = Math.min(nm, s.hp + Math.max(0, nm - oldM));
  return true;
}
let RNG = Math.random;
const rnd = (a, b) => a + RNG() * (b - a);
function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const newSeed = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[(Math.random() * 32) | 0]).join('');
const fmt = n => Math.floor(n).toLocaleString('es-ES');
const dst = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const climate = t => (t < 20 ? 'Helado' : t < 40 ? 'Frío' : t <= 60 ? 'Templado' : t <= 80 ? 'Cálido' : 'Abrasador');
const nearest = (o, list, extra) => {
  let b = null,
    bs = 1e9;
  for (const q of list) {
    const s = dst(o, q) + (extra ? extra(q) : 0);
    if (s < bs) {
      bs = s;
      b = q;
    }
  }
  return b;
};
const rpOf = o => Object.values(scienceProduction(o)).reduce((a, v) => a + v, 0);

function emblem(i, s = 56) {
  const c = RACES[i].col,
    sw = `fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"`;
  const g = [
    `<circle cx="28" cy="28" r="22" ${sw}/><path d="M28 10l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="${c}"/>`,
    `<path d="M28 6L50 46H6z" ${sw}/><path d="M28 22l9 17H19z" fill="${c}"/>`,
    `<path d="M28 5l20 11.5v23L28 51 8 39.5v-23z" ${sw}/><path d="M28 18l9 5v10l-9 5-9-5V23z" fill="${c}"/>`,
    `<circle cx="28" cy="28" r="10" fill="${c}"/>` +
      Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return `<line x1="${28 + Math.cos(a) * 15}" y1="${28 + Math.sin(a) * 15}" x2="${28 + Math.cos(a) * 24}" y2="${28 + Math.sin(a) * 24}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
      }).join(''),
    `<path d="M28 4l16 24-16 24-16-24z" ${sw}/><path d="M28 4v48M12 28h32" stroke="${c}" stroke-width="2"/><path d="M28 16l8 12-8 12-8-12z" fill="${c}"/>`,
    `<path d="M10 14l18 11 18-11M10 26l18 11 18-11M10 38l18 11 18-11" ${sw} stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M28 18c-6-4-13-5-18-4v26c5-1 12 0 18 4 6-4 13-5 18-4V14c-5-1-12 0-18 4z" ${sw}/><path d="M28 18v26" stroke="${c}" stroke-width="2"/>` +
      [-60, -30, 0, 30, 60]
        .map(a => {
          const r = (a * Math.PI) / 180;
          return `<line x1="${28 + Math.sin(r) * 12}" y1="${12 - Math.cos(r) * 4}" x2="${28 + Math.sin(r) * 16}" y2="${8 - Math.cos(r) * 6}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`;
        })
        .join(''),
    `<path d="M6 22c5-6 10-6 15 0s10 6 15 0 10-6 14 0M6 34c5-6 10-6 15 0s10 6 15 0 10-6 14 0" ${sw} stroke-linecap="round"/><circle cx="28" cy="44" r="4" fill="${c}"/>`,
    `<path d="M14 10h28l8 18-8 18H14L6 28z" ${sw}/><path d="M22 18l8 9-5 9 7 6" ${sw} stroke-width="2.5"/>`,
    `<path d="M5 28c7-11 15-16 23-16s16 5 23 16c-7 11-15 16-23 16S12 39 5 28z" ${sw}/><circle cx="28" cy="28" r="7" fill="${c}"/>`,
    `<path d="M8 40l20-26 20 26-20-9z" ${sw}/><path d="M18 46l10-12 10 12" ${sw} stroke-width="2.5"/>`,
    `<path d="M10 30c0-11 8-18 18-18s18 7 18 18z" ${sw}/><path d="M24 30v16h8V30" ${sw}/><circle cx="19" cy="23" r="2.5" fill="${c}"/><circle cx="30" cy="19" r="2.5" fill="${c}"/><circle cx="37" cy="25" r="2.5" fill="${c}"/>`,
  ];
  return `<svg width="${s}" height="${s}" viewBox="0 0 56 56" aria-hidden="true">${g[i]}</svg>`;
}

function autoSpecFor(p) {
  if (!p || isGas(p)) return null;
  if ((p.feats || []).includes('ruinas') || (p.feats || []).includes('hogar') || p.ptype === 'helado') return 'cientifico';
  if (p.dOre >= 1400 || p.ptype === 'volcanico' || p.ptype === 'yermo') return 'minero';
  if (p.ptype === 'continental' || p.ptype === 'arido') return 'industrial';
  return null;
}
function stepGovernors() {
  const f = G && G.f[0];
  if (!f || !f.alive || isTuto()) return { bld: 0, prj: 0 };
  const res = f.govRes ?? 300;
  const cols = G.planets.filter(p => p.owner === 0 && p.gov && !isGas(p)).sort((a, b) => stab(a) - stab(b) || b.pop - a.pop);
  let bld = 0,
    prj = 0;
  const W = {
    minero: { mines: 0.55, fac: 0.95, labs: 1.8 },
    industrial: { mines: 0.95, fac: 0.55, labs: 1.7 },
    cientifico: { mines: 1.1, fac: 1, labs: 0.58 },
    fortaleza: { mines: 1, fac: 1, labs: 1.6 },
    astillero: { mines: 0.8, fac: 0.85, labs: 1.7 },
  };
  for (const p of cols) {
    let act = '',
      bHere = 0;
    const st_ = stab(p);
    if (st_ < 38 && p.def < capDef(p) && f.cr - strCost(0, 'def').cr >= res && buildStr(p, 'def', 1)) {
      bHere++;
      bld++;
      act = 'Reforzando defensas';
    }
    if (!p.clr && (p.obs || []).length && (p.pop >= maxPop(p) * 0.55 || f.cr >= res + 340)) {
      const ok = (p.obs || []).find(k => canClear(p, k) && f.cr - OBST[k].cr >= res);
      if (ok && startClear(p, ok)) {
        prj++;
        act = 'Despejando ' + OBST[ok].n.toLowerCase();
      }
    }
    if (!act && p.bio) {
      const bi = BIOS[p.bio],
        pos = Object.values(bi.b).some(v => v > 1) || (bi.st || 0) > 0;
      if (p.bioSt === 'nat' && canBio(p, 'est') && f.cr - BIO_COST.est.cr >= res + 140 && bioAct(p, 'est')) {
        prj++;
        act = 'Estudiando biosfera';
      } else if (pos && p.bioSt === 'con' && canBio(p, 'apr') && f.cr - BIO_COST.apr.cr >= res + 220 && bioAct(p, 'apr')) {
        prj++;
        act = 'Biosfera aprovechada';
      }
    }
    if (!act && !p.terra && hab(p, 0) < 0.65 && canTerra(p) && f.cr - terraCost(0).cr >= res + 360 && buildTerra(p)) {
      prj++;
      act = 'Terraformando';
      pushNotif('gov', 'bio', 'Terraformación iniciada', p.name + ' · Gobernador', { p: p.id });
    }
    if (!act && !p.exc && !p.excDone && canExc(p) && f.cr - EXC_COST.cr >= res + 200 && startExc(p)) {
      prj++;
      act = 'Excavando ruinas';
      pushNotif('gov', 'star', 'Excavación iniciada', p.name + ' · Gobernador', { p: p.id });
    }
    if (!act && p.spec === 'astillero' && !p.yard && canAfford(p, COST.yard) && f.cr - COST.yard.cr >= res + 120 && buildYard(p)) {
      prj++;
      act = 'Astillero construido';
      pushNotif('gov', 'ship', 'Astillero construido', p.name + ' · Gobernador', { p: p.id });
    }
    if (!act && p.pop >= 60 && (p.ub || []).length < ubMax(p) && f.cr >= res + 340) {
      const pref =
        p.spec === 'minero'
          ? ['refineria', 'ascensor', 'logistica', 'monumento']
          : p.spec === 'industrial'
            ? ['complejo', 'ascensor', 'bolsa', 'arcologia']
            : p.spec === 'cientifico'
              ? ['centro', 'academia', 'observa', 'arcologia', 'monumento']
              : p.spec === 'fortaleza'
                ? ['bastion', 'escudo', 'monumento', 'ascensor']
                : p.spec === 'astillero'
                  ? ['ascensor', 'logistica', 'escudo']
                  : st_ < 48
                    ? ['monumento', 'arcologia', 'bolsa']
                    : ['bolsa', 'centro', 'arcologia', 'monumento'];
      const uk = pref.find(k => canUb(p, k) && f.cr - ubCost(0, k).cr >= res + 100);
      if (uk && buildUb(p, uk)) {
        prj++;
        act = UBLD[uk].n;
        pushNotif('gov', 'pl', UBLD[uk].n, p.name + ' · Gobernador', { p: p.id });
      }
    }
    const w = W[p.spec] || { mines: 0.85, fac: 0.85, labs: 1.35 };
    const wantDef = p.spec === 'fortaleza' ? Math.ceil(capDef(p) * 0.8) : Math.min(capDef(p), 3 + Math.floor(p.pop / 50));
    if (bHere < 3 && p.def < wantDef && f.cr - strCost(0, 'def').cr >= res && buildStr(p, 'def', 1)) {
      bHere++;
      bld++;
    }
    while (bHere < 3 && f.cr > res) {
      const ord = ['mines', 'fac', 'labs']
        .filter(k => p[k] < cap(p) && f.cr - strCost(0, k).cr >= res)
        .sort((a, b) => p[a] * w[a] - p[b] * w[b]);
      if (!ord.length || !ord.some(k => buildStr(p, k, 1))) break;
      bHere++;
      bld++;
    }
    if (bHere && !act) act = `+${bHere} edificio${bHere > 1 ? 's' : ''}`;
    if (!act) {
      const lim = cap(p);
      act = p.mines >= lim && p.fac >= lim && p.labs >= lim ? 'Capacidad completa' : f.cr <= res + 20 ? 'Respetando reserva' : 'Al día';
    }
    p.govLast = act;
  }
  G.govTurn = { bld, prj };
  return G.govTurn;
}
function buildYard(p) {
  if (p.yard || !canAfford(p, COST.yard)) return false;
  G.f[p.owner].cr -= COST.yard.cr;
  spendOre(p, COST.yard.ore);
  p.yard = true;
  return true;
}
function buildTerra(p) {
  const c = terraCost(p.owner);
  if (!canTerra(p)) return false;
  G.f[p.owner].cr -= c.cr;
  spendOre(p, c.ore);
  p.terra = true;
  return true;
}

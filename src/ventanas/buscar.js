/* ---------- buscador ---------- */
let findFilter = 'all';
function openFind() {
  if (!G) return;
  setAuto(false);
  findFilter = 'all';
  $('#findc').hidden = false;
  const inp = $('#findi');
  inp.value = '';
  document.querySelectorAll('#findf button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ff === 'all'));
  renderFind('');
  inp.focus();
}
function renderFind(q) {
  const s = String(q || '')
      .trim()
      .toLowerCase(),
    res = [];
  if (findFilter !== 'ship')
    for (const p of G.planets) {
      const kn = p.owner === 0 || !!G.known[p.id];
      if (!kn && !sysKnown(p.sys)) continue;
      const isLeg = kn && typeof LEG_FEATS !== 'undefined' && (p.feats || []).some(fk => LEG_FEATS.has(fk));
      if (findFilter === 'leg' && !isLeg) continue;
      if (findFilter === 'my' && p.owner !== 0) continue;
      const tags = [
        p.name,
        kn ? PTYPES[p.ptype].n : 'sin explorar',
        kn
          ? knownFeats(p)
              .map(k => PFEATS[k].n)
              .join(' ')
          : '',
        isLeg ? 'legendario' : '',
        p.owner === 0 && p.spec ? SPECS[p.spec].n : '',
        p.megaDone ? MEGAS[p.megaDone].n : '',
        kn && p.wc ? WCLS[p.wc].n : '',
      ]
        .join(' ')
        .toLowerCase();
      if (!s || tags.includes(s)) {
        const sub =
          (isLeg ? '★ Legendario · ' : '') +
          (!kn
            ? 'Sin explorar'
            : p.owner === 0
              ? `${PTYPES[p.ptype].n} · tuyo · ${fmt(p.pop)}k`
              : p.owner > 0
                ? `${PTYPES[p.ptype].n} · ${emp(p.owner)}`
                : `${PTYPES[p.ptype].n} · ${isGas(p) ? 'gas' : Math.round(hab(p, 0) * 100) + '% hab.'}`);
        res.push({ k: 'p', id: p.id, o: kn ? p.owner : -1, name: p.name, sub, pri: isLeg ? -0.5 : p.owner === 0 ? 0 : kn ? 1 : 2 });
      }
    }
  if (findFilter === 'all' || findFilter === 'ship')
    for (const sh of myS()) {
      const tags = (sh.name + ' ' + T[sh.type].n + (sh.at != null ? ' ' + P(sh.at).name : '')).toLowerCase();
      if (!s || tags.includes(s))
        res.push({
          k: 's',
          id: sh.id,
          o: 0,
          type: sh.type,
          name: sh.name,
          sub: `${T[sh.type].n} · ${sh.at != null ? P(sh.at).name : 'en vuelo'}`,
          pri: 0.5,
        });
    }
  res.sort((a, b) => a.pri - b.pri || a.name.localeCompare(b.name, 'es'));
  $('#findl').innerHTML =
    res
      .slice(0, 24)
      .map(
        x =>
          `<button class="lr" data-fgo="${x.k}:${x.id}"><span style="display:flex;align-items:center;gap:8px">${x.k === 's' ? shipSvg(x.type, col(0), 18) : dot(x.o)}<b>${x.name}</b></span><small>${x.sub}</small></button>`,
      )
      .join('') || '<p class="note">Sin resultados.</p>';
}
$('#findi').addEventListener('input', e => renderFind(e.target.value));
$('#findc').addEventListener('click', e => {
  const ff = e.target.closest('[data-ff]');
  if (ff) {
    findFilter = ff.dataset.ff;
    document.querySelectorAll('#findf button').forEach(b => b.setAttribute('aria-pressed', b === ff));
    renderFind($('#findi').value);
    return;
  }
  const g = e.target.closest('[data-fgo]');
  if (!g) return;
  const [k, id] = g.dataset.fgo.split(':');
  $('#findc').hidden = true;
  if (k === 'p') {
    const pl = P(+id);
    center(pl);
    sel = { k: 'p', id: pl.id };
    view = 'sel';
  } else {
    const sh = G.ships.find(x => x.id === +id);
    if (sh) {
      center(sh);
      sel = { k: 's', id: sh.id };
      view = 'sel';
    }
  }
  playSfx('click');
  render();
});

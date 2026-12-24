/* ---------- tooltips enriquecidos: convierten cualquier title en un cuadro propio y muestran desgloses ---------- */
{
  const TT = $('#tt');
  let cur = null;
  const row = (a, b, c) => `<div class="ttr"><span>${a}</span><b${c ? ` class="${c}"` : ''}>${b}</b></div>`,
    sg = v => (v < 0 ? '−' : '+') + fmt(Math.abs(v));
  const top = (arr, fn, f2, n = 6) =>
    arr
      .map(p => ({ p, v: fn(p) }))
      .sort((a, b) => b.v - a.v)
      .slice(0, n)
      .filter(x => x.v > 0)
      .map(x => row(x.p.name, f2(x.v)))
      .join('');
  function ttTop(k) {
    const f = G.f[0],
      mp = myP();
    if (k === 'cr') {
      const pl = mp.reduce((a, p) => a + income(p), 0),
        tr = tradeNet(0).tot,
        mka = estMktAuto(0),
        gCnt = mp.filter(p => p.gov).length;
      let st = 0,
        sh = 0,
        n = 0;
      for (const x of G.ships) {
        if (x.owner !== 0) continue;
        if (isSta(x)) st += upkOf(x);
        else {
          sh += upkOf(x);
          n++;
        }
      }
      const cap = navCap(0),
        over = n > cap ? (sh * (n - cap)) / n : 0,
        net = pl + tr - st - over + mka + branchIncome(0) + corpCr(0) + debCr(0) - civilUpkeep(0);
      return `<h4>Créditos por turno</h4>${row('Impuestos y fábricas (' + mp.length + ' planetas)', sg(pl))}${row('Comercio', sg(tr))}${row(tr('Sucursales comerciales'), sg(branchIncome(0)))}${corpAll().length ? row(tr('Compañías'), sg(corpCr(0))) : ''}${debCr(0) ? row(tr('Préstamos'), sg(debCr(0)), debCr(0) < 0 ? 'bad' : 'good') : ''}${row(tr('Mantenimiento civil'), sg(-civilUpkeep(0)))}${mka ? row('Comercio mensual auto.', sg(mka), mka > 0 ? 'good' : 'warn') : ''}${row('Estaciones orbitales', sg(-st))}${row(`Flota sobre la capacidad (${n}/${cap})`, sg(-over), over > 0 ? 'bad' : '')}<div class="ttr tot"><span>Neto</span><b class="${net < 0 ? 'bad' : 'good'}">${sg(net)}</b></div>${gCnt ? row(`Reserva protegida (${gCnt} gob.)`, fmt(f.govRes ?? 300) + ' cr') : ''}<h5>Mayores ingresos</h5>${top(mp, income, v => sg(v))}<p class="ttn">Clic para abrir Imperio y sectores.</p>`;
    }
    if (k === 'sci') {
      const rates = scienceProduction(0),
        sp = empireSprawl(0);
      return `<h4>Investigación por turno</h4>${Object.keys(TECH)
        .map(k => row(TECH[k].n, sg(rates[k]) + ' · ' + fmt(f.science.bank[k]) + ' ' + tr('en reserva')))
        .join(
          '',
        )}${row(tr('Dispersión del Imperio'), fmt(sp.size))}${row(tr('Coste de investigación'), '+' + Math.round((sp.mult - 1) * 100) + ' %')}<h5>Mayores laboratorios</h5>${top(mp, research, v => sg(v))}`;
    }

    if (k === 'ore') {
      const ex = mp.reduce((a, p) => a + oreProd(p), 0);
      return `<h4>Mineral</h4>${row('Almacenado en tus planetas', fmt(mp.reduce((a, p) => a + p.ore, 0)))}${row('Extracción por turno', sg(ex))}${row('Ancho de banda logístico', `${Math.round(f.logUsed || 0)}/${logCap(0)} min/t`)}${row('Veta restante total', fmt(mp.reduce((a, p) => a + p.dOre, 0)))}<h5>Mayores minas</h5>${top(mp, oreProd, v => sg(v))}<p class="ttn">Los planetas conectados a tu red comercial comparten mineral automáticamente dentro de tu ancho de banda. Los cargueros en Logística automática amplían la red.</p>`;
    }
    if (k === 'cry') {
      const ds = mp.filter(p => p.dCry > 0);
      return `<h4>Cristal</h4>${row('En reserva', fmt(f.cry || 0))}${row('Extracción por turno', sg(cryRate(0)))}${row('Precio actual en mercado', mktPrice('cry', false) + ' cr/u')}${row('Veta restante en tus planetas', fmt(ds.reduce((a, p) => a + p.dCry, 0)))}<h5>Vetas propias</h5>${
        top(
          ds,
          p => p.dCry,
          v => fmt(v),
        ) || '<p class="ttn">Ninguno de tus planetas tiene veta.</p>'
      }<p class="ttn">Mineral estratégico para cruceros, destructores, acorazados y estaciones de nivel 3. Se extrae en planetas con veta, con Colectores en gigantes gaseosos, o en Diplomacia → Mercado.</p>`;
    }
    if (k === 'gas') {
      const ds = mp.filter(p => p.dGas > 0);
      return `<h4>Gas exótico</h4>${row('En reserva', fmt(f.gas || 0))}${row('Extracción por turno', sg(gasRate(0)))}${row('Precio actual en mercado', mktPrice('gas', false) + ' cr/u')}${row('Veta restante en tus planetas', fmt(ds.reduce((a, p) => a + p.dGas, 0)))}<h5>Vetas propias</h5>${
        top(
          ds,
          p => p.dGas,
          v => fmt(v),
        ) || '<p class="ttn">Ninguno de tus planetas tiene veta.</p>'
      }<p class="ttn">Recurso estratégico para destructores, acorazados, arcologías y megaproyectos. Se extrae en gigantes gaseosos, planetas con veta, nubes de deuterio o en Mercado.</p>`;
    }
    if (k === 'mo') {
      const ds = mp.filter(p => p.dMo > 0);
      return `<h4>Materia oscura</h4>${row('En reserva', fmt(f.mo || 0))}${row('Extracción por turno', sg(moRate(0)))}${row('Precio actual en mercado', mktPrice('mo', false) + ' cr/u')}${row('Veta restante en tus planetas', fmt(ds.reduce((a, p) => a + p.dMo, 0)))}<h5>Vetas propias</h5>${
        top(
          ds,
          p => p.dMo,
          v => fmt(v),
        ) || '<p class="ttn">Ninguno de tus planetas tiene veta.</p>'
      }<p class="ttn">Recurso muy raro para acorazados y megaproyectos avanzados. Se extrae en planetas con veta, microagujeros negros o en Mercado.</p>`;
    }
    if (k === 'pop')
      return `<h4>Población</h4>${row('Total', fmt(mp.reduce((a, p) => a + p.pop, 0)) + 'k')}${row('Capacidad máxima', fmt(mp.reduce((a, p) => a + maxPop(p), 0)) + 'k')}<h5>Mayores colonias</h5>${top(
        mp,
        p => p.pop,
        v => fmt(v) + 'k',
      )}`;
    if (k === 'fleet') {
      const sh = myS().filter(x => !isSta(x)),
        cap = navCap(0),
        by = {};
      for (const x of sh) by[x.type] = (by[x.type] || 0) + 1;
      return `<h4>Planetas y flota</h4>${row('Planetas', mp.length)}${row('Naves', `${sh.length} de ${cap} libres`, sh.length > cap ? 'bad' : '')}<h5>Composición</h5>${
        Object.entries(by)
          .map(([t, n]) => row(T[t].n, '×' + n))
          .join('') || '<p class="ttn">Sin naves.</p>'
      }<p class="ttn">Capacidad naval = 4 + 1 por planeta. Las naves por encima pagan un 3 % de su precio por turno; las estaciones pagan siempre.</p>`;
    }
    if (k === 'coh') {
      const n = (f.doc || []).length;
      return `<h4>Cohesión</h4>${row('Acumulada', fmt(f.coh || 0))}${row('Por turno', (cohRate(0) >= 0 ? '+' : '') + cohRate(0).toFixed(1))}${n < 12 ? row('Siguiente rasgo', fmt(docCost(n))) : ''}${row('Rasgos adoptados', n + '/12')}<p class="ttn">Se gasta en Doctrinas y Edictos. Clic para abrir.</p>`;
    }
    if (k === 'score') {
      const r = ranking(),
        i = r.findIndex(x => x.o === 0),
        m = score(0);
      return `<h4>Puntuación · puesto ${i + 1}.º de ${r.length}</h4>${[
        ['Planetas', m.pl],
        ['Población', m.pop],
        ['Ciencia', m.sci],
        ['Flota', m.fl],
        ['Economía', m.eco],
        ['Reliquias', m.rel],
        ['Megaproyectos', m.meg],
        ['Amenazas', m.thr],
        ['Socios', m.soc],
        ['Vasallos', m.vas || 0],
        ['Objetivos', m.mis],
      ]
        .map(([a, b]) => row(a, fmt(b)))
        .join(
          '',
        )}<div class="ttr tot"><span>Total</span><b>${fmt(m.tot)}</b></div>${G.opt.vic.score ? `<p class="ttn">Turno ${G.turn} de ${G.opt.limit}.</p>` : ''}`;
    }
    return '';
  }
  function hide() {
    TT.hidden = true;
    cur = null;
  }
  function place(el) {
    const r = el.getBoundingClientRect(),
      w = TT.offsetWidth,
      h = TT.offsetHeight,
      vw = innerWidth,
      vh = innerHeight;
    let x = Math.min(vw - w - 8, Math.max(8, r.left)),
      y = r.bottom + 6;
    if (y + h > vh - 8 || (el.closest('#lens') && !mobile())) y = Math.max(8, r.top - h - 6);
    TT.style.left = x + 'px';
    TT.style.top = y + 'px';
  }
  document.addEventListener('pointerover', e => {
    if (!G || e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest('[data-tt],[title],[data-title]');
    if (!el || el === cur || el.closest('#tt')) return;
    if (!el) return hide();
    let html = '';
    if (el.dataset.tt) html = ttTop(el.dataset.tt);
    else {
      if (el.hasAttribute('title')) {
        el.dataset.title = el.getAttribute('title');
        el.removeAttribute('title');
      }
      const t = el.dataset.title;
      if (t) html = `<p>${t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</p>`;
    }
    if (!html) return hide();
    cur = el;
    TT.innerHTML = html;
    TT.hidden = false;
    place(el);
  });
  document.addEventListener('pointerout', e => {
    if (cur && (!e.relatedTarget || !cur.contains(e.relatedTarget))) hide();
  });
  document.addEventListener('pointerdown', hide);
  document.addEventListener('keydown', hide);
  new MutationObserver(() => {
    if (cur && !document.body.contains(cur)) hide();
  }).observe(document.body, { childList: true, subtree: true });
}

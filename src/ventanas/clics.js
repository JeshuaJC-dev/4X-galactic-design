/* ---------- reparto de los clics: selección, pestañas y, lo demás, a act() ---------- */
document.addEventListener('contextmenu', e => {
  const pill = e.target.closest && e.target.closest('.npill');
  if (!pill || !G) return;
  e.preventDefault();
  const bx = pill.querySelector('[data-nfx]');
  if (bx) {
    G.notifs = (G.notifs || []).filter(n => n.id !== +bx.dataset.nfx);
    save();
    renderNotifs();
  }
});
document.addEventListener('click', e => {
  if (!G) return;
  if (!e.target.closest('#ctx') && e.target !== cv) closeCtx();
  const t = e.target.closest(
    '[data-a],[data-sp],[data-ss],[data-sg],[data-fold],[data-cf],[data-v],[data-nav],[data-al],[data-p],[data-bat],[data-lens],[data-sort],[data-dtab],[data-ptab],[data-ltab],[data-lfilt],[data-doctab],[data-ob],[data-nf],[data-nfx]',
  );
  if (!t || t.disabled || t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.closest('.ov')) return;
  const d = t.dataset;
  if (d.nfx != null) {
    G.notifs = (G.notifs || []).filter(n => n.id !== +d.nfx);
    playSfx('click');
    save();
    renderNotifs();
    return;
  }
  if (d.nf != null) {
    const n = (G.notifs || []).find(x => x.id === +d.nf);
    G.notifs = (G.notifs || []).filter(x => x.id !== +d.nf);
    if (n && n.tg) {
      const g = n.tg;
      if (g.bat != null) {
        save();
        renderNotifs();
        openBattle(g.bat);
        return;
      }
      if (g.p != null) {
        const pl = P(g.p);
        if (pl) {
          center(pl);
          sel = { k: 'p', id: pl.id };
          view = 'sel';
        }
      } else if (g.v) {
        view = g.v;
        if (g.dtab) dipTab = g.dtab;
        if (g.flt != null) fltOpen(g.flt);
      }
    }
    playSfx('click');
    save();
    render();
    return;
  }
  if (d.sp != null) {
    closeCtx();
    sel = { k: 'p', id: +d.sp };
    view = 'sel';
    if (t.closest('#outl,.list,.govlist')) center(P(+d.sp));
    if (t.closest('.sysnav') && sysV()) center(P(+d.sp));
    if (mobile() && t.closest('#outl')) outl = false;
    playSfx('click');
    render();
  } else if (d.ss != null) {
    sel = { k: 's', id: +d.ss };
    view = 'sel';
    const s = selShips()[0];
    if (s && t.closest('#outl,.list')) center(s);
    if (mobile() && t.closest('#outl')) outl = false;
    playSfx('click');
    render();
  } else if (d.sg != null) {
    const gids = d.sg
      .split(',')
      .map(Number)
      .filter(id => G.ships.some(x => x.id === id));
    if (gids.length) {
      sel = gids.length === 1 ? { k: 's', id: gids[0] } : { k: 'g', ids: gids };
      view = 'sel';
      const s = selShips()[0];
      if (s) center(s);
      if (mobile() && t.closest('#outl')) outl = false;
      playSfx('click');
      render();
    }
  } else if (d.ob != null) {
    sel = { k: 'o', id: +d.ob };
    view = 'sel';
    const S = SY(Math.floor(+d.ob / 10));
    if (S && SYSM !== S.id) openSys(S.id);
    playSfx('click');
    render();
  } else if (d.cf) {
    cfold[d.cf] = !t.classList.contains('cf0');
    playSfx('click');
    renderSide();
  } else if (d.fold) {
    fold[d.fold] = !fold[d.fold];
    playSfx('click');
    renderOutl();
  } else if (d.dtab) {
    dipTab = d.dtab;
    playSfx('click');
    render();
  } else if (d.ptab) {
    plTab = d.ptab;
    playSfx('click');
    render();
  } else if (d.ltab) {
    logTab = d.ltab;
    playSfx('click');
    render();
  } else if (d.lfilt) {
    logFilt = d.lfilt;
    playSfx('click');
    render();
  } else if (d.doctab) {
    docTab = d.doctab;
    playSfx('click');
    render();
  } else if (!d.a && (d.v || d.nav)) {
    const nv = d.v || d.nav;
    view = view === nv ? null : nv;
    playSfx('click');
    render();
  } else if (d.al) {
    playSfx('click');
    alertAct(d.al);
  } else if (d.bat != null) {
    t.classList.contains('toast') && t.remove();
    playSfx('click');
    openBattle(+d.bat);
  } else if (d.p != null) {
    const p = P(+d.p);
    center(p);
    sel = { k: 'p', id: p.id };
    view = 'sel';
    t.classList.contains('toast') && t.remove();
    playSfx('click');
    render();
  } else if (d.lens) {
    playSfx('click');
    pickLens(d.lens);
  } else if (d.sort) {
    if (plSort.k === d.sort) plSort.dir *= -1;
    else {
      plSort.k = d.sort;
      plSort.dir = d.sort === 'name' ? 1 : -1;
    }
    playSfx('click');
    render();
  } else act(d);
});
const pane = $('#pane'),
  wrapEl = $('#wrap');
wrapEl.addEventListener('input', e => {
  if (e.target.dataset.a === 'logq') {
    logQ = e.target.value;
    const pos = e.target.selectionStart;
    renderSide();
    const inp = $('#logq');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
    return;
  }
  const k = e.target.dataset.xf;
  if (k) {
    const ss = selShips(),
      sh = ss.length === 1 ? ss[0] : null;
    if (!sh || sh.at == null) return;
    const x = xf(sh);
    x[k] = +e.target.value;
    const lb = $('#xv-' + k);
    if (lb) lb.innerHTML = xvText(k, +e.target.value, sh, P(sh.at));
    const b = pane.querySelector('[data-a="un"]');
    if (b && k === 'col') b.textContent = 'Colonizar con ' + e.target.value + 'k';
    return;
  }
  if (e.target.dataset.a !== 'tax' || !sel) return;
  const p = P(sel.id);
  p.tax = +e.target.value;
  $('#taxh').textContent = `Impuestos ${p.tax} %`;
  $('#taxn').textContent = taxNote(p);
});
wrapEl.addEventListener('change', e => {
  const ds = e.target.dataset.dslot;
  if (ds && DSG) {
    const [k, i] = ds.split(':');
    DSG[k][+i] = e.target.value || null;
    const n = $('[data-dsn]');
    if (n) DSG.n = n.value;
    renderSide();
    return;
  }
  if (e.target.dataset.leaderassign != null) {
    if (assignCivil(0, +e.target.dataset.leaderassign, e.target.value)) {
      save();
      render();
    }
    return;
  }
  if (e.target.dataset.gspec != null) {
    const pl = P(+e.target.dataset.gspec);
    if (pl && pl.owner === 0) {
      pl.spec = e.target.value || null;
      playSfx('click');
      save();
      render();
    }
    return;
  }
  if (e.target.dataset.mka) {
    const [mk, mf] = e.target.dataset.mka.split(':'),
      ma = ensureMktAuto(G.f[0]);
    if (ma[mk]) {
      ma[mk][mf] = +e.target.value;
      ma[mk].st = '';
      playSfx('click');
      save();
      render();
    }
    return;
  }
  if (e.target.dataset.a === 'tax') {
    save();
    render();
  } else if (e.target.dataset.a === 'mktp') {
    mktPid = +e.target.value;
    render();
  } else if (e.target.dataset.a === 'codoor') act({ a: 'codoor' });
});

/* ---------- ventana de los sucesos y botones de la barra ---------- */
$('#bhelp').onclick = openHelp;
$('#bmenu').onclick = showTitle;
$('#bnew2').onclick = openSetup;
$('#bcont2').onclick = () => {
  if (G.over !== 'win') return;
  G.over = null;
  G.endless = true;
  $('#endc').hidden = true;
  log('Sigues jugando tras la victoria: ya no hay más condiciones de victoria, pero tu imperio aún puede caer.', 'g');
  save();
  render();
};
$('#bmenu2').onclick = showTitle;
$('#mtog').onclick = () => {
  outl = !outl;
  render();
};
const ANOMART = `<svg class="evart" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="eg" cx=".35" cy=".35"><stop offset="0" stop-color="#cfe9ff"/><stop offset="1" stop-color="#26304e"/></radialGradient></defs><circle cx="60" cy="60" r="56" fill="none" stroke="var(--ac)" stroke-dasharray="3 6" opacity=".6"/><circle cx="60" cy="60" r="32" fill="url(#eg)"/><ellipse cx="60" cy="60" rx="50" ry="12" fill="none" stroke="var(--ac)" stroke-width="2" transform="rotate(-18 60 60)"/><circle cx="102" cy="44" r="4" fill="var(--ac)"/></svg>`;
const evCtx = e => ({ e, o: e.o, p: e.p != null ? P(e.p) : null, s: e.s != null ? G.ships.find(x => x.id === e.s) || null : null });
let evActive = false,
  evFold = false,
  evPid = null;
function setEvFold(on) {
  if (!evActive) {
    $('#evc').hidden = true;
    $('#evdock').hidden = true;
    evFold = false;
    return;
  }
  evFold = !!on;
  $('#evc').hidden = evFold;
  $('#evdock').hidden = !evFold;
  if (!evFold) $('#evo button:not(:disabled)')?.focus();
}
function focusEvPlanet() {
  if (evPid == null) return;
  const pl = P(evPid);
  if (!pl) return;
  setEvFold(true);
  center(pl);
  sel = { k: 'p', id: pl.id };
  view = 'sel';
  playSfx('click');
  render();
}
function syncEvBar(title, p, isDip) {
  evPid = p ? p.id : null;
  $('#evtag').textContent = p ? `Suceso · ${p.name}` : isDip ? 'Comunicación' : 'Suceso';
  const bGo = $('#evgo'),
    dGo = $('#evdk-go');
  bGo.hidden = !p;
  dGo.hidden = !p;
  if (p) {
    bGo.textContent = `Ir a ${p.name}`;
    dGo.textContent = p.name;
  }
  $('#evdk-t').textContent = title;
  $('#evdk-s').textContent = p ? `Planeta ${p.name} · haz clic para responder` : 'Suceso pendiente · haz clic para responder';
}
function showEvent() {
  const box = $('#evc');
  let e = G.events[0];
  while (e && e.k && (!EV[e.k] || (e.o != null && !G.f[e.o].alive) || (e.foe != null && !G.f[e.foe].alive))) {
    G.events.shift();
    e = G.events[0];
  }
  if (!e) {
    evActive = false;
    evFold = false;
    evPid = null;
    box.hidden = true;
    $('#evdock').hidden = true;
    return;
  }
  const wasOpen = evActive;
  evActive = true;
  evFold = false;
  $('#evdock').hidden = true;
  if (!e.k) {
    $('#evart').innerHTML = ANOMART;
    $('#evt').textContent = e.t;
    $('#evd').textContent = e.d;
    $('#evo').innerHTML = `<p class="res"></p><button class="pri" data-ev="old">Continuar</button>`;
    $('#evo .res').textContent = e.r;
    syncEvBar(e.t, e.p != null ? P(e.p) : null, false);
    box.hidden = false;
    return;
  }
  const E = EV[e.k],
    c = evCtx(e),
    eak = (typeof SUC !== 'undefined' && SUC[e.k]?.img) || EVART[e.k],
    title = typeof E.t === 'function' ? E.t(c) : E.t;
  $('#evart').innerHTML =
    E.art === 'dip' && e.o > 0
      ? leadEv(e)
      : E.art === 'dip'
        ? `<div class="evdip" style="--c:${col(e.o)}">${portrait(G.f[e.o].race, 92)}<div class="evdn"><b>${RC(e.o).emp}</b><small>${RC(e.o).lead} · ${PERS[RC(e.o).pers].n}</small></div></div>`
        : E.corp
          ? coArt()
          : E.prec
            ? preArt()
            : E.mid
              ? sitArt(E.mid)
              : E.meg
                ? megEvArt(c)
                : eak && hasArt(eak)
                  ? `<div class="evban"><img src="${ART[eak]}" alt=""></div>`
                  : c.p
                    ? `<div class="evp">${planetSvg(c.p, 104)}</div>`
                    : ANOMART;
  $('#evt').textContent = title;
  $('#evd').textContent = typeof E.d === 'function' ? E.d(c) : E.d;
  syncEvBar(title, c.p, E.art === 'dip');
  $('#evo').innerHTML = E.o
    .map((o, i) => {
      const ok = !o.ok || o.ok(c),
        l = typeof o.l === 'function' ? o.l(c) : o.l,
        h = typeof o.h === 'function' ? o.h(c) : o.h;
      return `<button class="opt" data-ev="${i}" ${ok ? '' : 'disabled'}><b>${l}</b>${h ? `<small>${h}</small>` : ''}</button>`;
    })
    .join('');
  if (!wasOpen) playSfx('alert');
  box.hidden = false;
  leadSync();
  $('#evo button:not(:disabled)')?.focus();
}
$('#evmin').onclick = () => {
  playSfx('click');
  setEvFold(true);
};
$('#evgo').onclick = focusEvPlanet;
$('#evdk-go').onclick = focusEvPlanet;
$('#evdk-open').onclick = () => {
  playSfx('click');
  setEvFold(false);
};
$('#evdt').onclick = () => {
  playSfx('click');
  setEvFold(false);
};
$('#evo').addEventListener('click', ev => {
  const b = ev.target.closest('[data-ev]');
  if (!b || b.disabled) return;
  const v = b.dataset.ev;
  if (v === 'old') {
    G.events.shift();
    save();
    showEvent();
    render();
    return;
  }
  if (v === 'next') {
    showEvent();
    render();
    return;
  }
  const e = G.events[0];
  if (!e) return;
  const c = evCtx(e),
    was = e.o > 0 ? leadSnap(e.o) : null,
    res = EV[e.k].o[+v].f(c);
  if (was) leadEvEnd(e.o, was);
  G.events.shift();
  G.stats.ev++;
  checkMissions();
  pruneSel();
  save();
  $('#evo').innerHTML = `<p class="res"></p><button class="pri" data-ev="next">Continuar</button>`;
  $('#evo .res').textContent = res;
  $('#evo button').focus();
  render();
});
document.querySelectorAll('[data-close]').forEach(
  b =>
    (b.onclick = () => {
      b.closest('.ov').hidden = true;
    }),
);
$('#batc').addEventListener('click', e => {
  const v = e.target.closest('[data-bat3d]');
  if (v) {
    open3D(+v.dataset.bat3d);
    return;
  }
  const c = e.target.closest('[data-close]');
  if (c) {
    $('#batc').hidden = true;
    return;
  }
  const g = e.target.closest('[data-batgo]');
  if (g) {
    $('#batc').hidden = true;
    const pl = P(+g.dataset.batgo);
    center(pl);
    sel = { k: 'p', id: pl.id };
    view = 'sel';
    render();
  }
});

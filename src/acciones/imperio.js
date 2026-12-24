// acciones de los botones (data-a): ciencia, gobierno, derechos, edictos, doctrinas y Consejo
const ACTS_IMPERIO = {
  ...sameAct('res sciauto scisel scitab scibr scigoal', d => {
    sciDo(d);
  }),
  govpick(d) {
    const g = G.f[0].gov;
    if (!civicDraft) civicDraft = [...g.civics];
    if (civicCompatible(d.k, g)) civicDraft = civicDraft.includes(d.k) ? civicDraft.filter(x => x !== d.k) : [...civicDraft, d.k];
  },
  govreform() {
    if (reformCivics(0, civicDraft || [])) civicDraft = null;
  },
  govrecruit(d) {
    recruitCivil(0, d.role, d.k);
  },
  govdismiss(d) {
    dismissCivil(0, +d.k);
  },
  govbranch(d) {
    openBranch(0, +d.k);
  },
  regpol() {
    regimeAction(0, 'pol');
  },
  regprop() {
    regimeAction(0, 'prop');
  },
  regpurge() {
    if (regimeAction(0, 'purge')) moment('Ordenas una purga de disidentes.', 'r');
  },
  regdemo() {
    if (regimeAction(0, 'demo')) {
      moment('La Dictadura da paso a la República.', 'g');
      log('Transición democrática: tu imperio vuelve a celebrar elecciones.', 'g');
    }
  },
  regelec() {
    if (regimeAction(0, 'junelec')) {
      moment('La Junta militar convoca elecciones.', 'g');
      log('Los militares devuelven el poder: tu imperio pasa a ser una República.', 'g');
    }
  },
  regsubj(d) {
    regimeAction(0, 'subj', d.k);
  },
  right(d) {
    if (setRight(0, d.k, d.r)) {
      log(`${SPR(d.k).n}: ${tr(RIGHTS[d.r].n)}.`, d.r === 'ser' ? 'r' : 'g');
      playSfx('click');
    }
  },
  goright() {
    view = 'doc';
    docTab = 'gov';
    cfold['Especies y derechos'] = false;
    cfold[tr('Especies y derechos')] = false;
    playSfx('click');
    setTimeout(() => document.querySelector('.rgt')?.scrollIntoView({ block: 'center' }), 60);
  },
  mig() {
    G.f[0].mig = G.f[0].mig === false;
    playSfx('click');
  },
  edict(d) {
    if (toggleEdict(0, d.k)) {
      playSfx('click');
      const on = hasEdict(0, d.k);
      log(`Edicto ${on ? 'activado' : 'desactivado'}: ${EDICTS[d.k].n}.`, on ? 'g' : '');
    }
  },
  low(d) {
    if (LOAD_W[d.k]) {
      if (!G.f[0].loadout) G.f[0].loadout = { w: 'laser', d: 'escudo' };
      G.f[0].loadout.w = d.k;
      playSfx('click');
    }
  },
  lod(d) {
    if (LOAD_D[d.k]) {
      if (!G.f[0].loadout) G.f[0].loadout = { w: 'laser', d: 'escudo' };
      G.f[0].loadout.d = d.k;
      playSfx('click');
    }
  },
  perk(d) {
    if (unlockPerk(0, d.tr, +d.i)) {
      playSfx('col');
      log(`Doctrina adoptada: ${DOCTRINES[d.tr].perks[+d.i].n}.`, 'g');
    }
  },
  asc(d) {
    if (pickAsc(0, d.k)) {
      playSfx('col');
      log(`Senda de Ascensión elegida: ${ASCENSIONS[d.k].n}.`, 'g');
      moment(`Tu imperio abraza la ${ASCENSIONS[d.k].n}.`, 'g');
    }
  },
  cvote(d) {
    if (voteCouncil(d.k)) {
      playSfx('click');
      log('Voto registrado en el Consejo Galáctico.');
    }
  },
  gocon() {
    view = 'dip';
    dipTab = 'con';
  },
};

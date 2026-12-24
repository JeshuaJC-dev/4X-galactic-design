function diplo() {
  for (let i = 1; i < G.f.length; i++) {
    const d = G.dip[i],
      f = G.f[i];
    if (!f.alive || !d.met) continue;
    if (d.vas) {
      stepVassal(i);
      continue;
    }
    const pe = PERS[RC(i).pers];
    const myPs = G.planets.filter(p => p.owner === 0),
      hisPs = G.planets.filter(p => p.owner === i);
    const border = myPs.some(p => hisPs.some(q => dst(p, q) < 220));
    if (d.claim != null && P(d.claim).owner !== 0) d.claim = null;
    if (d.clms && d.clms.length)
      d.clms = d.clms.filter(id => {
        const p = P(id);
        return p.owner === i || (p.owner === 0 && p.occ && p.occ.f === i);
      });
    d.op +=
      (G.f[0].rights && rightOf(0, spKey(i)) === 'ser' ? -1 : 0) +
      (pe.base + gr(i) - d.op) * 0.05 +
      (d.trust || 0) * 0.02 +
      (d.trade && d.state === 'paz' ? 1.5 : 0) +
      (d.open && d.state === 'paz' ? 0.4 : 0) +
      (d.def && d.state === 'paz' ? 0.8 : 0) +
      (d.guar && d.state === 'paz' ? 0.6 : 0) +
      (d.ally && d.state === 'paz' ? 1.5 : 0) +
      (RU(0) === 'mis' || RU(i) === 'mis' ? 0.5 : 0) -
      (d.emb ? 1.2 : 0) -
      (d.claim != null ? 0.6 : 0) -
      (border ? (pe.base < 0 ? 1.5 : 0.8) : 0);
    d.op = Math.max(-100, Math.min(100, d.op));
    if (d.state === 'paz' && (d.trade || d.def || d.ally || d.open)) d.trust = Math.min(50, (d.trust || 0) + 0.15);
    if (d.trade && d.state === 'paz' && !d.emb) {
      const tc = hasLaw('librecom') ? 25 : 15;
      G.f[0].cr += tc * (RU(0) === 'dipl' ? 2 : 1);
      f.cr += tc * (RU(i) === 'dipl' ? 2 : 1);
    }
    if (d.emb && d.state === 'paz') f.cr = Math.max(0, f.cr - 15);
    if (d.ally && d.state === 'paz') {
      G.f[0].cr += 15;
      f.cr += 15;
      if (d.op < 20 && !sameFed(0, i)) {
        d.ally = false;
        addMem(i, 'Alianza disuelta por desconfianza', 0, -8);
        expelBorder(0, i);
        log(`Se disuelve tu alianza con ${emp(i)} por pérdida de confianza.`, 'r');
      }
    }
    if (d.def && d.state === 'paz' && d.op < 0) {
      d.def = false;
      expelBorder(0, i);
      log(`Se disuelve el pacto defensivo con ${emp(i)}.`, 'r');
    }
    if (d.open && d.state === 'paz' && d.op < -10) {
      d.open = false;
      expelBorder(0, i);
      log(`${EmpA(i)} ${vb(i, 'cierra', 'cierran')} sus fronteras contigo.`, 'r');
    }
    // reclamación territorial en fronteras tensas
    if (d.state === 'paz' && border && d.claim == null && d.op < -10 && Math.random() < (pe.base < 0 ? 0.1 : 0.04)) {
      const bp = myPs.slice().sort((a, b) => Math.min(...hisPs.map(q => dst(a, q))) - Math.min(...hisPs.map(q => dst(b, q))))[0];
      if (bp) {
        d.claim = bp.id;
        addMem(i, `Reclama tu sistema ${bp.name}`, -8, 0);
        log(`${EmpA(i)} ${vb(i, 'presenta', 'presentan')} una reclamación territorial sobre ${bp.name}.`, 'r', bp.id);
      }
    }
    const r = ratio(i);
    if (d.state === 'paz') {
      if (sameFed(0, i)) continue;
      if (G.turn > d.truce && G.turn - d.since >= 5 && d.op < pe.war + (d.claim != null ? 10 : 0) && r > pe.ratio && FH.go(i, 0)) {
        declare(i);
        FH.war(i, 0);
        continue;
      }
      // dilema triangular: comercio simultáneo con dos rivales en guerra
      if (d.trade && !d.emb && d.op < 65 && (d.triCd || 0) < G.turn && Math.random() < 0.08) {
        const foe = rivals().find(
          j =>
            j !== i &&
            G.f[j].alive &&
            G.dip[j] &&
            G.dip[j].met &&
            G.dip[j].state === 'paz' &&
            G.dip[j].trade &&
            getAid(i, j) &&
            getAid(i, j).state === 'war',
        );
        if (foe) {
          d.triCd = G.turn + 25;
          G.dip[foe].triCd = G.turn + 25;
          G.events.push({ k: 'tri_trade', o: i, foe });
          continue;
        }
      }
      // un imperio muy débil que te aprecia puede ofrecerse como vasallo
      if (r < 0.3 && d.op >= 25 && G.turn - d.since >= 10 && (d.vasCd || 0) < G.turn && Math.random() < 0.05) {
        d.vasCd = G.turn + 30;
        G.events.push({ k: 'vasoffer', o: i });
        continue;
      }
      if (d.fear < G.turn && r > 1.2 && Math.random() < pe.dem) {
        G.events.push({ k: 'demand', o: i, n: Math.round(60 + G.turn * 3) });
        continue;
      }
      if (!d.trade && !d.emb && d.op > 0 && Math.random() < pe.trade) {
        G.events.push({ k: 'tradeoffer', o: i });
        continue;
      }
      if (!d.emb && d.op > 0 && Math.random() < pe.sci) G.events.push({ k: 'scioffer', o: i });
    } else if (
      G.turn - d.since >= 10 &&
      !G.events.some(e => e.k === 'peaceoffer' && e.o === i) &&
      ((f.wx || 0) >= 100 || (peaceWill(i) >= 28 && Math.random() < 0.15))
    )
      G.events.push({ k: 'peaceoffer', o: i });
  }
  // Diplomacia entre IAs: guerras, paces y alianzas
  for (let i = 1; i < G.f.length; i++) {
    if (!G.f[i].alive) continue;
    for (let j = i + 1; j < G.f.length; j++) {
      if (!G.f[j].alive) continue;
      const d = getAid(i, j);
      if (!d) continue;
      if (d.vw || (isVas(i) && isVas(j))) continue;
      const pe1 = PERS[RC(i).pers],
        pe2 = PERS[RC(j).pers];
      const brd = G.planets.some(p => p.owner === i && G.planets.some(q => q.owner === j && dst(p, q) < 240));
      const nat = (pe1.base + pe2.base) / 2;
      d.op += (nat - d.op) * 0.04 + (d.state === 'ali' ? 1.2 : 0) - (brd ? 1.2 : 0) - (d.state === 'war' ? 1.2 : 0);
      d.op = Math.max(-100, Math.min(100, d.op));
      const knows = G.dip && (G.dip[i].met || G.dip[j].met);
      if (d.state === 'ali') {
        G.f[i].cr += 10;
        G.f[j].cr += 10;
        if (d.op < 5 && !sameFed(i, j)) {
          d.state = 'paz';
          d.since = G.turn;
          expelBorder(i, j);
          if (knows) log(`Se disuelve la alianza entre ${emp(i)} y ${emp(j)}.`);
        }
      } else if (d.state === 'paz') {
        const pwR = power(i) / Math.max(1, power(j));
        if (
          G.turn > d.truce &&
          G.turn - d.since >= 10 &&
          (d.op < (pe1.war + pe2.war) / 2 + 15 || (Math.max(pwR, 1 / pwR) > 1.5 && d.op < 5 && Math.random() < 0.08)) &&
          FH.go(pwR >= 1 ? i : j, pwR >= 1 ? j : i)
        ) {
          d.state = 'war';
          d.since = G.turn;
          if (knows) {
            log(`${emp(i)} y ${emp(j)} entran en guerra.`, '');
            moment(`${EmpA(i)} y ${empA(j)} entran en guerra.`);
          }
          // llamada defensiva al jugador si protege a alguno de los dos
          for (const [vic, atk] of [
            [i, j],
            [j, i],
          ]) {
            const dv = G.dip[vic],
              da = G.dip[atk];
            if (
              dv &&
              da &&
              dv.met &&
              da.met &&
              da.state === 'paz' &&
              (dv.def || dv.guar || dv.ally || dv.vas) &&
              !G.events.some(e => e.k === 'def_call' && e.o === vic && e.foe === atk)
            ) {
              G.events.push({ k: 'def_call', o: vic, foe: atk });
            }
          }
          FH.war(pwR >= 1 ? i : j, pwR >= 1 ? j : i);
        } else if (d.op >= 28 && G.turn - d.since >= 12 && Math.random() < 0.08) {
          d.state = 'ali';
          d.since = G.turn;
          if (knows) {
            log(`${emp(i)} y ${emp(j)} firman una alianza.`, '');
            moment(`${EmpA(i)} y ${empA(j)} forman una alianza.`);
          }
        }
      } else if (
        d.state === 'war' &&
        G.turn - d.since >= 18 &&
        FH.canPeace(i, j) &&
        Math.random() <
          (Math.max(G.f[i].wx || 0, G.f[j].wx || 0) >= 100 ? 1 : 0.05 + 0.0015 * ((G.f[i].wx || 0) + (G.f[j].wx || 0))) *
            (Math.max(power(i) / Math.max(1, power(j)), power(j) / Math.max(1, power(i))) >= REND_P ? 0.35 : 1)
      ) {
        settleOcc(i, j);
        d.state = 'paz';
        d.since = G.turn;
        d.truce = G.turn + 15;
        d.op = Math.max(d.op, -15);
        expelBorder(i, j);
        if (knows) log(`${emp(i)} y ${emp(j)} firman la paz.`, '');
        FH.peace(i, j);
      }
    }
  }
}

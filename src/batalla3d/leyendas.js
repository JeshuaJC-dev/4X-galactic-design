// Unidades legendarias: guerreros de traje blanco (vil), Estrella Kyber (kyb) y Centinela del Anillo (halo).
// Solo escenifican las bajas que ya decide el informe: cada arma única se reserva una nave que va a caer y la remata a su hora.
import * as THREE from 'three';
const V3 = THREE.Vector3,
  vec = (x = 0, y = 0, z = 0) => new V3(x, y, z),
  rnd = (a = 1, b = 0) => b + Math.random() * (a - b),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  sm = t => {
    t = cl(t);
    return t * t * (3 - 2 * t);
  },
  rv = (k = 1) => new V3().randomDirection().multiplyScalar(k),
  X = vec(1, 0, 0),
  Y = vec(0, 1, 0),
  HOT = new THREE.Color(1, 0.62, 0.3),
  WHT = new THREE.Color(1, 0.95, 0.88);
export const NG = 8,
  KY = 3.4,
  HA = 2.1; // guerreros por escuadra y segundos que tardan en cargar el rayo y el cañón
export const LEG = { vil: ['leg_gu', 0.95], kyb: ['leg_lu', 2.7], halo: ['leg_cr', 1.05] };
export function leyendas(c) {
  const { fx, look, K, Q } = c,
    v1 = vec(),
    v2 = vec(),
    v3 = vec(),
    q1 = new Q(),
    q2 = new Q(),
    m1 = new THREE.Matrix4(),
    slugs = [],
    cine = [],
    cc = new THREE.Color();
  const foes = s => c.ships.filter(x => x.team !== s.team && x.st === 'ok'),
    up = p => p.clone().sub(c.PC).normalize();
  /* reparto: qué nave remata cada arma y qué planos merece la pena enseñar */
  function plan() {
    slugs.length = cine.length = 0;
    const S = c.ships,
      free = (s, t) => s.u.die == null || s.u.die > t + 0.8;
    const libre = (a, b) => !cine.some(e => e.w > 3 && a < e.b && b > e.a),
      turno = t => S.filter(s => s.type === t && s.u.k.startsWith('leg_'));
    const vuelo = s => {
      let n = 0;
      for (const v of S.filter(v => v.team !== s.team && v.u.die != null && !v.lg && !v.W && free(s, v.u.die) && v.u.die > c.T0 + 1.6).sort(
        (a, b) => b.r - a.r,
      )) {
        if (n >= 3) break;
        const a = v.u.die - 2.7,
          b = v.u.die + 1;
        if (!libre(a, b)) continue;
        n++;
        v.hv = s;
        let h = null;
        // primero se persigue a un guerrero a cámara lenta y, cuando entra en el casco, se ve la nave
        cine.push(
          {
            a,
            b: a + 1.25,
            w: 6,
            s: 0.42,
            pega: true,
            f: () => {
              if (!h || h.dead || h.tg !== v)
                h =
                  s
                    .live()
                    .filter(w => w.tg === v && w.st === 'run')
                    .sort((x, y) => y.p.distanceTo(v.p) - x.p.distanceTo(v.p))[0] ||
                  h ||
                  s.live()[0];
              if (!h) return [v.p, mix(v.f, 0.42, v.team ? -1 : 1, 0.26), v.r * 3.2];
              const d = h.v.lengthSq() > 4 ? h.v.clone().normalize() : v1.copy(v.p).sub(h.p).normalize().clone();
              return [h.p.clone().addScaledVector(d, 1.1), mix(d, -0.8, v.team ? 0.52 : -0.52, 0.3), 6.4];
            },
          },
          { a: a + 1.25, b, w: 6, s: 0.7, f: () => [v.p, mix(v.f, 0.42, v.team ? -1 : 1, 0.26), Math.max(12, v.r * 3.5)] },
        );
      }
      cine.push({
        a: Math.max(0.2, s.in + 0.9),
        b: c.T0 - 0.15,
        w: 5,
        s: 0.8,
        f: () => [s.p.clone().addScaledVector(s.f, -1.6), mix(s.f, 0.88, s.team ? -0.5 : 0.5, 0.12), 10.5],
      });
    };
    for (const s of [...turno('kyb'), ...turno('vil'), ...turno('halo')]) {
      if (s.type === 'vil') {
        vuelo(s);
        continue;
      }
      const ky = s.type === 'kyb',
        load = ky ? KY : HA,
        gap = ky ? 7.5 : 4.2;
      s.vic = [];
      for (const v of S.filter(v => v.team !== s.team && v.u.die != null && !v.lg && !v.W && v.u.die > c.T0 + load - 1.2).sort(
        (a, b) => b.r - a.r,
      )) {
        if (s.vic.length >= (ky ? Math.max(1, Math.floor((c.R * c.D) / 15)) : 3)) break;
        if (
          v.hv ||
          (!ky && !libre(v.u.die - HA + 0.2, v.u.die + 1.5)) ||
          !free(s, v.u.die) ||
          s.vic.some(w => Math.abs(w.t - v.u.die) < gap)
        )
          continue;
        v.lg = s;
        s.vic.push({ s: v, t: v.u.die });
      }
      if (ky && !s.vic.length && c.def0 > 0 && c.defT !== s.team) {
        const t = c.T0 + c.D * Math.min(1.6, c.R * 0.7);
        if (free(s, t)) s.vic.push({ p: c.site(), t });
      }
      s.vic.sort((a, b) => a.t - b.t);
      for (const v of s.vic)
        cine.push(
          ky
            ? {
                a: v.t - KY + 0.1,
                b: v.t - 0.62,
                w: 9,
                f: () => {
                  const f = dir(s);
                  return [s.p.clone().addScaledVector(f, s.r * 0.75), mix(f, 0.62, 0.8, 0.3), s.r * 4.4];
                },
              }
            : {
                a: v.t - HA + 0.2,
                b: v.t - 0.12,
                w: 3,
                f: () => {
                  const f = dir(s);
                  return [s.p.clone().addScaledVector(f, s.r * 0.6), mix(f, 0.75, 0.62, 0.32), s.r * 3.6];
                },
              },
          {
            a: ky ? v.t - 0.62 : v.t - 0.12,
            b: v.t + (ky ? 2.6 : 1.5),
            w: ky ? 9 : 3,
            f: () => {
              const p = v.s ? v.s.p : v.p,
                f = v1.copy(p).sub(s.p).normalize().clone();
              return v.s
                ? [p, mix(f, 0.3, 0.95, 0.22), Math.max(17, v.s.r * (ky ? 5.2 : 4))]
                : [
                    p,
                    up(p)
                      .multiplyScalar(0.8)
                      .add(mix(f, -0.5, 0.6, 0)),
                    46,
                  ];
            },
          },
        );
    }
    // sin planos solapados: manda el de más peso
    const keep = [];
    let i = 0;
    const grp = [];
    for (const e of cine) grp.push({ ...e, id: i++ });
    grp.sort((a, b) => b.w - a.w || a.a - b.a);
    for (const e of grp) if (keep.every(k => e.a >= k.b - 0.01 || e.b <= k.a + 0.01)) keep.push(e);
    cine.length = 0;
    cine.push(...keep);
  }
  const dir = s => X.clone().applyQuaternion(s.q),
    mix = (f, a, b, u) =>
      f.clone().multiplyScalar(a).add(v2.crossVectors(f, Y).normalize().multiplyScalar(b)).addScaledVector(Y, u).normalize();
  const shot = t => cine.find(e => t >= e.a && t < e.b);
  /* apuntar despacio a la víctima */
  function track(s, p, dt, k) {
    look(q1, v1.copy(p).sub(s.p).normalize().clone());
    s.aq.slerp(q1, 1 - Math.exp(-dt * k));
  }
  const loc = (s, g) => g.clone().applyMatrix4(s.m);
  function moon(s, dt) {
    const v = s.vic[0];
    s.aq ??= s.q.clone();
    s.q.copy(s.aq);
    if (!v) return;
    const p = v.s ? v.s.p : v.p,
      e = c.t() - (v.t - KY);
    if (e > -3) track(s, p, dt, 1.5);
    if (e < 0) return;
    if ((v.s && v.s.st === 'gone' && !v.hit) || s.st !== 'ok') {
      s.vic.shift();
      return;
    }
    const foco = loc(s, s.k.main),
      pt = s.k.g.filter(g => g !== s.k.main).map(g => loc(s, g)),
      ch = cl(e / 2.7),
      C = s.c,
      W = s.r * 0.052;
    s.busy = true;
    if (e < KY + 1.5) {
      const go = e > 2.78,
        pw = go ? sm((KY + 1.4 - e) / 0.6) : ch * ch;
      for (let i = 0; i < pt.length; i++) {
        const on = cl(e * 2.2 - i * 0.55);
        if (!on) continue;
        const j = 1 + Math.sin(c.t() * 47 + i * 2) * 0.14;
        fx.glow(pt[i], C, 2.2 * on * pw * j + 0.5 * on, s.r * 0.1);
        if (e > 1.1 || go) fx.line(pt[i], foco, C, 2.2 * pw * j, s.r * 0.013 * (1 + pw), -1);
      }
      fx.glow(foco, C, 1.2 * pw + (go ? 1.6 * pw : 0), s.r * (0.12 + 0.34 * pw));
      fx.glow(foco, WHT, 2.2 * pw, s.r * 0.1 * (0.4 + pw));
      fx.glow(loc(s, vec(1.4, 0, 0)), C, 0.9 * ch, s.r * 0.55);
      if (!go && Math.random() < dt * 60) {
        const o = rv(s.r * rnd(0.8, 0.4)).add(foco);
        fx.line(o, o.clone().lerp(foco, 0.35), C, 1.6 * ch, 0.05, 1);
      }
      if (!go) c.quake(0.1 * ch * ch);
      if (go) {
        const d = p.clone().sub(foco),
          L = d.length();
        d.divideScalar(L);
        const g = cl((e - 2.78) / 0.22),
          far = v.s ? L + (v.hit ? 70 * cl((e - KY) * 3) : 0) : L,
          end = foco.clone().addScaledVector(d, far * g),
          j = 1 + Math.sin(c.t() * 90) * 0.1;
        fx.line(foco, end, C, 2.6 * pw * j, W * 1.9, -1);
        fx.line(foco, end, WHT, 3.4 * pw, W * 0.62, -1);
        for (let i = 0; i < 5; i++) {
          const a = c.t() * 17 + i * 1.257,
            r = W * 1.5,
            o = v3.crossVectors(d, Y).normalize().clone(),
            u = o.clone().cross(d),
            q = o.multiplyScalar(Math.cos(a) * r).addScaledVector(u, Math.sin(a) * r);
          fx.line(foco.clone().add(q), end.clone().add(q.applyAxisAngle(d, 1.6)), C, 1.1 * pw, W * 0.16, -1);
        }
        if (!v.hit) {
          fx.glow(p, C, 1.5 * g, (v.s ? v.s.r : 5) * 0.8);
          c.quake(0.5);
          if (v.s) {
            v.s.dm = 1;
            if (Math.random() < dt * 34)
              c.boom(
                v1.set(rnd(0.9, -0.9), rnd(0.6, -0.6), rnd(0.6, -0.6)).multiply(v.s.k.h).add(v.s.k.c).applyMatrix4(v.s.m).clone(),
                v.s.r * rnd(0.3, 0.14),
                rnd(1.2, 0.7),
                0.1,
              );
            for (let i = 0; i < 3; i++) c.spark(p, rv(v.s.r * 2).addScaledVector(d, v.s.r * 3.5), rnd(0.9, 0.3));
          }
        }
      }
      if (!v.hit && e >= KY) {
        v.hit = true;
        const r = v.s ? v.s.r : 0;
        if (v.s) {
          v.s.blow();
          const P = v.s.p.clone();
          c.flash(P, 900, WHT, 1.3);
          for (let i = 0; i < 3; i++)
            c.after(i * 0.16, () =>
              c.ping(P, r * (5 + i * 2.4), i ? rv(1).setY(rnd(0.3, -0.3)).normalize() : p.clone().sub(foco).normalize()),
            );
          for (let i = 0; i < 6; i++) {
            const o = rv(r * rnd(1.7, 0.8)).add(P);
            c.after(0.3 + i * 0.16, () => c.boom(o, r * rnd(0.5, 0.28), rnd(3.4, 2.4), 0.2));
          }
          for (let i = 0; i < 70; i++) c.spark(P, rv(rnd(r * 7, r * 2)), rnd(2.4, 0.8));
        } else {
          c.strike(v.p, 6.5);
          for (let i = 0; i < 9; i++)
            c.after(0.15 + i * 0.13, () => c.strike(v.p.clone().add(rv(7)).sub(c.PC).setLength(c.RAD).add(c.PC), rnd(2.6, 1.2)));
        }
        c.quake(1.5);
        c.snd(1);
      }
    } else {
      s.vic.shift();
      s.busy = false;
    }
  }
  function ring(s, dt) {
    const v = s.vic[0];
    if (!v) return;
    const e = c.t() - (v.t - HA);
    if (e < -2.2) return;
    if (v.s.st === 'gone' || s.st !== 'ok') {
      s.vic.shift();
      s.busy = false;
      return;
    }
    s.busy = e > -0.3;
    s.aq ??= s.q.clone();
    track(s, v.s.p, dt, 2.4);
    s.q.slerp(s.aq, sm((e + 2.2) / 1.6));
    if (e < 0) return;
    const g = cl(e / (HA - 0.16)),
      C = s.c;
    for (let i = 0; i < 9; i++) {
      const on = cl(g * 10 - i);
      if (on) fx.glow(loc(s, vec(2.4 + i * 0.54, 0, 0)), C, 1.5 * on * (0.8 + 0.2 * Math.sin(c.t() * 40 + i)), s.s * 0.5);
    }
    const o = loc(s, s.k.main);
    fx.glow(o, C, 2.6 * g * g, s.s * (0.4 + 1.3 * g * g));
    if (e >= HA - 0.16 && !v.shot) {
      v.shot = true;
      const d = v.s.p.clone().sub(o),
        L = d.length();
      d.divideScalar(L);
      slugs.push({ o, p: o.clone(), d, sp: L / 0.16, L, v, c: C, t: 0 });
      c.flash(o, 420, C, 0.45);
      s.kv.addScaledVector(d, -7);
      c.quake(0.7);
      c.ping(o, s.r * 0.8, d.clone());
      c.snd(0.6);
      for (let i = 0; i < 26; i++) c.spark(o, rv(4).addScaledVector(d, rnd(22, 6)), rnd(0.6, 0.2));
      s.vic.shift();
      s.busy = false;
    }
  }
  /* guerreros: vuelan solos, golpean y atraviesan lo que va a caer */
  function squad(s) {
    s.W = Array.from({ length: NG }, (_, i) => {
      const r = Math.floor((i + 1) / 2),
        sg = i % 2 ? 1 : -1;
      return {
        i,
        off: vec(-r * 1.5, ((i % 3) - 1) * 0.55 + rnd(0.2, -0.2), sg * r * 1.75),
        p: s.home.clone(),
        v: vec(),
        q: new Q(),
        st: 'idle',
        t: rnd(0.7) + i * 0.12,
        tr: [],
        trt: 0,
        sp: rnd(31, 25),
        dead: false,
      };
    });
    s.live = () => s.W.filter(w => !w.dead);
  }
  const dying = v => v.u.die != null && !v.lg && v.u.die - c.t() < 2.6;
  function choose(s, w) {
    const l = foes(s);
    if (!l.length) return null;
    return l
      .map(v => [
        v,
        v.p.distanceTo(w.p) *
          rnd(1.4, 0.6) *
          (v.hv && v.u.die - c.t() < 4.2 ? 0.05 : dying(v) ? 0.12 : v.lg ? 3 : 1) *
          (1 + s.W.filter(o => o !== w && o.tg === v).length * (dying(v) ? 0.12 : 0.7)),
      ])
      .sort((a, b) => a[1] - b[1])[0][0];
  }
  const punto = (v, k = 0.55) =>
    vec(rnd(k, -k), rnd(k, -k) * 0.6, rnd(k, -k) * 0.6)
      .multiply(v.k.h)
      .add(v.k.c);
  function hero(s, w, dt) {
    const F = s.f;
    w.t -= dt;
    let pose = 'gu',
      spin = 0;
    if (w.st === 'idle') {
      w.p
        .copy(w.off)
        .applyQuaternion(look(q1, F))
        .add(s.p)
        .addScaledVector(Y, Math.sin(c.t() * 1.3 + w.i) * 0.12);
      w.v.set(0, 0, 0);
      look(w.q, F);
      pose = 'gi';
      if (s.st === 'ok' && c.armed() && w.t < 0) w.st = 'pick';
    }
    if (w.st === 'pick') {
      w.tg = choose(s, w);
      w.dv = null;
      if (w.tg) w.at = punto(w.tg);
      else if (c.defUp() && c.defT !== s.team) w.dv = c.site();
      if (w.tg || w.dv) {
        w.st = 'run';
        w.t = rnd(3.4, 2.6);
        if (w.v.lengthSq() < 1) w.v.copy(F).multiplyScalar(6).add(rv(5));
      } else {
        w.st = 'home';
        w.t = 2;
      }
    }
    if (w.st === 'run') {
      const g = w.tg ? (w.tg.st === 'gone' ? null : w.at.clone().applyMatrix4(w.tg.m)) : w.dv;
      if (!g || w.t < -1.5) {
        w.st = 'pick';
      } else {
        const d = g.sub(w.p),
          L = d.length();
        d.divideScalar(L);
        w.v.lerp(d.clone().multiplyScalar(w.sp), 1 - Math.exp(-dt * (2.2 + Math.max(0, 3 - w.t) * 2.2)));
        if (L < Math.max(0.9, w.v.length() * dt * 1.2)) {
          if (!w.tg) {
            c.strike(w.dv, rnd(1.5, 1));
            w.v
              .copy(up(w.dv))
              .multiplyScalar(w.sp * 0.8)
              .add(rv(8));
            w.st = 'turn';
            w.t = rnd(0.9, 0.5);
          } else if (dying(w.tg) || w.tg.st === 'dying') {
            const T = w.tg;
            c.boom(w.p, 0.45 + T.r * 0.05, rnd(1.1, 0.7), 0.5);
            c.flash(w.p, 36, HOT, 0.25);
            c.spray(w.p, d, 10);
            if (T.fires.length < 6) T.fires.push(w.at.clone());
            T.dm = Math.min(1, T.dm + 0.16);
            T.kv.addScaledVector(d, 1.6 / Math.max(1, T.r * 0.5));
            w.d = d;
            w.v.copy(d).multiplyScalar(w.sp * 1.15);
            w.st = 'thru';
            w.t = (T.r * 0.9 + 1) / w.sp;
            w.bang = true;
          } else {
            const T = w.tg;
            w.st = 'hit';
            w.t = 0.34;
            w.d = d;
            w.v.set(0, 0, 0);
            w.loc = w.p.clone().addScaledVector(d, -0.25).applyMatrix4(m1.copy(T.m).invert());
            c.flash(w.p, 70, WHT, 0.3);
            fx.glow(w.p, WHT, 3, 0.9);
            c.ping(w.p, 1.9, d.clone());
            c.spray(w.p, d, 12);
            T.hurt(6, w.p.clone(), d);
            T.kv.addScaledVector(d, 4.2 / Math.max(1, T.r * 0.45));
            c.quake(0.1);
            w.n = (w.n || 0) + 1;
          }
        }
      }
    } else if (w.st === 'thru') {
      spin = 1;
      if (w.t < 0) {
        if (w.bang) {
          w.bang = false;
          c.boom(w.p, 0.5 + w.tg.r * 0.08, rnd(1.4, 0.9), 0.5);
          for (let i = 0; i < 16; i++) c.spark(w.p, rv(5).addScaledVector(w.d, rnd(20, 6)), rnd(0.9, 0.3));
        }
        if (w.t < -0.22) {
          w.st = 'turn';
          w.t = rnd(0.55, 0.3);
          w.way = rv(w.sp).addScaledVector(w.d, w.sp * 0.3);
        }
      }
    } else if (w.st === 'hit') {
      pose = 'gp';
      if (w.tg.st !== 'gone') w.p.copy(w.loc).applyMatrix4(w.tg.m);
      if (w.t < 0) {
        if (w.n % 3 && w.tg.st === 'ok' && !dying(w.tg)) {
          w.at = w.loc.clone().add(punto(w.tg, 0.12).sub(w.tg.k.c));
          w.v.copy(w.d).multiplyScalar(-9).add(rv(5));
          w.st = 'run';
          w.t = 1.4;
        } else {
          w.v
            .copy(w.d)
            .multiplyScalar(-w.sp * 0.6)
            .add(rv(9));
          w.st = 'turn';
          w.t = rnd(0.6, 0.3);
          w.way = null;
        }
      }
    } else if (w.st === 'turn') {
      if (w.way) w.v.lerp(w.way, 1 - Math.exp(-dt * 3));
      if (w.t < 0) w.st = 'pick';
    } else if (w.st === 'home') {
      v1.copy(w.off).add(s.p).sub(w.p);
      w.v.lerp(v1.clone().multiplyScalar(1.6).clampLength(0, 14), 1 - Math.exp(-dt * 2.5));
      if (w.v.length() < 1.2) pose = 'gi';
      if (w.t < 0) w.st = 'pick';
    }
    if (w.st !== 'idle' && w.st !== 'hit') {
      w.p.addScaledVector(w.v, dt);
      v1.copy(w.p).sub(c.PC);
      if (v1.length() < c.RAD + 0.6) w.p.copy(v1.setLength(c.RAD + 0.6).add(c.PC));
    }
    if (w.st === 'hit')
      look(
        w.q,
        w.d
          .clone()
          .setY(w.d.y * 0.4)
          .normalize(),
      );
    else if (w.st !== 'idle') {
      const f = v1
        .copy(pose === 'gi' ? F : w.v)
        .normalize()
        .clone();
      if (Math.abs(f.y) > 0.97) ((f.x += 0.3), f.normalize());
      look(q1, f);
      w.q.slerp(q1, 1 - Math.exp(-dt * 13));
    }
    q2.copy(w.q);
    if (spin) q2.multiply(q1.setFromAxisAngle(X, c.t() * 26 + w.i));
    K[pose + s.o].add(m1.compose(w.p, q2, v2.setScalar(s.s)), 0, 0, 1, 0);
    w.trt -= dt;
    if (w.trt < 0) {
      w.trt = 0.018;
      w.tr.unshift(w.p.clone());
      if (w.tr.length > 15) w.tr.pop();
    }
    const fast = cl(w.v.length() / 20);
    if (fast > 0.2) {
      let a = w.p;
      for (let i = 1; i < w.tr.length; i++) {
        const k = (1 - i / w.tr.length) * fast;
        const b = w.tr[i],
          W = 0.2 * k + 0.02,
          L = a.distanceTo(b),
          h = Math.min(0.45, (W * 0.5 * Math.min(1, W * 2)) / Math.max(L, 1e-3));
        cc.copy(WHT).lerp(s.c, cl(i / 6));
        fx.line(v1.copy(b).lerp(a, h), v3.copy(a).lerp(b, h), cc, (0.55 + 0.4 * cl(i / 6)) * k, W, -1);
        a = b;
      }
    }
    fx.glow(w.p, s.c, 0.1 + 0.3 * fast, 1.5);
  }
  function heroDie(s, w) {
    w.dead = true;
    c.flash(w.p, 120, WHT, 0.5);
    c.boom(w.p, 0.8, 1.2, 0.1);
    c.ping(w.p, 2.4, rv(1).normalize());
    for (let i = 0; i < 22; i++) c.spark(w.p, rv(9), rnd(1.1, 0.4));
  }
  function heroes(s, dt) {
    if (s.st === 'wait') return;
    const n = s.live();
    if (s.st === 'dying') {
      const want = Math.ceil(NG * cl((s.u.die - c.t()) / s.dy));
      while (n.length > want) heroDie(s, n.pop());
    }
    for (const w of n) hero(s, w, dt);
    // el centro sigue a los guerreros: es a donde apunta el enemigo
    s.m.compose(s.p, s.q, v2.setScalar(s.s * 4));
  }
  function step(dt) {
    for (let i = slugs.length; i--;) {
      const g = slugs[i];
      g.t += dt;
      g.p.addScaledVector(g.d, g.sp * dt);
      const D = g.p.distanceTo(g.o),
        k = g.hit ? cl(1 - (g.t - 0.16) / 0.8) : 1;
      fx.line(v1.copy(g.o).addScaledVector(g.d, Math.max(0, D - 46)), g.p, g.c, 2.6 * k, 0.3, 0.5);
      fx.line(v1.copy(g.o).addScaledVector(g.d, Math.max(0, D - 20)), g.p, WHT, 3.4 * k, 0.12, 0.5);
      fx.glow(g.p, WHT, 3 * k, 1.1);
      if (!g.hit && D >= g.L) {
        g.hit = true;
        const s = g.v.s,
          P = s.p.clone(),
          n = g.d;
        if (s.st !== 'gone') {
          c.boom(P.clone().addScaledVector(n, -s.r * 0.4), s.r * 0.4, 1.2, 0.1);
          for (let i = 0; i < 40; i++) c.spark(P, rv(s.r * 1.4).addScaledVector(n, rnd(s.r * 9, s.r * 2)), rnd(1.3, 0.4));
          for (let i = 0; i < 5; i++)
            c.after(i * 0.05, () =>
              c.boom(P.clone().addScaledVector(n, s.r * (0.3 + i * 0.42)), s.r * (0.42 - i * 0.05), rnd(2, 1.3), 0.1),
            );
          s.blow();
          c.ping(P, s.r * 4, n.clone());
        }
      }
      if (g.t > 0.96) slugs.splice(i, 1);
    }
  }
  return {
    plan,
    shot,
    step,
    moon,
    ring,
    squad,
    heroes,
    heroDie,
    clear() {
      slugs.length = 0;
    },
  };
}

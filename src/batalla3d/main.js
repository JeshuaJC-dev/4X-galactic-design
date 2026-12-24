// Visor 3D de batallas. Se carga aparte (batalla3d.js) y solo cuando se pide ver una batalla.
// window.BAT3D.open(lienzo, datos, avisos) → control. El resultado ya está decidido en battle(): aquí solo se representa.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import iA from './mapa-a.webp';
import iB from './mapa-b.webp';
import iC from './cielo.webp';
import { bake, makeSky, hullMaps } from './espacio.js';
import { makeWarPlanet, RAD } from './planeta.js';
import { makeFx, noise3D } from './efectos.js';
import { guion } from './guion.js';
import { models, makeMats } from './naves.js';
import { leyendas, LEG, NG } from './leyendas.js';
const V3 = THREE.Vector3,
  Q = THREE.Quaternion,
  M4 = THREE.Matrix4,
  C3 = THREE.Color,
  rnd = (a = 1, b = 0) => b + Math.random() * (a - b),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  lerp = (a, b, t) => a + (b - a) * t,
  sm = t => {
    t = cl(t);
    return t * t * (3 - 2 * t);
  },
  pick = l => l[(Math.random() * l.length) | 0],
  vec = (x = 0, y = 0, z = 0) => new V3(x, y, z),
  rv = (k = 1) => new V3().randomDirection().multiplyScalar(k);
const X = vec(1, 0, 0),
  Y = vec(0, 1, 0),
  PC = vec(20, -56, -78),
  SUN = vec(-0.7, 0.52, 0.42).normalize(),
  SUNP = vec(-0.8, 0.36, -0.5).normalize(),
  HOT = new C3(1, 0.62, 0.3),
  WHT = new C3(1, 0.93, 0.82),
  EMB = new C3(1, 0.36, 0.08),
  GUN = new C3(1, 0.78, 0.42),
  SHK = 1.32;
const img = async u => {
  const i = new Image();
  i.src = u;
  await i.decode();
  return i;
};
// modelo y escala de cada tipo de nave del juego; «*» se cambia por el estilo del bando
const MD = {
  exp: ['*_fr', 0.55],
  col: ['n_tr', 0.95],
  car: ['n_tr', 1.15],
  tro: ['n_tr', 1.05],
  est: ['n_st', 1.15],
  fra: ['*_fr', 0.95],
  cru: ['*_cr', 0.85],
  des: ['*_de', 0.88],
  aco: ['*_bb', 0.86],
  pir: ['b_fr', 1.1],
  pbase: ['n_st', 1.35],
  mon: ['m_le', 1.25],
  cau: ['b_bb', 1.25],
  rel: ['c_va', 0.8],
  rel_n: ['c_nx', 1.3],
  cri_s: ['c_va', 1.15],
  cri_q: ['c_nx', 1.5],
  vil: ['a_de', 0.75],
  cyb: ['b_cr', 1],
  tit: ['a_bb', 0.9],
  sai: ['n_or', 0.7],
  kyb: ['n_or', 2],
  halo: ['n_st', 0.8],
};
const BIG = new Set(['cau', 'rel_n', 'aco', 'tit', 'kyb', 'cri_q', 'mon', 'est', 'pbase', 'des', 'cri_s']);
const isInt = () => {
  const g = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' });
  if (!g) return null;
  const e = g.getExtension('WEBGL_debug_renderer_info'),
    n = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '';
  g.getExtension('WEBGL_lose_context')?.loseContext();
  return /Intel(?!.*Arc)|UHD|Iris|SwiftShader|Basic Render|Mali|Adreno|Apple GPU/i.test(n);
};
async function open(cv, data, on = {}) {
  const igpu = isInt();
  if (igpu === null) throw Error('webgl2');
  const small = innerWidth < 760,
    tier = data.low || small || igpu ? 1 : 0,
    calm = !!data.calm;
  const [MO, tA, tB, tC] = await Promise.all([
    models(
      [...new Set([...data.sides.map(s => s.sp), ...(data.sides.some(s => Object.keys(LEG).some(k => s.ships[k] > 0)) ? ['leg'] : [])])],
      data.v,
    ),
    ...[iA, iB, iC].map(img),
  ]);
  if (on.stop?.()) return null;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: !!tier, powerPreference: 'high-performance' });
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.shadowMap.enabled = !tier;
  R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(34, 1, 0.1, 900);
  const sun = new THREE.DirectionalLight('#ffe9cc', 4.4);
  sun.castShadow = !tier;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.05;
  sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target, new THREE.HemisphereLight('#1a2a44', data.planet.type === 'helado' ? '#5a7a98' : '#a8501e', 0.5));
  const tex = i => {
    const t = new THREE.Texture(i);
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  };
  const nz = noise3D(tier ? 32 : 64),
    sky = makeSky(
      R,
      bake(
        R,
        2048,
        1024,
        `vec3 c=texture2D(A,u).rgb;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;c=max(c,0.);gl_FragColor=vec4(c*c*.5,1.);`,
        THREE.HalfFloatType,
        { A: { value: tex(tC) } },
        'uniform sampler2D A;',
      ),
    );
  scene.add(sky);
  const planet = makeWarPlanet(R, tier, nz, SUNP, { a: tex(tA), b: tex(tB) }, data.planet.type, data.planet.pop);
  planet.obj.position.copy(PC);
  planet.mesh.rotation.set(0.5, 1.1, 0.1);
  scene.add(planet.obj);
  {
    const e = new THREE.Scene();
    e.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), new THREE.MeshBasicMaterial({ color: '#0a101a', side: THREE.BackSide })));
    const bl = (c, k, s, p) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(s, 20, 14), new THREE.MeshBasicMaterial({ color: new C3(c).multiplyScalar(k) }));
      m.position.copy(p);
      e.add(m);
    };
    bl('#fff0d8', 26, 5, SUN.clone().multiplyScalar(40));
    bl('#b8521c', 1.1, 24, vec(14, -36, -20));
    bl('#2f6f9f', 1.1, 16, vec(-34, -14, -24));
    bl('#7a4fc0', 0.5, 16, vec(20, 26, -26));
    const g = new THREE.PMREMGenerator(R);
    scene.environment = g.fromScene(e, 0.03).texture;
    scene.environmentIntensity = 0.65;
    g.dispose();
  }
  const fx = makeFx(scene, nz, tier),
    maps = hullMaps(R, tier);
  /* bandos y materiales */
  const S = {};
  for (const s of data.sides) {
    const c = new C3(s.color),
      h = {};
    c.getHSL(h);
    const g = new C3().setHSL(h.h, Math.min(1, h.s * 1.1), cl(h.l, 0.42, 0.6));
    S[s.o] = {
      ...s,
      c: g,
      acc: new C3().setHSL(h.h, h.s * 0.8, cl(h.l * 0.42, 0.12, 0.3)),
      sty: MO[s.sp + '_fr'] ? s.sp : s.team ? 'b' : 'a',
    };
  }
  const mat = makeMats(S, maps, nz);
  /* flotas por lotes: una por modelo e imperio */
  const v1 = vec(),
    v2 = vec(),
    v3 = vec(),
    v4 = vec(),
    q1 = new Q(),
    q2 = new Q(),
    m1 = new M4(),
    m2 = new M4(),
    cc = new C3(),
    K = {};
  class Kind {
    constructor(k, o, n) {
      this.n = n;
      this.i = 0;
      const M = MO[k];
      this.fx = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4);
      this.fx.setUsage(THREE.DynamicDrawUsage);
      const bb = new THREE.Box3();
      this.l = M.g.map(([mt, b]) => {
        bb.union(b.boundingBox);
        const g = new THREE.BufferGeometry();
        for (const a in b.attributes) g.setAttribute(a, b.attributes[a]);
        g.setIndex(b.index);
        g.setAttribute('fx', this.fx);
        const im = new THREE.InstancedMesh(g, mat(mt, o, k.split('_')[0]), n);
        im.castShadow = im.receiveShadow = !k.endsWith('_ft');
        im.frustumCulled = false;
        scene.add(im);
        return im;
      });
      this.c = bb.getCenter(vec());
      this.h = bb.getSize(vec()).multiplyScalar(0.5);
      this.e = M.e;
      this.g = M.w.length ? M.w.map(w => w.p) : [vec(this.h.x, 0, 0)];
      this.main = M.w.find(w => w.r > 1)?.p;
    }
    add(m, cut = 0, dmg = 0, light = 1, x = 0) {
      if (this.i >= this.n) return;
      for (const q of this.l) q.setMatrixAt(this.i, m);
      this.fx.setXYZW(this.i++, cut, dmg, light, x);
    }
    end() {
      for (const q of this.l) {
        q.count = this.i;
        q.visible = this.i > 0;
        q.instanceMatrix.needsUpdate = true;
      }
      this.fx.needsUpdate = true;
      this.i = 0;
    }
  }
  const look = (q, f, u = Y) => {
    v3.crossVectors(f, u).normalize();
    v4.crossVectors(v3, f);
    return q.setFromRotationMatrix(m2.makeBasis(f, v4, v3));
  };
  /* guion: quién cae y cuándo */
  const G = guion(data, { cap: tier ? 11 : 22 }),
    R_ = G.R,
    D = G.D,
    T0 = G.T0,
    TE = G.end;
  let clock = 0,
    shake = 0,
    speed = 1,
    over = false,
    uiT = 0;
  const ships = [],
    wrecks = [],
    bolts = [],
    beams = [],
    booms = [],
    shields = [],
    sparks = [],
    debris = [],
    missiles = [],
    fighters = [],
    flashes = [],
    later = [],
    pings = [],
    lances = [],
    shells = [];
  const after = (t, f) => later.push({ t: clock + t, f }),
    foes = s => ships.filter(x => x.team !== s.team && x.st === 'ok'),
    defT = S[data.planet.owner]?.team,
    defUp = () => G.def0 > 0 && G.defAt(clock) > 0,
    armed = () => !over && clock > T0 - 0.4;
  /* formación: naves grandes primero, sin solaparse y siempre por encima del planeta */
  const need = {};
  for (const u of G.units) {
    const [k, s] = LEG[u.type] && MO.leg_gu ? LEG[u.type] : MD[u.type] || MD.cru;
    u.k = k.replace('*', S[u.o].sty);
    u.s = s;
    const b = new THREE.Box3();
    for (const [, g] of MO[u.k].g) b.union(g.boundingBox);
    u.r = (Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2) * s;
    u.key = u.k + '|' + u.o;
    need[u.key] = (need[u.key] || 0) + 1;
  }
  const caps = t => G.units.filter(u => (u.team === t && BIG.has(u.type)) || (u.team === t && u.type === 'cru')).length,
    wild = t => G.units.some(u => u.team === t && u.o < -2),
    nF = t => (wild(t) || !caps(t) || (!caps(1 - t) && !G.units.some(u => u.team !== t)) ? 0 : Math.min(tier ? 4 : 9, caps(t) * 2));
  const fO = [0, 1].map(t => G.units.find(u => u.team === t && (u.type === 'cru' || BIG.has(u.type)))?.o);
  for (const k in need) {
    const [m, o] = k.split('|');
    K[k] = new Kind(m, +o, need[k] * 3);
    if (m === 'leg_gu') for (const q of ['gu', 'gp', 'gi']) K[q + o] = new Kind('leg_' + q, +o, need[k] * NG);
  }
  for (const t of [0, 1]) if (nF(t)) K['f' + t] = new Kind(S[fO[t]].sty + '_ft', fO[t], nF(t));
  const box = new THREE.Box3();
  {
    let q = (data.seed * 48271 + 7) % 2147483647;
    const r = (a = 1, b = 0) => b + ((q = (q * 16807) % 2147483647) / 2147483647) * (a - b),
      put = [];
    const tot = Math.sqrt(G.units.reduce((a, u) => a + u.r * u.r, 0)),
      k = cl(tot / 15, 0.42, 1.7);
    for (const u of [...G.units].sort((a, b) => b.r - a.r)) {
      const sg = u.team ? 1 : -1,
        civ = ['tro', 'col', 'car', 'exp'].includes(u.type);
      let g = 1,
        p;
      for (let i = 0; i < 900; i++) {
        if (i % 60 === 59) g *= 1.08;
        p = vec(
          sg * (3.2 + u.r * 0.8 + (civ ? 11 * k : 0) + r(15 * k * g)),
          2 + r(7 * k * g, -6 * k * g),
          -14 + r(17 * k * g, -20 * k * g),
        );
        if (p.distanceTo(PC) < RAD + 6 + u.r * 0.6) continue;
        if (put.every(o => o.p.distanceTo(p) > (o.r + u.r) * 0.92 + 1.2)) break;
      }
      u.home = p;
      u.yaw = (u.team ? Math.PI : 0) + r(0.28, -0.28);
      put.push({ p, r: u.r });
      box.expandByPoint(vec(p.x - u.r, p.y - u.r * 0.4, p.z - u.r));
      box.expandByPoint(vec(p.x + u.r, p.y + u.r * 0.4, p.z + u.r));
    }
    if (G.def0 > 0 && ![0, 1].every(t => G.units.some(u => u.team === t))) {
      box.expandByPoint(vec(8, -9, -20));
    }
  }
  const ctr = box.getCenter(vec()),
    bs = box.getSize(vec());
  sun.position.copy(ctr).addScaledVector(SUN, 90);
  sun.target.position.copy(ctr);
  {
    const r = Math.max(bs.x, bs.y, bs.z) * 0.62 + 4;
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 5, far: 180 });
  }
  const CD = { aco: 2.3, tit: 2.3, kyb: 2, cri_q: 1.4, mon: 1.5, est: 1.8, pbase: 1.8, des: 1.9, cri_s: 1.8, cru: 2.2 },
    NOGUN = { tro: 1, col: 1, car: 1, exp: 1 };
  class Ship {
    constructor(u) {
      Object.assign(this, { u, team: u.team, o: u.o, type: u.type, k: K[u.key], s: u.s, home: u.home, S: S[u.o], c: S[u.o].c });
      this.big = BIG.has(u.type);
      this.f = vec(Math.cos(u.yaw), 0, -Math.sin(u.yaw));
      this.p = this.home.clone();
      this.q = look(new Q(), this.f);
      this.m = new M4();
      this.r = this.k.h.x * this.s;
      this.ph = rnd(6.3);
      this.age = rnd(40);
      this.t = 0;
      this.dm = 0;
      this.cd = rnd(1.2, 0.1);
      this.fires = [];
      this.small = u.type === 'fra' || u.type === 'pir' || u.type === 'exp';
      this.st = u.warp ? 'wait' : 'ok';
      this.in = u.warp ? rnd(1.1, 0.15) : 0;
      this.fix = u.type === 'est' || u.type === 'pbase' || u.type === 'cri_q' || u.type === 'kyb' || (u.type === 'halo' && !MO.leg_gu);
      this.ko = vec();
      this.kv = vec();
      if (u.type === 'halo') this.big = true;
      if (u.k === 'leg_gu') {
        this.r = 3.2;
        L_.squad(this);
      }
      this.dy = this.big ? 2.6 : this.small ? 0.6 : 1.7;
    }
    path(o, t) {
      const p = this.ph;
      if (this.small) {
        const w = 0.16;
        return o.set(Math.cos(t * w + p) * 3.4, Math.sin(t * w * 1.7 + p) * 0.9, Math.sin(t * w + p) * 3.8).add(this.home);
      }
      return o
        .copy(this.home)
        .addScaledVector(this.f, this.fix ? 0 : Math.sin(t * 0.045 + p) * 1.4)
        .addScaledVector(Y, Math.sin(t * 0.13 + p) * 0.28);
    }
    step(dt) {
      this.t += dt;
      this.age += dt;
      if (this.st === 'wait') {
        if (this.t < this.in) return;
        this.st = 'jump';
        this.t = 0;
      }
      this.path(this.p, this.age);
      if (this.small) {
        this.path(v1, this.age + 0.2)
          .sub(this.p)
          .normalize();
        look(q1, v1);
        this.q.slerp(q1, 1 - Math.exp(-dt * 3));
      } else if (this.fix) {
        this.q.setFromAxisAngle(Y, this.age * (this.type === 'kyb' ? 0.03 : 0.07) + this.ph);
      } else {
        const mo = this.type === 'mon';
        q2.setFromAxisAngle(X, Math.sin(this.age * (mo ? 0.5 : 0.11) + this.ph) * (mo ? 0.22 : 0.05) + (mo ? 0 : this.team ? -0.42 : 0.3));
        this.q.copy(look(q1, this.f)).multiply(q2);
        if (mo) this.q.multiply(q2.setFromAxisAngle(vec(0, 0, 1), Math.sin(this.age * 0.4) * 0.12));
      }
      // empujones de los guerreros y retroceso del cañón
      this.ko.addScaledVector(this.kv, dt);
      this.kv.addScaledVector(this.ko, -dt * 5).multiplyScalar(Math.exp(-dt * 1.9));
      this.p.add(this.ko);
      if (this.u.k === 'leg_lu') L_.moon(this, dt);
      else if (this.u.k === 'leg_cr') L_.ring(this, dt);
      let sx = 1;
      if (this.st === 'jump') {
        const g = cl(this.t / 1.15),
          e = 1 - Math.pow(1 - g, 4);
        v1.copy(X).applyQuaternion(this.q);
        this.p.addScaledVector(v1, -(1 - e) * 190);
        sx = 1 + (1 - e) * 7;
        v2.copy(this.p).addScaledVector(v1, -60 * (1 - g) - 4);
        fx.line(v2, this.p, this.c, 3 * (1 - g) + 0.3, this.r * 0.12, 1.2);
        if (g >= 1) {
          this.st = 'ok';
          flash(this.p, this.s * 60, this.c);
        }
      }
      // daños: los que van a caer se rompen poco a poco; los demás reflejan el casco que conserva su bando
      const td = this.u.die,
        aim = td != null ? cl((clock - Math.max(T0, td - 6)) / Math.max(1, Math.min(6, td - T0))) : G.wear(this.o, clock);
      if (aim > this.dm) this.dm = Math.min(aim, this.dm + dt * 0.5);
      if (td != null && this.st === 'ok' && clock > td - (this.lg?.lg || this.lg?.st === 'gone' ? this.dy : this.lg ? -0.25 : this.dy))
        this.fall();
      if (this.st === 'dying') {
        const a = this.t * 0.12;
        q2.setFromAxisAngle(v1.set(0.6, 0.2, 1).normalize(), a * (this.ph > 3 ? 1 : -1));
        this.q.multiply(q2);
        this.p.y -= this.t * this.t * 0.12;
        if (clock >= td) this.blow();
      }
      if (this.W) {
        L_.heroes(this, dt);
        return;
      }
      this.m.compose(this.p, this.q, v1.set(this.s * sx, this.s, this.s));
      const dy = this.st === 'dying';
      this.k.add(this.m, 0, dy ? 1 : this.dm * 0.8, dy ? (Math.random() < 0.5 ? 0.1 : 0.8) : 1, this.ph);
      for (const e of this.k.e) {
        v1.copy(e.p).applyMatrix4(this.m);
        v2.set(-1, 0, 0).applyQuaternion(this.q);
        const pw = dy ? rnd(0.5) : 0.8 + Math.sin(clock * 31 + this.ph + e.p.z * 9) * 0.09,
          w = e.r * this.s;
        fx.glow(v1.addScaledVector(v2, w * 0.3), this.c, 0.75 * pw, w * 2.6);
        v3.copy(v1).addScaledVector(v2, w * (3.2 + pw * 2.4));
        fx.line(v3, v1, this.c, 1.1 * pw, w * 0.62, 1.3);
      }
      if (this.type === 'cri_q') fx.glow(this.p, this.c, 1.1 + Math.sin(clock * 2) * 0.3, this.r * 0.75);
      for (const f of this.fires)
        if (Math.random() < dt * 2.6) boom(v1.copy(f).applyMatrix4(this.m), rnd(0.7, 0.35) * (this.big ? 1.3 : 1), rnd(1.5, 0.8), 0.6);
      if (this.st === 'ok' && armed() && !NOGUN[this.type] && !this.busy && (this.cd -= dt) < 0) {
        this.cd = (CD[this.type] || 2) * rnd(1.35, 0.7);
        this.shoot();
      }
    }
    gun(o, to) {
      let b = null,
        bd = -1e9;
      for (let i = 0; i < 3; i++) {
        const g = pick(this.k.g);
        v3.copy(g).applyMatrix4(this.m);
        const d = -v3.distanceTo(to) + rnd(2);
        if (d > bd) {
          bd = d;
          b = g;
        }
      }
      return o.copy(b).applyMatrix4(this.m);
    }
    target() {
      const l = foes(this);
      if (!l.length) return null;
      return l
        .map(s => [s, s.p.distanceTo(this.p) * rnd(1.6, 0.5) * (s.u.die != null && s.u.die - clock < 3.5 ? 0.2 : NOGUN[s.type] ? 2.5 : 1)])
        .sort((a, b) => a[1] - b[1])[0][0];
    }
    shoot() {
      const t = (this.lt = this.target()),
        pl = defUp() && defT !== this.team;
      if (pl && (!t || Math.random() < 0.3)) return siege(this);
      if (!t) return;
      let r = Math.random(),
        w = 'laser';
      const W = this.S.wm || {};
      for (const k in W) {
        r -= W[k];
        if (r <= 0) {
          w = k;
          break;
        }
      }
      if (w === 'misil') {
        const n = this.type === 'cri_q' ? 9 : this.big ? 6 : this.small ? 2 : 4;
        for (let i = 0; i < n; i++) after(i * 0.13, () => this.st === 'ok' && t.st !== 'gone' && missile(this, t));
      } else if (w === 'cinetica') {
        const n = this.big ? 14 : this.small ? 5 : 9;
        for (let i = 0; i < n; i++) after(i * 0.055 + rnd(0.03), () => this.st === 'ok' && bolt(this, t, GUN, true));
      } else if ((this.big && Math.random() < 0.6) || (!this.small && Math.random() < 0.3)) beam(this, t);
      else {
        const n = this.big ? 9 : this.small ? 3 : 6;
        for (let i = 0; i < n; i++) after(i * 0.075 + rnd(0.05), () => this.st === 'ok' && bolt(this, t, this.c));
      }
    }
    hurt(d, pt, dir) {
      if (this.st !== 'ok') return;
      if (this.W) {
        fx.glow(pt, WHT, 2, 0.7);
        spray(pt, dir, 6);
        return;
      }
      const dw = this.u.die != null && this.u.die - clock < 2.6,
        dm = this.S.dm || {},
        r = Math.random();
      if (!dw && this.dm < 0.75 && !this.busy && r < (dm.escudo || 0)) {
        v1.copy(pt).applyMatrix4(m2.copy(this.m).invert()).sub(this.k.c).divide(this.k.h).normalize();
        if (shields.length < 44) shields.push({ s: this, d: v1.clone(), t: 0, k: d > 9 ? 1.25 : 0.75, du: d > 9 ? 0.9 : 0.55 });
        return;
      }
      spray(pt, dir, d > 9 ? 9 : 4);
      if (!dw && r < 0.55 + (dm.blindaje || 0) * 0.35) return;
      boom(pt, rnd(0.75, 0.4) * (d > 9 ? 1.5 : 1) * (this.small ? 0.7 : 1), rnd(0.9, 0.5), 0.1);
      if (this.fires.length < 6 && this.dm > 0.3 && Math.random() < 0.2)
        this.fires.push(v1.copy(pt).applyMatrix4(m2.copy(this.m).invert()).clone());
    }
    fall() {
      this.st = 'dying';
      this.t = 0;
      if (this.W) return;
      const n = this.big ? 13 : this.small ? 2 : 7;
      for (let i = 0; i < n; i++)
        after((this.dy * (i + rnd())) / n, () => {
          v1.set(rnd(0.9, -0.9), rnd(0.6, -0.6), rnd(0.6, -0.6)).multiply(this.k.h).add(this.k.c).applyMatrix4(this.m);
          boom(v1, this.r * rnd(0.26, 0.14), rnd(1.3, 0.7), 0.2);
          flash(v1, this.r * 7, HOT);
        });
    }
    blow() {
      if (this.st === 'gone') return;
      this.st = 'gone';
      if (this.W) {
        for (const w of this.live()) L_.heroDie(this, w);
        return;
      }
      const r = Math.min(this.r, 9),
        p = this.p;
      boom(p, r * 1.25, this.small ? 1.8 : 3, 0.15);
      if (!this.small)
        for (let i = 0; i < 6; i++) {
          const o = rv(r * 0.85).add(p);
          after(0.05 + i * 0.07, () => boom(o, r * rnd(0.6, 0.3), rnd(3.4, 2.4), 0.1));
        }
      pings.push({ p: p.clone(), t: 0, r: r * (this.small ? 3 : 4.2), q: look(new Q(), rv(1).setY(rnd(0.35, -0.35)).normalize()) });
      flash(p, r * r * 26, WHT, 1.1);
      shake = Math.max(shake, this.big ? 1 : this.small ? 0.15 : 0.5);
      on.snd?.(this.big ? 1 : this.small ? 0.35 : 0.65);
      for (let i = 0; i < (tier ? 14 : this.small ? 16 : 44); i++) {
        const v = rv(rnd(r * 1.5, r * 0.3));
        debris.push({
          p: p.clone().addScaledVector(v, 0.12),
          v,
          q: new Q().random(),
          w: rv(),
          sp: rnd(5, 1),
          s: rnd(0.05, 0.012) * r * rnd(1.6, 0.6),
          t: 0,
          d: rnd(9, 4),
        });
      }
      for (let i = 0; i < (tier ? 16 : 40); i++) spark(p, rv(rnd(r * 4.5, r)), rnd(1.5, 0.5));
      if (!this.small && wrecks.length < 14) {
        const x = rnd(0.8, -1.2) * this.k.h.x * 0.35;
        for (const c of [1, -1]) {
          v1.copy(X)
            .applyQuaternion(this.q)
            .multiplyScalar(c * rnd(0.75, 0.4));
          wrecks.push({
            K: this.k,
            c,
            x,
            p: p.clone(),
            q: this.q.clone(),
            v: v1.clone().add(rv(0.2)),
            w: rv(),
            sp: rnd(0.22, 0.09),
            s: this.s,
            t: 0,
            h: 1,
            r,
          });
        }
      }
    }
  }
  const L_ = leyendas({
    fx,
    look,
    K,
    Q,
    ships,
    PC,
    RAD,
    T0,
    D,
    R: R_,
    def0: G.def0,
    defT,
    defUp,
    armed,
    site,
    strike,
    boom,
    flash,
    spark,
    spray,
    after,
    t: () => clock,
    quake: k => {
      shake = Math.max(shake, k);
    },
    snd: k => on.snd?.(k),
    ping: (p, r, n) => pings.push({ p: p.clone(), t: 0, r, q: look(new Q(), n) }),
  });
  /* golpes y armas */
  const ell = (s, o, d, k = 1) => {
    m2.copy(s.m).invert();
    v3.copy(o).applyMatrix4(m2).sub(s.k.c).divide(s.k.h).divideScalar(k);
    v4.copy(d).transformDirection(m2);
    const sc = v2
      .copy(d)
      .applyMatrix4(m1.copy(m2).setPosition(0, 0, 0))
      .length();
    v4.multiplyScalar(sc).divide(s.k.h).divideScalar(k);
    const a = v4.dot(v4),
      b = v3.dot(v4),
      c = v3.dot(v3) - 1,
      E = b * b - a * c;
    return E < 0 ? null : (-b - Math.sqrt(E)) / a;
  };
  const shK = t => ((t.S.dm?.escudo || 0) > 0.3 && t.dm < 0.75 ? SHK : 0.62);
  function aim(o, t) {
    if (t.W) {
      const g = t.live(),
        p = (g.length ? pick(g).p : t.p).clone(),
        d = p.sub(o),
        L = d.length();
      return { d: d.divideScalar(L), h: L, L };
    }
    const p = v1.set(rnd(0.75, -0.75), rnd(0.4, -0.4), rnd(0.5, -0.5)).multiply(t.k.h).add(t.k.c).applyMatrix4(t.m).clone(),
      d = p.sub(o),
      L = d.length();
    d.divideScalar(L);
    let h = ell(t, o, d, shK(t));
    if (h === null || h < 0) h = L;
    return { d, h, L };
  }
  function bolt(sh, t, c, kin) {
    if (t.st === 'gone') return;
    const o = sh.gun(vec(), t.p),
      a = aim(o, t),
      miss = Math.random() < (kin ? 0.24 : 0.14),
      big = sh.big;
    if (miss) a.d.add(rv(0.07)).normalize();
    bolts.push({
      p: o,
      d: a.d,
      sp: kin ? 64 : big ? 46 : 52,
      left: miss ? a.L + 45 : a.h,
      t,
      miss,
      c,
      l: kin ? 0.9 : big ? 1.9 : 1.25,
      w: kin ? 0.04 : big ? 0.085 : 0.055,
      dm: big ? 5 : 4,
    });
    fx.glow(o, c, kin ? 1.5 : 2.4, big ? 0.6 : 0.4);
  }
  function beam(sh, t) {
    const o = sh.k.main && Math.random() < 0.7 ? sh.k.main : pick(sh.k.g);
    beams.push({
      sh,
      g: o,
      t,
      off: vec(rnd(0.5, -0.5), rnd(0.3, -0.3), rnd(0.3, -0.3)),
      e: 0,
      du: 1.05,
      c: sh.c,
      w: o === sh.k.main ? 0.19 : 0.12,
      tk: 0,
    });
  }
  function missile(sh, t) {
    const o = sh.gun(vec(), t.p),
      v = v1
        .set(rnd(0.4, -0.2), rnd(1, 0.4) * (Math.random() < 0.5 ? 1 : -1), rnd(0.8, -0.8))
        .applyQuaternion(sh.q)
        .multiplyScalar(6)
        .clone();
    missiles.push({ p: o, v, t, e: 0, tr: [], c: sh.c.clone().lerp(WHT, 0.35), cut: Math.random() < (t.S.dm?.punto || 0) * 0.7 });
  }
  function boom(p, s, d = 1, kind = 0) {
    if (booms.length < 108) booms.push({ p: p.clone(), s, d, t: 0, sd: rnd(9), k: kind });
  }
  function flash(p, i, c = HOT, d = 0.5) {
    flashes.push({ p: p.clone(), i, c, t: 0, d });
  }
  function spark(p, v, d) {
    if (sparks.length < (tier ? 180 : 520)) sparks.push({ p: p.clone(), v, d, t: 0 });
  }
  function spray(p, dir, n) {
    for (let i = 0; i < (tier ? n / 2 : n); i++) spark(p, rv(rnd(5, 1)).addScaledVector(dir, -3), rnd(0.8, 0.25));
  }
  /* planeta: defensas de superficie y asedio */
  const up = p => v1.copy(p).sub(PC).normalize();
  // punto de la superficie bajo la flota, en la cara que se ve
  function site() {
    return vec(rnd(26, -34) + ctr.x * 0.4, 0, rnd(20, -26) - 26)
      .setY(-6)
      .sub(PC)
      .setLength(RAD)
      .add(PC);
  }
  function strike(p, s) {
    planet.hit(p, s, clock);
    const u = up(p).clone();
    boom(v2.copy(p).addScaledVector(u, s * 0.25), s * 1.15, 3.2 + s * 0.7, 1);
    if (s > 1.2) {
      for (let i = 0; i < 4; i++)
        after(0.15 + i * 0.22, () =>
          boom(
            v2
              .copy(p)
              .addScaledVector(u, s * (0.3 + i * 0.28))
              .add(rv(s * 0.45)),
            s * rnd(0.8, 0.5),
            rnd(4, 2.6),
            1,
          ),
        );
      for (let i = 0; i < 12; i++) spark(p, rv(s * 2.2).addScaledVector(u, s * 2.6), rnd(1.4, 0.6));
    }
    flash(v2.copy(p).addScaledVector(u, s * 2.5), s * s * 90, HOT, 0.9);
    if (s > 2) {
      shake = Math.max(shake, s * 0.16);
      on.snd?.(0.45);
    }
  }
  function siege(sh) {
    const p = site(),
      o = () => (sh.st === 'gone' ? sh.p.clone() : sh.gun(vec(), p));
    if (sh.big && Math.random() < 0.5) lances.push({ o, p, c: sh.c, e: 0, du: 0.85, s: rnd(1.5, 1), hit: false });
    else
      for (let i = 0; i < 4; i++)
        after(i * 0.16, () =>
          shells.push({
            a: o(),
            b: p.clone().add(rv(2.4)).sub(PC).setLength(RAD).add(PC),
            t: 0,
            d: rnd(1.5, 1.15),
            s: rnd(0.85, 0.4),
            c: sh.c,
          }),
        );
  }
  function flak() {
    const t = pick(ships.filter(s => s.team !== defT && s.st === 'ok'));
    if (!t) return;
    const p = site(),
      c = S[data.planet.owner].c;
    for (let i = 0; i < 5; i++)
      after(i * 0.12, () => {
        if (t.st !== 'ok') return;
        const o = p.clone().addScaledVector(up(p), 0.1),
          a = aim(o, t);
        bolts.push({ p: o, d: a.d, sp: 46, left: a.h, t, c, l: 2.8, w: 0.08, dm: 4 });
        fx.glow(o, c, 2, 0.9);
      });
  }
  /* cazas de escolta (decorado: no cuentan como naves) */
  class Fighter {
    constructor(t) {
      this.t = t;
      this.p = vec();
      this.v = vec();
      this.q = new Q();
      this.tr = [];
      this.dead = 0;
      this.spawn(true);
    }
    spawn(first) {
      const h = pick(ships.filter(s => s.team === this.t && !s.small && s.st === 'ok'));
      if (!h) {
        this.dead = 1;
        this.off = true;
        return;
      }
      this.off = false;
      this.p.copy(h.p).add(rv(first ? 9 : 1.5));
      this.v.copy(rv(6));
      this.tr.length = 0;
      this.trt = 0;
      this.tt = 0;
      this.fr = 0;
      this.brk = 0;
      this.dead = 0;
      this.sp = rnd(8.6, 6.4);
    }
    step(dt) {
      if (this.dead > 0) {
        this.dead -= dt;
        if (this.dead <= 0) this.spawn();
        return;
      }
      const p = this.p;
      this.tt -= dt;
      if (this.tt < 0 || !this.tg || this.tg.dead > 0 || this.tg.st === 'gone') {
        this.tt = rnd(7, 3);
        const l = [...fighters.filter(f => f.t !== this.t && !(f.dead > 0)), ...ships.filter(s => s.team !== this.t && s.st === 'ok')];
        this.tg = l.length ? l.map(f => [f, f.p.distanceToSquared(p) * rnd(2, 0.5)]).sort((a, b) => a[1] - b[1])[0][0] : null;
      }
      const g = this.tg,
        w = v1;
      if (this.brk > 0) {
        this.brk -= dt;
        w.copy(this.way).sub(p);
      } else if (g) {
        w.copy(g.p).sub(p);
        if (w.length() < (g.r ? g.r * 0.7 + 1.6 : 1.3)) {
          this.brk = rnd(1.5, 0.7);
          this.way = p.clone().add(rv(14)).addScaledVector(this.v, 1.2);
        }
      } else
        w.copy(ctr)
          .add(v4.set(Math.sin(clock * 0.3 + this.sp * 9) * 12, 3, Math.cos(clock * 0.3 + this.sp * 9) * 12))
          .sub(p);
      const L = w.length() || 1;
      w.divideScalar(L);
      const ac = v2.copy(w).multiplyScalar(this.sp).sub(this.v).multiplyScalar(1.9);
      for (const s of ships) {
        if (s.small || s.st === 'gone') continue;
        v3.copy(p).sub(s.p);
        const d = v3.length(),
          r = s.r * 0.62 + 1;
        if (d < r) ac.addScaledVector(v3, ((r - d) * 9) / d);
      }
      v3.copy(p).sub(PC);
      const h = v3.length();
      if (h < RAD + 4) ac.addScaledVector(v3, 20 / h);
      ac.clampLength(0, 13);
      this.v.addScaledVector(ac, dt).clampLength(4.5, this.sp * 1.12);
      p.addScaledVector(this.v, dt);
      v3.copy(this.v).normalize();
      const al = v3.dot(w);
      look(q1, v3.clone(), v4.copy(ac).multiplyScalar(0.09).add(Y).normalize().clone());
      this.q.slerp(q1, 1 - Math.exp(-dt * 8));
      K['f' + this.t].add(m1.compose(p, this.q, v4.setScalar(0.72)));
      this.trt -= dt;
      if (this.trt < 0) {
        this.trt = 0.05;
        this.tr.unshift(p.clone());
        if (this.tr.length > (tier ? 6 : 11)) this.tr.pop();
      }
      const c = S[fO[this.t]].c;
      let a = p;
      const n = this.tr.length;
      for (let i = 0; i < n; i++) {
        const b = this.tr[i];
        fx.line(b, a, c, 0.62 * (1 - i / n), 0.035, -1);
        a = b;
      }
      fx.glow(p, c, 0.8, 0.2);
      this.fr -= dt;
      if (g && armed() && this.brk <= 0 && L < 11 && al > 0.93 && this.fr < 0) {
        this.fr = 0.11;
        bolts.push({ p: p.clone(), d: w.copy(g.p).sub(p).normalize().clone(), sp: 34, left: L, t: null, c, l: 0.6, w: 0.028, dm: 0 });
        if (!g.r && Math.random() < 0.045) after(L / 34, () => g.dead <= 0 && g.kill());
      }
    }
    kill() {
      this.dead = rnd(4, 1.5);
      boom(this.p, rnd(0.75, 0.5), 0.9, 0.1);
      for (let i = 0; i < 6; i++) spark(this.p, rv(4).addScaledVector(this.v, 0.5), rnd(0.8, 0.3));
    }
  }
  /* cámara: un director elige el plano; arrastrar o usar la rueda toma el mando unos segundos */
  const asp = () => innerWidth / innerHeight,
    fit = () => {
      const f = Math.tan((cam.fov * Math.PI) / 360);
      return cl(Math.max((bs.y * 0.75) / f, (bs.x * 0.5 + 2) / (f * asp())) + bs.z * 0.38, 16, 120);
    },
    view = { t: ctr.clone(), d: 0, a: 0, e: 0.12 },
    goal = { t: ctr.clone(), d: 0, a: 0, e: 0.12 };
  let hand = 0,
    shot = -1,
    shotS = null;
  const v5 = vec();
  let cut = null,
    slow_ = 1;
  function direct() {
    const e = L_.shot(clock);
    if (e) {
      const [t, n, d] = e.f(),
        tall = asp() < 0.8;
      goal.t.copy(t);
      goal.d = d * (tall ? 1.5 : 1);
      goal.a = Math.atan2(n.x, n.z);
      goal.e = Math.asin(cl(n.y, -1, 1));
      slow_ = calm ? 1 : e.s || 1;
      if (cut !== e.id || e.pega) {
        if (e.pega && cut === e.id) {
          view.t.copy(goal.t);
          const k = 0.1;
          let q = goal.a - view.a;
          q = Math.atan2(Math.sin(q), Math.cos(q));
          view.a += q * k;
          view.e += (goal.e - view.e) * k;
          view.d += (goal.d - view.d) * k;
          goal.a = view.a;
          goal.e = view.e;
          goal.d = view.d;
          return;
        }
        cut = e.id;
        view.t.copy(goal.t);
        view.d = goal.d * 1.12;
        view.a = goal.a - 0.1;
        view.e = goal.e;
      }
      return;
    }
    slow_ = 1;
    if (cut != null) {
      cut = null;
      shot = -9;
    }
    const tall = asp() < 0.8,
      w = fit() * (tall ? 1.16 : 1),
      r = clock < T0 ? -1 : Math.min(R_, Math.floor((clock - T0) / D));
    if (r !== shot) {
      shot = r;
      const v = ships
        .filter(s => s.u.die != null && !s.small && s.st !== 'gone' && s.u.die > clock + 0.6 && s.u.die < clock + D + 0.3)
        .sort((a, b) => b.r - a.r)[0];
      shotS = null;
      if (r < 0 || r >= R_ || r % 3 === 0) {
        goal.a = r < 0 ? -0.5 : r >= R_ ? 0.45 : rnd(0.5, -0.5);
        goal.e = r < 0 ? 0.1 : rnd(0.26, 0.06);
        goal.d = w * (r < 0 ? 1.12 : 1);
        goal.t.copy(ctr);
      } else if (v && r % 3 === 2) {
        shotS = v;
        goal.d = Math.max(13, v.r * 4.2) * (tall ? 1.5 : 1);
        goal.a = (v.team ? -1 : 1) * rnd(0.75, 0.35);
        goal.e = rnd(0.3, 0.1);
      } else {
        const s = r % 2 ? 1 : -1;
        goal.a = s * rnd(1.05, 0.7);
        goal.e = rnd(0.34, 0.16);
        goal.d = w * (tall ? 0.92 : 0.72);
        goal.t.copy(ctr).add(vec(s * bs.x * 0.12, 0, bs.z * 0.12));
      }
    }
    if (shotS && shotS.st !== 'gone') goal.t.copy(shotS.p);
  }
  /* espectador: la cámara va detrás de una nave o de un guerrero; arrastrar gira a su alrededor y la rueda acerca. Si cae, se ve la explosión y se pasa a otra igual */
  let fol = null;
  const wrap = q => Math.atan2(Math.sin(q), Math.cos(q)),
    vivo = x => (x.w ? !x.w.dead : x.s.st !== 'gone'),
    iguales = s =>
      ships.filter(x => x.o === s.o && x.type === s.type).flatMap(x => (x.W ? x.W.map(w => ({ s: x, w })) : [{ s: x, w: null }]));
  function follow(x) {
    if (!x) {
      if (!fol) return;
      fol = null;
      hand = 0;
      cut = null;
      shot = -9;
      on.follow?.(null);
      return;
    }
    const { s, w } = x,
      a = w ? view.a : Math.atan2(-s.f.x, -s.f.z);
    fol = {
      s,
      w,
      i: ships.indexOf(s),
      j: w ? w.i : -1,
      p: (w ? w.p : s.p).clone(),
      a,
      da: w ? 0.35 : (s.team ? -1 : 1) * 0.55,
      e: w ? 0.12 : 0.15,
      c: 0,
      ct: 0,
      sd: 0,
      z: fol && !fol.w === !w ? fol.z : 1,
      pe: 0,
      up: 0,
      x: 0,
      k: 0,
      from: { t: view.t.clone(), d: view.d, a: view.a, e: view.e },
    };
    cut = null;
    slow_ = 1;
    hand = 0;
    aviso();
  }
  // de un tipo se empieza por la nave que más va a durar
  function byType(o, type) {
    const l = ships
      .filter(s => s.o === o && s.type === type)
      .flatMap(s => iguales(s).filter(x => x.s === s))
      .filter(vivo)
      .sort((a, b) => (b.s.u.die ?? 1e9) - (a.s.u.die ?? 1e9));
    if (l[0]) follow(l[0]);
  }
  function cycle(n) {
    if (!fol) {
      const s = ships.filter(s => s.st !== 'gone').sort((a, b) => a.team - b.team || b.r - a.r)[0];
      if (s) follow(iguales(s).filter(vivo)[0]);
      return;
    }
    const l = iguales(fol.s),
      i = l.findIndex(x => x.s === fol.s && x.w === fol.w);
    for (let k = 1; k <= l.length; k++) {
      const x = l[(i + n * k + l.length * k) % l.length];
      if (vivo(x)) {
        if (x.s !== fol.s || x.w !== fol.w) follow(x);
        return;
      }
    }
  }
  function aviso() {
    const { s, w } = fol,
      l = iguales(s).filter(vivo),
      i = l.findIndex(x => x.s === s && x.w === w),
      t = w ? w.tg : s.lt;
    on.follow?.({
      o: s.o,
      type: s.type,
      n: i + 1,
      of: l.length,
      hull: vivo(fol) ? (s.st === 'dying' && !w ? 0 : w ? 1 : 1 - s.dm) : 0,
      w: !!w,
      tg: vivo(fol) && t && t.st !== 'gone' && armed() && !NOGUN[s.type] ? { o: t.o, type: t.type } : null,
    });
  }
  const tapa = (p, n, d) =>
    ships.some(
      s =>
        s !== fol.s &&
        !s.small &&
        !s.W &&
        (s.st === 'ok' || s.st === 'dying') &&
        (h => h !== null && h > 0 && h < d + 1)(ell(s, p, n, 1.1)),
    );
  function chase(dt) {
    const F = fol,
      { s, w } = F,
      ok = vivo(F),
      R = w ? 1.7 : s.r;
    if (!ok) {
      F.x += dt;
      if (F.x > 2.6) {
        const l = iguales(s).filter(vivo);
        return follow(
          l.sort((a, b) => (a.w ? a.w.p : a.s.p).distanceToSquared(F.p) - (b.w ? b.w.p : b.s.p).distanceToSquared(F.p))[0] || null,
        );
      }
    } else {
      if (w) F.p.copy(w.p);
      else if (s.st === 'wait' || s.st === 'jump') s.path(F.p, s.age);
      else F.p.copy(s.p);
      const h = v1.copy(s.f);
      let k = 1.6;
      if (w) {
        k = 2.6;
        if (w.tg && w.tg.st !== 'gone') {
          h.copy(w.tg.p).sub(w.p);
          if (h.length() < w.tg.r * 0.8 + 2) h.set(0, 0, 0);
        } else if (w.v.lengthSq() > 9) h.copy(w.v);
      } else if (s.small) h.copy(X).applyQuaternion(s.q);
      if (h.lengthSq() > 0.01) {
        h.normalize();
        if (Math.hypot(h.x, h.z) > 0.25) F.a += cl(wrap(Math.atan2(-h.x, -h.z) - F.a) * (1 - Math.exp(-dt * k)), -dt * 2.6, dt * 2.6);
        F.pe = lerp(F.pe, w ? -Math.asin(cl(h.y, -1, 1)) * 0.7 : 0, 1 - Math.exp(-dt * k));
      }
    }
    const d = Math.max(w ? 8.2 : 5, R * 4.5) * (asp() < 0.8 ? 1.5 : 1) * F.z * (ok ? 1 : 1.35),
      e = cl(F.e + F.pe, -1.2, 1.35),
      n = (a, u) => vec(Math.sin(a) * Math.cos(u), Math.sin(u), Math.cos(a) * Math.cos(u));
    // si otra nave tapa la vista un rato, la cámara busca otro lado o sube un poco
    const SX = [
        [0, 0],
        [-2 * F.da, 0],
        [0, 0.28],
        [-2 * F.da, 0.28],
        [F.da * 0.9, 0.1],
        [-2.9 * F.da, 0.1],
        [0, 0.6],
      ],
      mal = ([x, u]) => tapa(F.p, n(F.a + F.da + x, e + u), d);
    F.ct = mal(SX[F.c]) ? F.ct + dt : 0;
    if (F.ct > (w ? 0.12 : 0.35) || !F.k) {
      const i = SX.findIndex(c => !mal(c));
      if (i >= 0) F.c = i;
      F.ct = 0;
      if (!F.k) {
        F.sd = SX[F.c][0];
        F.up = SX[F.c][1];
      }
    }
    {
      const q = 1 - Math.exp(-dt * (w ? 4 : 1.6));
      F.sd = lerp(F.sd, SX[F.c][0], q);
      F.up = lerp(F.up, SX[F.c][1], q);
    }
    const a = F.a + F.da + F.sd;
    // con los guerreros, si aun así hay un casco en medio, la cámara se acerca
    let dw = d;
    if (w) {
      const N = n(a, cl(e + F.up, -1.2, 1.4));
      for (const s of ships)
        if (!s.W && (s.st === 'ok' || s.st === 'dying')) {
          const h = ell(s, F.p, N, 1.12);
          if (h !== null && h > 0 && h < dw) dw = Math.max(3.6, h - 0.3);
        }
      F.dw = F.dw == null ? dw : lerp(F.dw, dw, 1 - Math.exp(-dt * (dw < F.dw ? 14 : 2.2)));
      dw = F.dw;
    }
    const t = v5
      .set(-Math.sin(F.a), 0.1, -Math.cos(F.a))
      .multiplyScalar(ok ? d * (w ? 0.1 : 0.17) : 0)
      .add(F.p);
    F.k = Math.min(1, F.k + dt / (calm ? 0.01 : 0.9));
    const u = sm(F.k),
      f = F.from;
    view.t.lerpVectors(f.t, t, u);
    view.d = lerp(f.d, dw, u);
    view.a = f.a + wrap(a - f.a) * u;
    view.e = lerp(f.e, cl(e + F.up, -1.2, 1.4), u);
  }
  function camera(dt, sim) {
    hand = Math.max(0, hand - dt);
    if (fol) chase(dt);
    else if (!hand) {
      direct();
      if (!calm && cut == null) goal.a += sim * 0.012;
      const k = 1 - Math.exp(-dt * (calm ? 9 : 1.35));
      view.t.lerp(goal.t, k);
      view.d = lerp(view.d, goal.d, k);
      view.a = lerp(view.a, goal.a, k);
      view.e = lerp(view.e, goal.e, k);
    }
    cam.position
      .set(Math.sin(view.a) * Math.cos(view.e), Math.sin(view.e), Math.cos(view.a) * Math.cos(view.e))
      .multiplyScalar(view.d)
      .add(view.t);
    v1.copy(cam.position).sub(PC);
    if (v1.length() < RAD + 3) cam.position.copy(v1.setLength(RAD + 3).add(PC));
    if (shake > 0 && !calm && sim) {
      const q = shake * shake * 0.2 * (fol ? Math.min(1, view.d / 30) : 1);
      cam.position.x += Math.sin(clock * 47) * q;
      cam.position.y += Math.sin(clock * 53 + 1) * q;
    }
    shake = Math.max(0, shake - dt * 1.1);
    cam.lookAt(view.t);
    cam.updateMatrixWorld();
  }
  const pt = new Map(),
    ray = new THREE.Raycaster(),
    nd = new THREE.Vector2();
  let mx = 0,
    my = 0,
    mon = false,
    hv = null,
    pinch = 0,
    clic = null;
  const ev = {
    pointerdown(e) {
      pt.set(e.pointerId, [e.clientX, e.clientY]);
      clic = [e.clientX, e.clientY];
      cv.setPointerCapture?.(e.pointerId);
      pinch = 0;
    },
    pointerup(e) {
      pt.delete(e.pointerId);
      pinch = 0;
      if (clic && !e.button && !pt.size) {
        mx = e.clientX;
        my = e.clientY;
        const x = under(true);
        if (x) follow(x);
      }
      clic = null;
    },
    pointercancel(e) {
      pt.delete(e.pointerId);
    },
    pointerleave() {
      mon = false;
    },
    pointermove(e) {
      mx = e.clientX;
      my = e.clientY;
      mon = e.pointerType === 'mouse';
      const a = pt.get(e.pointerId);
      if (!a) return;
      const dx = e.clientX - a[0],
        dy = e.clientY - a[1];
      pt.set(e.pointerId, [e.clientX, e.clientY]);
      if (clic && Math.hypot(e.clientX - clic[0], e.clientY - clic[1]) > 5) clic = null;
      if (clic && fol) return;
      hand = 7;
      if (pt.size > 1) {
        const [p, q] = [...pt.values()],
          d = Math.hypot(p[0] - q[0], p[1] - q[1]);
        if (pinch) zoom(pinch / d);
        pinch = d;
        clic = null;
        return;
      }
      if (fol) {
        fol.da -= dx * 0.005;
        fol.e = cl(fol.e + dy * 0.004, -0.9, 1.35);
        return;
      }
      view.a -= dx * 0.005;
      view.e = cl(view.e + dy * 0.004, -0.35, 1.35);
    },
    wheel(e) {
      e.preventDefault();
      hand = 7;
      zoom(Math.exp(e.deltaY * 0.0011));
    },
  };
  const zoom = k => {
    if (fol) fol.z = cl(fol.z * k, 0.5, 6);
    else view.d = cl(view.d * k, 7, 150);
  };
  for (const k in ev) cv.addEventListener(k, ev[k], { passive: false });
  function under(c) {
    if (!c && (!mon || pt.size)) return null;
    ray.setFromCamera(nd.set((mx / innerWidth) * 2 - 1, 1 - (my / innerHeight) * 2), cam);
    let b = null,
      z = 1e9;
    for (const s of ships) {
      if (s.st !== 'ok') continue;
      if (s.W) {
        for (const w of s.live()) {
          const h = v5.copy(w.p).sub(ray.ray.origin).dot(ray.ray.direction);
          if (h > 0 && h < z && ray.ray.distanceToPoint(w.p) < Math.max(1, h * 0.016)) {
            z = h;
            b = { s, w };
          }
        }
        continue;
      }
      const h = ell(s, ray.ray.origin, ray.ray.direction.clone(), 1.15);
      if (h !== null && h > 0 && h < z) {
        z = h;
        b = { s, w: null };
      }
    }
    return b;
  }
  /* imagen */
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: tier ? 0 : 4 }),
    comp = new EffectComposer(R, rt),
    bloom = new UnrealBloomPass(new THREE.Vector2(2, 2), 0.5, 0.6, 1);
  comp.addPass(new RenderPass(scene, cam));
  comp.addPass(bloom);
  comp.addPass(new OutputPass());
  let pr = Math.min(devicePixelRatio, tier ? (small ? 1.25 : 0.85) : 1.75);
  function size() {
    R.setPixelRatio(pr);
    R.setSize(innerWidth, innerHeight, false);
    comp.setPixelRatio(pr);
    comp.setSize(innerWidth, innerHeight);
    cam.aspect = asp();
    cam.fov = asp() < 0.8 ? 56 : 34;
    cam.updateProjectionMatrix();
    shot = -9;
  }
  addEventListener('resize', size);
  size();
  const lights = Array.from({ length: tier ? 1 : 3 }, () => {
    const l = new THREE.PointLight('#fff', 0, 70, 1.6);
    scene.add(l);
    return l;
  });
  const chunk = (() => {
    const g = new THREE.IcosahedronGeometry(1, 0),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 1.5, p.getY(i) * 0.45, p.getZ(i) * 0.8);
    g.computeVertexNormals();
    const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: '#2c2f34', metalness: 0.6, roughness: 0.6 }), 400);
    m.frustumCulled = false;
    m.setColorAt(0, new C3());
    m.material.onBeforeCompile = s => {
      s.fragmentShader = s.fragmentShader
        .replace('#include <color_fragment>', 'float ht=vColor.r;')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vec3(3.,.7,.1)*ht*ht;');
    };
    m.material.customProgramCacheKey = () => 'restos';
    scene.add(m);
    return m;
  })();
  const wave = (() => {
    const m = new THREE.InstancedMesh(
      new THREE.RingGeometry(0.78, 1, 96, 3),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        vertexShader:
          'varying vec2 p;varying float t;void main(){p=position.xy;t=instanceColor.r;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
        fragmentShader:
          'varying vec2 p;varying float t;void main(){float r=length(p);gl_FragColor=vec4(vec3(1.,.72,.5)*pow(smoothstep(.78,.98,r),2.)*smoothstep(1.,.97,r)*t*t*1.6,1.);}',
      }),
      12,
    );
    m.frustumCulled = false;
    m.setColorAt(0, new C3());
    m.renderOrder = 12;
    scene.add(m);
    return m;
  })();
  let nf = 1;
  function tick(dt) {
    clock += dt;
    for (let i = later.length; i--;)
      if (later[i].t <= clock) {
        const f = later[i].f;
        later.splice(i, 1);
        f();
      }
    while (G.hits.length > hi && G.hits[hi] <= clock) {
      hi++;
      strike(site(), rnd(2.6, 1.7));
    }
    if (defUp() && armed() && (nf -= dt) < 0) {
      nf = rnd(1.5, 0.7);
      flak();
    }
    for (const s of ships) if (s.st !== 'gone') s.step(dt);
    for (const f of fighters) f.step(dt);
    L_.step(dt);
    for (let i = wrecks.length; i--;) {
      const w = wrecks[i];
      w.t += dt;
      w.h = Math.max(0.25, 1 - w.t / 14);
      v1.copy(PC).sub(w.p);
      const d = v1.length();
      w.v.addScaledVector(v1, (dt * (0.1 + w.t * 0.055)) / d);
      w.p.addScaledVector(w.v, dt * (1 + w.t * 0.12));
      w.q.premultiply(q1.setFromAxisAngle(v2.copy(w.w).normalize(), dt * w.sp));
      m1.compose(w.p, w.q, v2.setScalar(w.s));
      w.K.add(m1, w.c, w.h, w.t < 1.4 && Math.random() < 0.4 ? 0.7 : 0, w.x);
      const en = cl((RAD + 9 - d) / 7);
      if (Math.random() < dt * (w.t < 7 ? 3.2 : 1.2 + en * 9)) {
        v3.set(w.x, 0, 0).add(rv(0.7)).applyMatrix4(m1);
        boom(v3, w.r * rnd(0.2, 0.1) * (1 + en), rnd(2.2, 1.1), 0.8);
      }
      if (en > 0) {
        v3.copy(w.v).normalize();
        v4.copy(w.p).addScaledVector(v3, -w.r * (2 + en * 5));
        fx.line(v4, w.p, EMB, 2.4 * en, w.r * 0.34, 1.4);
        fx.glow(w.p, HOT, 1.3 * en, w.r * 1.5);
      }
      if (d < RAD + 0.3) {
        strike(w.p.clone().sub(PC).setLength(RAD).add(PC), w.r * 0.42);
        wrecks.splice(i, 1);
      } else if (w.t > 60) wrecks.splice(i, 1);
    }
    for (let i = bolts.length; i--;) {
      const b = bolts[i],
        s = Math.min(b.sp * dt, b.left);
      b.p.addScaledVector(b.d, s);
      b.left -= b.sp * dt;
      v1.copy(b.p).addScaledVector(b.d, -b.l);
      fx.line(v1, b.p, b.c, 3.2 * (b.miss ? cl(b.left / 25) : 1), b.w, 0.7);
      if (b.left <= 0) {
        bolts.splice(i, 1);
        if (b.t && !b.miss) b.t.hurt(b.dm, b.p, b.d);
      }
    }
    for (let i = beams.length; i--;) {
      const b = beams[i];
      b.e += dt;
      if (b.e > b.du || b.sh.st !== 'ok' || b.t.st === 'gone') {
        beams.splice(i, 1);
        continue;
      }
      const o = v1.copy(b.g).applyMatrix4(b.sh.m).clone(),
        p = b.t.W ? (b.t.live()[0] || b.t).p.clone() : vec().copy(b.off).multiply(b.t.k.h).add(b.t.k.c).applyMatrix4(b.t.m),
        d = p.clone().sub(o),
        L = d.length();
      d.divideScalar(L);
      let h = ell(b.t, o, d, shK(b.t));
      if (h === null || h < 0) h = L;
      p.copy(o).addScaledVector(d, h);
      const c = cl(b.e / 0.22),
        k = b.e < 0.22 ? c * c * 0.25 : sm((b.du - b.e) / 0.25) * (1 + Math.sin(clock * 70) * 0.12);
      fx.glow(o, b.c, b.e < 0.22 ? c * 3 : 2 * k, b.w * (b.e < 0.22 ? 3 + c * 4 : 6));
      if (b.e > 0.18) {
        fx.line(o, p, b.c, 2.6 * k, b.w, -1);
        fx.glow(p, b.c, 3 * k, b.w * 9);
        if ((b.tk -= dt) < 0) {
          b.tk = 0.13;
          b.t.hurt(9.5, p, d);
          if (Math.random() < 0.4) flash(p, 26, b.c, 0.2);
        }
      }
    }
    for (let i = missiles.length; i--;) {
      const m = missiles[i];
      m.e += dt;
      const w = v1.copy(m.t.p).sub(m.p),
        L = w.length();
      w.divideScalar(L);
      m.v.lerp(w.multiplyScalar(9 + m.e * 13), 1 - Math.exp(-dt * (0.7 + m.e * 1.7)));
      m.p.addScaledVector(m.v, dt);
      m.tr.unshift(m.p.clone());
      if (m.tr.length > 26) m.tr.pop();
      let a = m.p;
      for (let j = 1; j < m.tr.length; j += 2) {
        fx.line(m.tr[j], a, m.c, 0.55 * (1 - j / 26), 0.05 + j * 0.004, -1);
        a = m.tr[j];
      }
      fx.glow(m.p, m.c, 2, 0.32);
      // la defensa de punto derriba parte de los misiles antes de llegar
      if (m.cut && L < m.t.r + 4.5 && m.t.st === 'ok') {
        const o = m.t.gun(vec(), m.p);
        for (let j = 0; j < 3; j++) fx.line(o, m.p, m.t.c, 2.4, 0.03, -1);
        boom(m.p, 0.55, 0.8, 0.1);
        missiles.splice(i, 1);
        continue;
      }
      if (L < m.t.r * 0.55 + 0.5 || m.e > 6 || m.t.st === 'gone') {
        boom(m.p, 0.95, 1.1, 0.2);
        if (L < m.t.r + 1 && m.t.st === 'ok') {
          m.t.hurt(11, m.p, w.copy(m.v).normalize().clone());
          flash(m.p, 24);
        }
        missiles.splice(i, 1);
      }
    }
    for (let i = lances.length; i--;) {
      const b = lances[i];
      b.e += dt;
      if (b.e > b.du) {
        lances.splice(i, 1);
        continue;
      }
      if (!b.a) b.a = b.o();
      const k = b.e < 0.25 ? b.e : sm((b.du - b.e) / 0.35) * (1 + Math.sin(clock * 80) * 0.1);
      fx.glow(b.a, b.c, 3 * Math.max(k, 0.3), 0.6 + b.s * 0.4);
      if (b.e > 0.2) {
        fx.line(b.a, b.p, b.c, 2.4 * k, 0.1 + b.s * 0.075, -1);
        fx.glow(b.p, HOT, 2.2 * k, b.s * 1.6);
        if (!b.hit) {
          b.hit = true;
          strike(b.p, b.s);
        }
      }
    }
    for (let i = shells.length; i--;) {
      const s = shells[i];
      s.t += dt / s.d;
      const g = Math.min(1, s.t * s.t * 0.45 + s.t * 0.55),
        f = t =>
          v2
            .copy(s.a)
            .lerp(s.b, t)
            .addScaledVector(up(s.b), Math.sin(t * Math.PI) * 3.5),
        p = f(g).clone(),
        b = f(Math.max(0, g - 0.1)).clone(),
        e = sm((g - 0.6) / 0.35);
      fx.line(b, p, e > 0.3 ? HOT : s.c, 1.2 + e * 2.4, 0.06 * (1 + e), 1.1);
      fx.glow(p, HOT, 0.8 + e * 2, 0.32 * (1 + e * 0.6));
      if (s.t >= 1) {
        strike(s.b, s.s);
        shells.splice(i, 1);
      }
    }
    for (let i = sparks.length; i--;) {
      const s = sparks[i];
      s.t += dt;
      if (s.t > s.d) {
        sparks.splice(i, 1);
        continue;
      }
      s.p.addScaledVector(s.v, dt);
      s.v.multiplyScalar(1 - dt * 0.7);
      const k = 1 - s.t / s.d;
      fx.line(v1.copy(s.p).addScaledVector(s.v, -0.09), s.p, HOT, 2.2 * k, 0.022, 0);
    }
    booms.sort((a, b) => b.p.distanceToSquared(cam.position) - a.p.distanceToSquared(cam.position));
    const gk = 1 / (1 + booms.filter(b => b.t < 0.14 && b.s > 2).length * 0.45);
    for (const b of booms) {
      b.t += dt / b.d;
      if (b.t < 1) fx.boom(b.p, b.s * 1.25, b.t, b.sd, b.k);
      if (b.t < 0.14) fx.glow(b.p, WHT, (1 - b.t / 0.14) * 1.5 * gk * (cut != null || fol ? 0.4 : 1), b.s * 1.6);
    }
    for (let i = booms.length; i--;) if (booms[i].t >= 1) booms.splice(i, 1);
    for (let i = shields.length; i--;) {
      const s = shields[i];
      s.t += dt / s.du;
      if (s.t >= 1 || s.s.st === 'gone') {
        shields.splice(i, 1);
        continue;
      }
      m1.makeScale(s.s.k.h.x * SHK, s.s.k.h.y * SHK, s.s.k.h.z * SHK).setPosition(s.s.k.c);
      fx.shield(m1.premultiply(s.s.m), s.d, s.t, s.s.c, s.k);
    }
    let n = 0;
    for (let i = debris.length; i--;) {
      const d = debris[i];
      d.t += dt;
      if (d.t > d.d) {
        debris.splice(i, 1);
        continue;
      }
      d.p.addScaledVector(d.v, dt);
      d.q.premultiply(q1.setFromAxisAngle(v1.copy(d.w).normalize(), dt * d.sp));
      if (n < 400) {
        chunk.setMatrixAt(n, m1.compose(d.p, d.q, v1.setScalar(d.s * sm((d.d - d.t) / 1.5))));
        chunk.setColorAt(n++, cc.setRGB(cl(1 - d.t / 3), 0, 0));
      }
    }
    chunk.count = n;
    chunk.visible = n > 0;
    chunk.instanceMatrix.needsUpdate = chunk.instanceColor.needsUpdate = true;
    n = 0;
    for (let i = pings.length; i--;) {
      const p = pings[i];
      p.t += dt / 1.5;
      if (p.t >= 1) {
        pings.splice(i, 1);
        continue;
      }
      if (n < 12) {
        wave.setMatrixAt(
          n,
          m1.compose(p.p, q1.copy(p.q).multiply(q2.setFromAxisAngle(X, Math.PI / 2)), v1.setScalar(p.r * (1 - Math.pow(1 - p.t, 2.4)))),
        );
        wave.setColorAt(n++, cc.setRGB(1 - p.t, 0, 0));
      }
    }
    wave.count = n;
    wave.visible = n > 0;
    wave.instanceMatrix.needsUpdate = wave.instanceColor.needsUpdate = true;
    for (let i = flashes.length; i--;) {
      flashes[i].t += dt / flashes[i].d;
      if (flashes[i].t >= 1) flashes.splice(i, 1);
    }
    const fl = flashes.map(f => [f, f.i * Math.pow(1 - f.t, 2)]).sort((a, b) => b[1] - a[1]);
    lights.forEach((l, i) => {
      const f = fl[i];
      l.intensity = f ? Math.min(f[1], 1000) : 0;
      if (f) {
        l.position.copy(f[0].p);
        l.color.copy(f[0].c);
      }
    });
    for (const k in K) K[k].end();
    fx.end();
    planet.step(dt, clock);
    sky.rotation.y = clock * 0.001;
    if (!over && clock >= TE) {
      over = true;
      tell(true);
      on.done?.();
    }
  }
  let hi = 0;
  function tell(f) {
    if (!f && clock - uiT < 0.15) return;
    uiT = clock;
    on.state?.({ ...G.at(clock), t: clock, end: TE, shown: G.units.length, total: G.total, over });
    if (fol) aviso();
  }
  function hover() {
    const x = under(),
      s = x && x.s;
    if (s !== hv || s) {
      hv = s;
      let q = null;
      if (s) {
        v5.copy(x.w ? x.w.p : s.p).project(cam);
        q = {
          x: ((v5.x + 1) / 2) * innerWidth,
          y: ((1 - v5.y) / 2) * innerHeight,
          type: s.type,
          o: s.o,
          r: ((x.w ? 1 : s.r) / view.d) * innerHeight * 0.9,
        };
      }
      on.hover?.(q);
    }
  }
  function start() {
    for (const l of [
      ships,
      wrecks,
      bolts,
      beams,
      booms,
      shields,
      sparks,
      debris,
      missiles,
      fighters,
      flashes,
      later,
      pings,
      lances,
      shells,
    ])
      l.length = 0;
    clock = 0;
    shake = 0;
    over = false;
    hi = 0;
    nf = 0.5;
    uiT = -9;
    shot = -9;
    planet.reset();
    for (const u of G.units) ships.push(new Ship(u));
    for (const s of ships) s.m.compose(s.p, s.q, v1.setScalar(s.s));
    L_.plan();
    for (const t of [0, 1]) for (let i = 0; i < nF(t); i++) fighters.push(new Fighter(t));
    if (G.def0 <= 0 && data.planet.owner !== -1)
      for (let i = 0; i < 14; i++) planet.stamp(planet.local(site()), rnd(1.8, 0.6), -rnd(60, 5));
    hand = 0;
    direct();
    view.t.copy(goal.t);
    view.d = goal.d * 1.25;
    view.a = goal.a - 0.25;
    view.e = goal.e + 0.05;
    if (fol) {
      const s = ships[fol.i],
        z = fol.z;
      follow({ s, w: s.W ? s.W[fol.j] : null });
      fol.z = z;
    }
    tell(true);
  }
  let last = 0,
    fps = 60,
    slow = 0,
    light = !!tier,
    raf = 0,
    dead = false;
  function frame(raw, dt) {
    const s = dt * speed * (fol ? (fol.w && !calm ? 0.6 : 1) : hand ? 1 : slow_);
    if (s > 0) for (let r = s; r > 0; r -= 0.05) tick(Math.min(r, 0.05));
    camera(dt, s);
    tell();
    hover();
    comp.render();
  }
  function loop(t) {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    const raw = t - last;
    last = t;
    if (document.hidden) return;
    frame(raw, Math.min(0.05, raw / 1000 || 0.016));
    if (raw < 400) {
      fps = lerp(fps, 1000 / Math.max(1, raw), 0.04);
      if (clock > 3 && fps < 38 && speed) {
        slow += raw / 1000;
        if (slow > 1.5 && pr > 0.6) {
          pr = Math.max(0.6, pr * 0.8);
          slow = 0;
          fps = 50;
          if (pr < 1.1 && !light) {
            light = true;
            for (const x of [comp.renderTarget1, comp.renderTarget2]) {
              x.samples = 0;
              x.dispose();
            }
            sun.shadow.mapSize.set(1024, 1024);
            sun.shadow.map?.dispose();
            sun.shadow.map = null;
          }
          const k = shot;
          size();
          shot = k;
        }
      } else slow = 0;
    }
  }
  function close() {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    removeEventListener('resize', size);
    for (const k in ev) cv.removeEventListener(k, ev[k]);
    scene.traverse(o => {
      if (o.isInstancedMesh) o.dispose();
      if (o.material && !Array.isArray(o.material)) o.material.dispose();
    });
    rt.dispose();
    comp.dispose();
    R.dispose();
    R.forceContextLoss();
  }
  start();
  tick(0.001);
  camera(0.001, 0);
  for (const k in K) for (const q of K[k].l) q.visible = true;
  await R.compileAsync(scene, cam);
  if (on.stop?.()) {
    close();
    return null;
  }
  comp.render();
  last = performance.now();
  raf = requestAnimationFrame(loop);
  return (BAT3D.v = {
    close,
    speed(x) {
      speed = x;
    },
    cycle,
    byType,
    free() {
      follow(null);
    },
    follow: (i, j = 0) => {
      const s = ships[i];
      if (s) follow({ s, w: s.W ? s.W[j] : null });
    },
    groups() {
      const m = {};
      for (const s of ships) {
        const g = (m[s.o + '|' + s.type] ??= { o: s.o, type: s.type, team: s.team, n: 0, big: s.r });
        g.n += s.W ? s.live().length : s.st !== 'gone' ? 1 : 0;
      }
      return Object.values(m).sort((a, b) => a.team - b.team || b.big - a.big);
    },
    replay: start,
    info: () => ({ fps, pr, tier, clock, end: TE, ships, units: G.units, over, view, fol, cam, booms: booms.length }),
    run(n, dt = 1 / 30) {
      for (let i = 0; i < n; i++) {
        tick(dt);
        camera(dt, dt);
      }
      tell(true);
      comp.render();
    },
  });
}
window.BAT3D = { open };

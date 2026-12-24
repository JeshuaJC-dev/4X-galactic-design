// Escena 3D del desembarco. Se carga aparte (desembarco3d.js) y solo cuando el jugador dirige una invasión.
// window.DES3D.open(lienzo, datos, avisos) → control. Las reglas están en src/desembarco.js: aquí solo se representa lo que ya ha pasado.
import * as THREE from 'three';
import BIN from './tropas.bin';
import { desempacar } from '../batalla3d/desempacar.js';
import { makeFx, noise3D } from '../batalla3d/efectos.js';
import { makeOut } from '../menu3d/imagen.js';
import { hacerTerreno, bioOf, AIRE, HS, RT } from './terreno.js';
const V3 = THREE.Vector3,
  C3 = THREE.Color,
  Q = THREE.Quaternion,
  M4 = THREE.Matrix4,
  vec = (x = 0, y = 0, z = 0) => new V3(x, y, z),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  lerp = (a, b, t) => a + (b - a) * t,
  sm = t => {
    t = cl(t);
    return t * t * (3 - 2 * t);
  },
  rnd = (a = 1, b = 0) => b + Math.random() * (a - b),
  pick = l => l[(Math.random() * l.length) | 0],
  TAU = Math.PI * 2,
  Y = vec(0, 1, 0);
const HOT = new C3(1, 0.62, 0.3),
  WHT = new C3(1, 0.93, 0.82),
  GUN = new C3(1, 0.8, 0.45),
  giro = (a, b, k) => {
    let d = (b - a) % TAU;
    if (d > Math.PI) d -= TAU;
    if (d < -Math.PI) d += TAU;
    return a + d * k;
  };
const gpuN = () => {
  const g = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' });
  if (!g) return null;
  const e = g.getExtension('WEBGL_debug_renderer_info'),
    n = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '';
  g.getExtension('WEBGL_lose_context')?.loseContext();
  return n || '?';
};
// sitio de cada figura dentro de la casilla (x hacia el frente, z a un lado), tamaño y paso de cada tipo
const FIG = {
    inf: {
      p: [
        [0.62, 0.05],
        [0.2, -0.68],
        [0.12, 0.72],
        [-0.42, -0.28],
        [-0.5, 0.42],
        [-0.95, -0.72],
      ],
      s: 1.12,
      v: 4.6,
    },
    bli: {
      p: [
        [0.2, -0.66],
        [-0.25, 0.7],
      ],
      s: 0.86,
      v: 6.2,
    },
    art: { p: [[0, 0]], s: 1.02, v: 3.4 },
    col: { p: [[0, 0]], s: 1.3, v: 2.5 },
    cae: {
      p: [
        [0.62, 0.02],
        [-0.05, -0.82],
        [-0.12, 0.8],
        [-0.85, -0.05],
      ],
      s: 0.66,
      v: 13,
    },
  },
  TOR = k => k === 'bli' || k === 'art' /* gira la torre, no el cuerpo */,
  ALT = { inf: 1.9, bli: 1.9, art: 2.9, col: 6.7, cae: 3.3 };
let packs = null;
async function open(cv, data, on = {}) {
  const gpu = gpuN();
  if (gpu === null) throw Error('webgl2');
  const qp = data.qp || '',
    tier = data.alta ? 0 : data.low || /Intel(?!.*Arc)|UHD|Iris|SwiftShader|Basic Render|llvmpipe|Mali|Adreno/i.test(gpu) ? 1 : 0,
    calm = !!data.calm,
    D0 = data.D,
    { DW, DH } = data;
  const MO = await (packs ??= desempacar(BIN));
  if (on.stop?.()) return null;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' });
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.shadowMap.enabled = true;
  R.shadowMap.type = tier ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(32, 1, 0.5, 900),
    bio = bioOf(data.type),
    SUN = vec(-0.52, 0.5, 0.42).normalize(),
    nz = noise3D(tier ? 32 : 64),
    U = { T: { value: 0 }, nz: { value: nz } };
  const hex = c => new C3(c),
    SD = [data.col[0], data.col[1]].map((c, i) => {
      const h = {},
        k = hex(c);
      k.getHSL(h);
      return {
        c: new C3().setHSL(h.h, Math.min(1, h.s * 1.1), cl(h.l, 0.45, 0.62)),
        a: new C3().setHSL(h.h, h.s * 0.85, cl(h.l * 0.5, 0.16, 0.34)),
      };
    });
  /* luz */
  const sun = new THREE.DirectionalLight(bio.sol, bio.sk);
  sun.castShadow = !qp.includes('s');
  sun.shadow.mapSize.setScalar(tier ? 1536 : 2048);
  sun.shadow.normalBias = 0.04;
  sun.shadow.bias = -0.0005;
  sun.position.copy(SUN).multiplyScalar(70);
  Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 26, bottom: -26, near: 10, far: 140 });
  scene.add(sun, sun.target, new THREE.HemisphereLight(bio.hor, bio.a, 0.85));
  {
    const e = new THREE.Scene();
    e.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(50, 24, 16),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          uniforms: U,
          vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: `precision highp float;precision highp sampler3D;varying vec3 d;${AIRE(bio, SUN)}void main(){vec3 v=normalize(d);vec3 c=v.y>0.?cielo(v):cielo(vec3(v.x,.01,v.z))*.25;c+=vec3(1.,.9,.75)*smoothstep(.985,.995,dot(v,SUN))*22.;gl_FragColor=vec4(c,1.);}`,
        }),
      ),
    );
    const g = new THREE.PMREMGenerator(R);
    scene.environment = g.fromScene(e, 0.02).texture;
    scene.environmentIntensity = 0.55;
    g.dispose();
  }
  /* cielo con nubes */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(700, 40, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: U,
      vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `precision highp float;precision highp sampler3D;varying vec3 d;${AIRE(bio, SUN)}void main(){vec3 v=normalize(d),c=cielo(v);if(v.y>.0){vec2 p=v.xz/(v.y+.12);float n=texture(nz,vec3(p*.085,T*.0015)).r*.65+texture(nz,vec3(p*.24,T*.003+.4)).r*.35;float k=smoothstep(.47,.72,n)*smoothstep(.0,.16,v.y);c=mix(c,mix(c*.55,vec3(1.)*dot(cielo(vec3(v.x,.05,v.z)),vec3(.4)),smoothstep(.5,.85,n)),k*.75);}else c=cielo(vec3(v.x,.0,v.z))*.8;gl_FragColor=vec4(c,1.);}`,
    }),
  );
  sky.renderOrder = -10;
  scene.add(sky);
  const TE = hacerTerreno({ DW, DH, c: D0.c, ob: Object.values(D0.ob).map(o => o.h) }, bio, SUN, U, tier);
  scene.add(TE.m, TE.lq);
  const alto = TE.alto,
    HX = TE.hx,
    OBH = new Set(Object.values(D0.ob).map(o => o.h));
  const fx = makeFx(scene, nz, tier);
  /* materiales: cada bando con su blindaje y el color del imperio */
  const CAS = [
      ['#c3c9cc', '#4b545b', '#39424a'],
      ['#6f6455', '#37312c', '#4d3f31'],
    ],
    EMI = { luz: 1, win: 1 },
    mats = {};
  const HOLO = { value: 0 },
    mat = (n, o) =>
      (mats[n + o] ??= (() => {
        const s = SD[o] || SD[1],
          c = {
            cas: CAS[o]?.[0] || '#8d8a84',
            cas2: CAS[o]?.[1] || '#45423e',
            tela: o < 0 ? '#4a3a28' : CAS[o]?.[2] || '#444',
            goma: '#17191b',
            dark: '#121416',
            visor: '#0a1216',
            traje: ['#dfe4ea', '#8b8f98'][o] || '#ccc',
            gris: '#2a2f38',
            piel: '#b98a6c',
            pelo: '#15110f',
            hormigon: '#8f8b83',
            hormigon2: '#5b5852',
            roca: bio.roca,
            hoja: bio.hoja,
            win: '#0a0a0a',
            luz: '#080808',
          }[n];
        const m = new THREE.MeshStandardMaterial({
          color: n === 'blue' ? s.a : c || '#777',
          vertexColors: true,
          metalness: { cas: 0.28, cas2: 0.45, blue: 0.2, visor: 0.4, dark: 0.5 }[n] || 0,
          roughness:
            { cas: 0.5, cas2: 0.5, blue: 0.45, visor: 0.08, hoja: 0.85, roca: n === 'roca' && data.type === 'helado' ? 0.25 : 0.95 }[n] ||
            0.8,
        });
        if (EMI[n]) m.emissive = n === 'win' ? new C3(1, 0.66, 0.32).multiplyScalar(0.75) : s.c.clone().multiplyScalar(2.2);
        if (n === 'hoja') m.side = THREE.DoubleSide;
        m.onBeforeCompile = q => {
          Object.assign(q.uniforms, U, { ho: o === 0 ? HOLO : { value: 0 }, hc: { value: s.c } });
          q.vertexShader = q.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 wP,oP;')
            .replace(
              '#include <project_vertex>',
              '#include <project_vertex>\noP=position;wP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;',
            );
          q.fragmentShader = q.fragmentShader
            .replace(
              '#include <common>',
              `#include <common>\nprecision highp sampler3D;varying vec3 wP,oP;uniform float ho;uniform vec3 hc;${AIRE(bio, SUN)}`,
            )
            .replace(
              '#include <color_fragment>',
              `#include <color_fragment>\n{float n=texture(nz,oP*${n === 'roca' || n[0] === 'h' ? '.55' : '1.3'}).r,n2=texture(nz,oP*${n === 'roca' ? '2.1' : '4.7'}).r;${n === 'roca' ? 'diffuseColor.rgb*=.45+.55*n+.65*n2;' : n === 'cas' || n === 'cas2' || n === 'blue' ? 'diffuseColor.rgb*=.72+.38*n+.22*n2;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.075,.06),smoothstep(.55,.8,n2)*.35);' : n === 'tela' && o >= 0 ? 'diffuseColor.rgb*=mix(.55,1.25,step(.5,n));' : 'diffuseColor.rgb*=.7+.6*n2;'}}`,
            )
            .replace(
              '#include <opaque_fragment>',
              `if(ho>0.){float l=fract(wP.y*9.-T*.6);if(l<.42)discard;float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),1.5);outgoingLight=hc*(.35+fr*1.6+outgoingLight*.8)*(.85+.15*sin(T*9.));}else outgoingLight=aire(outgoingLight,wP);\n#include <opaque_fragment>`,
            );
        };
        return m;
      })());
  /* lotes de figuras */
  const Ks = [],
    m1 = new M4(),
    q1 = new Q(),
    q2 = new Q(),
    v1 = vec(),
    v2 = vec(),
    v3 = vec(),
    v4 = vec();
  class Lote {
    constructor(k, o, n, fijo) {
      this.n = n;
      this.i = 0;
      this.fijo = fijo;
      this.M = MO[k];
      this.l = this.M.g.map(([mt, g]) => {
        const im = new THREE.InstancedMesh(g, mat(mt, o), n);
        im.castShadow = true;
        im.receiveShadow = true;
        im.frustumCulled = false;
        scene.add(im);
        return im;
      });
      Ks.push(this);
    }
    add(m) {
      if (this.i >= this.n) return;
      for (const q of this.l) q.setMatrixAt(this.i, m);
      this.i++;
    }
    end() {
      for (const q of this.l) {
        q.count = this.i;
        q.visible = this.i > 0;
        q.instanceMatrix.needsUpdate = true;
      }
      if (!this.fijo) this.i = 0;
    }
  }
  const pon = (L, x, y, z, a, s, sy = s) => {
    q1.setFromAxisAngle(Y, a);
    L.add(m1.compose(v1.set(x, y, z), q1, v2.set(s, sy, s)));
  };
  /* decorado fijo */
  {
    let sd = (D0.seed % 99991) + 7;
    const r = (a = 1, b = 0) => b + ((sd = (sd * 48271) % 2147483647) / 2147483647) * (a - b),
      l = {},
      ap = (k, ...a) => (l[k] ??= []).push(a);
    D0.c.forEach((t, h) => {
      if (OBH.has(h)) return;
      const [x, z] = HX(h);
      if (t === 1) {
        const n = 4 + (r(3) | 0);
        for (let i = 0; i < n; i++) {
          const a = Math.PI * (1.05 + (0.9 * (i + 0.5)) / n) + r(0.2, -0.2),
            d = r(1.55, 1.15),
            k = bio.cob[r(bio.cob.length) | 0],
            px = x + Math.cos(a) * d,
            pz = z + Math.sin(a) * d;
          ap(k, px, alto(px, pz) - 0.05, pz, r(6), k[0] === 'a' ? r(1.15, 0.8) : r(0.72, 0.42));
        }
        for (let i = 0; i < 2; i++) {
          const a = r(2.6, 0.5),
            px = x + Math.cos(a) * 1.45,
            pz = z + Math.sin(a) * 1.3;
          ap('ro_2', px, alto(px, pz) - 0.05, pz, r(6), r(0.34, 0.2));
        }
      }
      if (t === 4) {
        const k = r() < 0.5;
        ap(
          k ? 'ed_' + (r(2) | 0) : 'ru_' + (r(2) | 0),
          x - 0.62,
          alto(x - 0.6, z - 1) - 0.04,
          z - 0.98,
          (((r(4) | 0) * Math.PI) / 2) * 0 + (r() < 0.5 ? 0 : Math.PI),
          0.8,
        );
        ap(k ? 'ru_0' : 'ed_' + pick([0, 1, 5]), x + 0.8, alto(x + 0.8, z - 0.8) - 0.04, z - 0.9, r() < 0.5 ? 0 : Math.PI, 0.74);
        ap('mu_r', x + r(0.4, -0.4), alto(x, z + 1.35) - 0.02, z + 1.38, r(0.2, -0.2), 0.8);
      }
      if (t === 2 && r() < 0.6) {
        const a = r(6),
          px = x + Math.cos(a) * 1.4,
          pz = z - Math.abs(Math.sin(a)) * 1.3;
        ap('ro_0', px, alto(px, pz) - 0.08, pz, r(6), r(0.5, 0.3));
      }
    });
    // cantos sueltos por el tablero
    for (let i = 0; i < (tier ? 110 : 240); i++) {
      const x = r(TE.X1, -TE.X1),
        z = r(TE.Z1, -TE.Z1),
        y = alto(x, z);
      if (y < -0.35 || [...OBH].some(h => Math.hypot(HX(h)[0] - x, HX(h)[1] - z) < 1.9)) continue;
      ap('ro_2', x, y - 0.03, z, r(6), r(0.17, 0.05));
    }
    // piedras y árboles por los alrededores
    for (let i = 0; i < (tier ? 70 : 190); i++) {
      const x = r(70, -70),
        z = r(30, -62),
        o = Math.max(Math.abs(x) - TE.X1, Math.abs(z) - TE.Z1);
      if (o < 1.2 || (z > 18 && r() < 0.8)) continue;
      const k = bio.cob[r(bio.cob.length) | 0],
        s = k[0] === 'a' ? r(1.7, 0.9) : r(1.9, 0.5);
      ap(k, x, alto(x, z) - 0.1, z, r(6), s);
    }
    // la ciudad detrás del mando
    const cz = HX(D0.ob.man.h)[1] - 4;
    for (let i = 0; i < (tier ? 70 : 150); i++) {
      const x = TE.X1 + 3.5 + Math.pow(r(), 1.3) * 44,
        z = cz + r(26, -30) * (0.55 + (0.45 * (x - TE.X1)) / 40),
        d = Math.hypot(x - TE.X1 - 16, (z - cz) * 0.8),
        s = r(1.5, 0.95) * (1 + Math.max(0, 1 - d / 18) * 1.35);
      const gx = Math.round(x / 3.1) * 3.1,
        gz = Math.round(z / 2.9) * 2.9;
      if (gx < TE.X1 + 2.5) continue;
      ap('ed_' + (r(6) | 0), gx, alto(gx, gz) - 0.3, gz, ((r(4) | 0) * Math.PI) / 2, s, s * r(1.5, 0.85));
    }
    for (const k in l) {
      const L = new Lote(k, /^(ed|ru|mu)/.test(k) ? 1 : -1, l[k].length, 1);
      for (const a of l[k]) pon(L, ...a);
      L.end();
    }
    // la flota que ha traído las tropas, en lo alto
    const F = new Lote('na_v', 0, 4, 1);
    for (const [x, y, z, s] of [
      [-70, 92, -190, 9],
      [20, 118, -250, 12],
      [88, 84, -220, 7],
    ])
      pon(F, x, y, z, 0.2, s);
    F.end();
    HOLO.value = 0;
  }
  const fuegos = [];
  for (let i = 0; i < (tier ? 3 : 6); i++) {
    const x = TE.X1 + rnd(38, 6),
      z = HX(D0.ob.man.h)[1] - 4 + rnd(12, -22);
    fuegos.push({ p: vec(x, alto(x, z) + rnd(4, 1), z), s: rnd(1.7, 0.9), t: rnd(9) });
  }
  /* objetivos */
  const OB = {};
  for (const k in D0.ob) {
    const o = D0.ob[k],
      [x, z] = HX(o.h),
      y = alto(x, z);
    OB[k] = { k, h: o.h, o: o.o, p: vec(x, y, z), L: [0, 1].map(s => new Lote('ob_' + k, s, 1)), a: Math.PI, ta: Math.PI, rc: 0 };
  }
  const nuc = [0, 1].map(s => new Lote('ob_nuc', s, 1)),
    bac = [0, 1].map(s => new Lote('ob_bac', s, 1));
  /* cúpulas del escudo */
  const SHM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { ...U, c: { value: SD[1].c }, k: { value: D0.ob.esc.o ? 1 : 0 }, hp: { value: vec() }, ht: { value: 9 } },
    vertexShader:
      'varying vec3 o,n,v,w;void main(){o=position;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(position);v=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `precision highp float;varying vec3 o,n,v,w;uniform float T,k,ht;uniform vec3 c,hp;float hx(vec2 p){p*=vec2(1.,1.1547);vec2 a=mod(p,vec2(1.,2.))-vec2(.5,1.),b=mod(p+vec2(.5,1.),vec2(1.,2.))-vec2(.5,1.);vec2 g=abs(dot(a,a)<dot(b,b)?a:b);return max(g.x,g.x*.5+g.y*.75);}
  void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),3.);vec2 q=vec2(atan(o.z,o.x)*6.,asin(clamp(o.y,-1.,1.))*7.);float x=smoothstep(.43,.5,hx(q));float s=smoothstep(.0,.05,abs(fract(o.y*1.4-T*.07)-.5)-.44);float d=length(w-hp);float ring=exp(-pow((d-ht*11.)/1.,2.))*max(0.,1.-ht)*2.5;float on=smoothstep(0.,1.,k*1.6-o.y*.6);gl_FragColor=vec4(c*(f*.36+x*(.05+f*.35)+s*.05+ring*(.4+x)+exp(-o.y*16.)*.4)*on,1.);}`,
  });
  for (const [k, r] of [
    ['man', 9.1],
    ['esc', 5.4],
  ]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 20, 0, TAU, 0, Math.PI / 2), SHM);
    m.scale.set(r, r * 0.72, r);
    m.position.copy(OB[k].p).y -= 0.3;
    m.renderOrder = 9;
    scene.add(m);
  }
  /* unidades */
  const L = {};
  for (const o of [0, 1]) {
    L['so_c' + o] = new Lote('so_c', o, 64);
    L['so_p' + o] = new Lote('so_p', o, 128);
    for (const k of ['ta_c', 'ta_t']) L[k + o] = new Lote(k, o, 14);
    for (const k of ['ar_c', 'ar_t']) L[k + o] = new Lote(k, o, 8);
    for (const k of ['co_c', 'co_m', 'co_s', 'co_a', 'co_b']) L[k + o] = new Lote(k, o, k === 'co_c' ? 3 : 6);
    for (const k of ['leg_gu', 'leg_gp', 'leg_gi']) L[k + o] = new Lote(k, o, 10);
  }
  const NV = new Lote('na_v', 0, 8);
  const Us = new Map(),
    naves = [],
    shells = [],
    booms = [],
    sparks = [],
    rayos = [],
    humo = [],
    later = [],
    ESC = [];
  let clock = 0,
    shake = 0,
    vel = 1,
    fase = D0.fase === 'zona' ? 0 : 1,
    dead = 0;
  const wait = t => new Promise(r => later.push({ t: clock + t, f: r })),
    after = (t, f) => later.push({ t: clock + t, f });
  const sitio = h => {
    const [x, z] = HX(h),
      t = D0.c[h],
      o = OBH.has(h);
    return { x, z: z + (o ? 0.62 : t === 4 || t === 1 ? 0.32 : 0), k: o ? 0.72 : t === 4 ? 0.82 : 0.95, y: o ? 0.14 : 0 };
  };
  class Uni {
    constructor(u) {
      Object.assign(this, { id: u.id, o: u.o, k: u.k, hp: u.hp, mx: u.mx, h: u.h });
      this.F = FIG[u.k];
      const s = sitio(u.h);
      this.x = s.x;
      this.z = s.z;
      this.sk = s.k;
      this.dy = s.y;
      this.a = u.o ? Math.PI : 0;
      this.see = 1;
      this.fig = this.F.p.map(([x, z], i) => ({
        x,
        z: u.o ? -z : z,
        i,
        ph: rnd(TAU),
        v: 1,
        t: 0,
        ax: 0,
        az: 0,
        ta: 0,
        rc: 0,
        f: 0,
        px: 0,
        pz: 0,
        dir: rnd(TAU),
      }));
      this.w = 0;
      this.sm = 0;
      this.fl = 0;
      this.sync();
    }
    n() {
      return this.hp <= 0 ? 0 : Math.max(1, Math.ceil((this.fig.length * this.hp) / this.mx - 0.12));
    }
    // al perder vida caen figuras, desde la retaguardia hacia el frente
    sync(an) {
      let n = this.n();
      const v = this.fig.filter(f => f.v === 1);
      while (v.length > n) {
        const f = v.splice(v.length > 2 ? rnd(v.length) | 0 : v.length - 1, 1)[0];
        if (an) {
          f.v = 2;
          f.t = -rnd(0.3);
          if (this.k === 'col') {
            for (let i = 0; i < 9; i++) {
              const p = this.pos(f);
              after(i * 0.16, () => pum(p.add(vec(rnd(1.2, -1.2), rnd(5.8, 0.8), rnd(1.2, -1.2))), rnd(1.7, 0.8), 1.8, 0.6, 1));
            }
          } else if (TOR(this.k)) {
            const p = this.pos(f);
            after(rnd(0.25), () => pum(p.setY(p.y + 0.4), 1.5, 1.7, 0.6, 1));
          }
        } else f.v = 0;
      }
    }
    pos(f, o = vec()) {
      const s = this.F.s,
        c = Math.cos(this.a),
        q = Math.sin(this.a),
        x = f.x * this.sk * 1.12,
        z = f.z * this.sk * 1.12;
      o.set(this.x + x * c + z * q, 0, this.z - x * q + z * c);
      o.y = alto(o.x, o.z) + this.dy;
      return o;
    }
    mira(x, z) {
      return Math.atan2(-(z - this.z), x - this.x);
    }
    boca(f, o = vec()) {
      this.pos(f, o);
      const a = this.a + f.ta,
        s = this.F.s,
        l = { inf: 0.52, bli: 1.45, art: 1.55, col: 1.35, cae: 0.4 }[this.k],
        h = { inf: 0.72, bli: 0.76, art: 1.6, col: 4.0, cae: 2.2 }[this.k];
      return o.set(o.x + Math.cos(a) * l * s, o.y + h * s, o.z - Math.sin(a) * l * s);
    }
    // el titán anda con cadera y rodilla; al golpear levanta los brazos (sm 0–1) y los descarga (sm<0)
    coloso(f, p, s, o, dt) {
      const k = f.v === 2 ? cl(f.t / 2.2) : 0;
      if (f.v === 2 && f.t > 9) {
        f.v = 0;
        return;
      }
      const fase = f.ph * 0.42,
        w = f.w * (1 - k),
        pa = Math.sin(fase),
        bob = -Math.abs(pa) * 0.1 * w,
        sm = this.sm,
        E = this.fl;
      if (w > 0.4 && Math.sign(pa) !== f.pa) {
        f.pa = Math.sign(pa);
        if (!calm) shake = Math.max(shake, 0.1);
        humo.push({ p: p.clone(), v: vec(rnd(0.6, -0.6), 0.2, rnd(0.6, -0.6)), s: 0.5, t: 0, d: 1.2, po: 1 });
      }
      p.y += E + bob * s;
      q1.setFromAxisAngle(Y, this.a);
      if (k) {
        q2.setFromAxisAngle(v4.set(0, 0, 1), -k * k * 1.35);
        q1.multiply(q2);
        p.y -= k * k * 0.3 + Math.max(0, f.t - 6) * 0.4;
      }
      const base = q1.clone(),
        Z = v4.set(0, 0, 1).clone(),
        hue = (x, y, z, g, par, pq, out) => {
          const q = pq.clone().multiply(q2.setFromAxisAngle(Z, g)),
            c = vec(x, y, z).multiplyScalar(s).applyQuaternion(pq).add(par);
          m1.compose(c, q, v2.set(s, s, s));
          L[out + o].add(m1);
          return [c, q];
        };
      const T = q1.clone().multiply(q2.setFromAxisAngle(Z, sm * 0.16 - w * 0.05));
      m1.compose(p, T, v2.set(s, s, s));
      L['co_c' + o].add(m1);
      for (const y of [-1, 1]) {
        const g = Math.sin(fase + (y > 0 ? 0 : Math.PI)),
          fl = Math.max(0, Math.cos(fase + (y > 0 ? 0 : Math.PI)));
        const mu = g * 0.42 * w + fl * 0.22 * w + (1 - w) * 0.13 * y,
          [c, q] = hue(0, 2.0, y * 0.62, mu + (E > 1 ? 0.5 : 0), p, base, 'co_m');
        hue(0, -0.95, 0, -(fl * 0.75 * w) - mu * 0.35 - (E > 1 ? 0.8 : 0), c, q, 'co_s');
        const br = sm > 0 ? sm * 2.5 : sm * -0.9 + 0.0,
          [c2, q3] = hue(0, 3.42, y * 1.36, (br || -g * 0.34 * w) + 0.1, p, T, 'co_a');
        hue(0, -0.8, 0, sm > 0 ? 0.75 * sm : 0.28 + (sm < 0 ? -0.2 : 0), c2, q3, 'co_b');
      }
    }
    // los viltrumitas flotan; al moverse o atacar se tumban y vuelan (f.da: ida y vuelta hasta el blanco)
    viltrumita(f, p, s, o, dt) {
      if (f.v === 2) {
        if (f.t > 3) {
          f.v = 0;
          return;
        }
        const k = Math.max(0, f.t);
        p.y += Math.max(0.25, 2.1 - k * k * 5);
        q1.setFromAxisAngle(Y, f.dir);
        q2.setFromAxisAngle(v4.set(0, 0, 1), -Math.min(1.5, k * 3));
        m1.compose(p, q1.multiply(q2), v2.set(s, s, s));
        L['leg_gi' + o].add(m1);
        return;
      }
      const D = f.da,
        q = D ? D.t : 0;
      let vu = cl(Math.max(f.w, this.fl > 0.5 ? 1 : 0)),
        h = 1.75 + Math.sin(clock * 1.9 + f.i * 1.7) * 0.12 + f.w * 1.5 + this.fl,
        po = 'leg_gi',
        a = this.a;
      p.y = Math.max(p.y, -0.2) + h;
      if (D) {
        D.t += dt / D.d;
        const e = D.t < 0.42 ? Math.pow(D.t / 0.42, 2.2) : D.t < 0.52 ? 1 : 1 - sm(cl((D.t - 0.52) / 0.48));
        p.lerp(D.p, e);
        p.y += Math.sin(Math.PI * e) * 0.8 * (D.t > 0.5 ? 1.6 : 0.4);
        vu = D.t < 0.36 ? 1 : 0;
        po = D.t >= 0.36 && D.t < 0.6 ? 'leg_gp' : po;
        if (D.t >= 0.42 && !D.g) {
          D.g = 1;
          D.f();
        }
        if (D.t >= 1) f.da = null;
      }
      q1.setFromAxisAngle(Y, a);
      if (vu > 0.35) {
        po = 'leg_gu';
        if (this.fl > 0.5) {
          q2.setFromAxisAngle(v4.set(0, 0, 1), -0.95);
          q1.multiply(q2);
        }
      }
      m1.compose(p, q1, v2.set(s, s, s));
      L[po + o].add(m1);
      if (vu > 0.35) {
        v4.set(-1.05 * s, 0, 0)
          .applyQuaternion(q1)
          .add(p);
        v1.set(-3.4 * s, 0, 0)
          .applyQuaternion(q1)
          .add(p);
        fx.line(v1, v4, SD[o].c, 1.5, 0.1, 1.4);
        fx.glow(v4, SD[o].c, 0.7, 0.8);
      } else fx.glow(v4.set(p.x, p.y - 0.75, p.z), SD[o].c, 0.28, 0.75);
    }
    step(dt) {
      if (!this.see) return;
      const s = this.F.s,
        o = this.o;
      if (this.ca) {
        const c = this.ca;
        c.t += dt;
        const k = cl(c.t / c.T);
        this.fl = this.k === 'col' ? 58 * (1 - k * k) : 46 * Math.pow(1 - k, 1.7);
        if (this.k === 'col' && k < 1 && k > 0.2)
          pum(vec(this.x + rnd(0.8, -0.8), alto(this.x, this.z) + this.fl + 0.4, this.z + rnd(0.8, -0.8)), 0.9, 0.7, 0.5, 0);
        if (k >= 1) {
          this.ca = null;
          this.fl = 0;
          if (this.k === 'col') {
            golpe(vec(this.x, alto(this.x, this.z), this.z), 2.2, 1);
            for (let i = 0; i < 12; i++) {
              const a = (i / 12) * TAU;
              humo.push({
                p: vec(this.x + Math.cos(a) * 1.4, alto(this.x, this.z) + 0.1, this.z + Math.sin(a) * 1.4),
                v: vec(Math.cos(a) * 4, 0.3, Math.sin(a) * 4),
                s: 0.9,
                t: 0,
                d: 1.9,
                po: 1,
              });
            }
          } else ESC.push({ p: vec(this.x, alto(this.x, this.z) + 0.3, this.z), t: 0, d: 0.8, c: SD[o].c });
          if (c.d > 0) herir(this, c.d);
        }
      }
      for (const f of this.fig) {
        if (!f.v) continue;
        if (f.v === 2) f.t += dt;
        f.rc = Math.max(0, f.rc - dt * 2.6);
        const p = this.pos(f, v3),
          mv = Math.hypot(p.x - f.px, p.z - f.pz) / Math.max(dt, 1e-4);
        f.px = p.x;
        f.pz = p.z;
        f.w = lerp(f.w || 0, cl(mv / 3), 1 - Math.exp(-dt * 9));
        f.ph += dt * (mv * 2.9);
        if (this.k === 'col') {
          this.coloso(f, p.clone(), s, o, dt);
          continue;
        }
        if (this.k === 'cae') {
          this.viltrumita(f, p.clone(), s, o, dt);
          continue;
        }
        if (this.k === 'inf') {
          const k = f.v === 2 ? cl(f.t / 0.55) : 0;
          if (f.v === 2 && f.t > 7) {
            f.v = 0;
            continue;
          }
          const sw = Math.sin(f.ph) * f.w,
            bob = Math.abs(Math.cos(f.ph)) * 0.05 * f.w,
            cr = this.w ? 0.0 : 0;
          q1.setFromAxisAngle(Y, this.a + f.ax);
          if (k > 0) {
            q2.setFromAxisAngle(v4.set(Math.cos(f.dir), 0, Math.sin(f.dir)), k * k * 1.5);
            q1.premultiply(q2);
            p.y += 0.08 * k - Math.max(0, f.t - 5) * 0.25;
          } else {
            q2.setFromAxisAngle(v4.set(0, 0, 1), -0.1 * f.w - f.rc * 0.1);
            q1.multiply(q2);
          }
          p.y += bob + Math.sin(clock * 1.6 + f.i) * 0.006;
          m1.compose(p, q1, v2.set(s, s, s));
          L['so_c' + o].add(m1);
          for (const y of [-1, 1]) {
            v4.set(0, 0.5, y * 0.086)
              .multiplyScalar(s)
              .applyQuaternion(q1)
              .add(p);
            q2.setFromAxisAngle(v1.set(0, 0, 1), y * sw * 0.62 + (f.w < 0.1 ? (y > 0 ? 0.16 : -0.12) : 0));
            m1.compose(v4, q2.premultiply(q1), v2);
            L['so_p' + o].add(m1);
          }
        } else {
          if (f.v === 2) {
            if (f.t > 0.3) f.v = 3;
          }
          const art = this.k === 'art',
            wr = f.v >= 3;
          if (wr && !f.q) {
            f.q = 1;
            TE.quema(p.x, p.z, 1.6);
            humo.push({ p: p.clone(), s: 0.8, t: 0, d: 26 });
          }
          const e = 0.7,
            hx =
              alto(p.x + Math.cos(this.a) * e, p.z - Math.sin(this.a) * e) - alto(p.x - Math.cos(this.a) * e, p.z + Math.sin(this.a) * e);
          q1.setFromAxisAngle(Y, this.a);
          if (!art) {
            q2.setFromAxisAngle(v4.set(0, 0, 1), Math.atan2(hx, 2 * e) + f.rc * 0.05 * Math.cos(f.ta));
            q1.multiply(q2);
          }
          if (wr) {
            q2.setFromAxisAngle(v4.set(1, 0, 0), 0.16);
            q1.multiply(q2);
            p.y -= 0.08;
          }
          p.y += art ? Math.abs(Math.sin(f.ph * 0.7)) * 0.1 * f.w : Math.sin(f.ph * 3) * 0.012 * f.w;
          m1.compose(p, q1, v2.set(s, s, s));
          L[(art ? 'ar_c' : 'ta_c') + o].add(m1);
          v4.set(art ? 0 : -0.06, art ? 0.92 : 0.6, 0)
            .multiplyScalar(s)
            .applyQuaternion(q1)
            .add(p);
          q2.setFromAxisAngle(Y, f.ta);
          q1.multiply(q2);
          if (art || wr) {
            q2.setFromAxisAngle(v1.set(0, 0, 1), wr ? -0.25 : 0.16 + f.el * 0.6);
            q1.multiply(q2);
          }
          v1.set(-f.rc * (art ? 0.34 : 0.16) * s, 0, 0).applyQuaternion(q1);
          m1.compose(v4.add(v1), q1, v2);
          L[(art ? 'ar_t' : 'ta_t') + o].add(m1);
        }
      }
    }
  }
  for (const u of D0.u) if (u.hp > 0) Us.set(u.id, new Uni(u));
  for (const u of Us.values()) for (const f of u.fig) f.el = 0;
  /* efectos */
  const pum = (p, s, d, kind = 0.3, luz = 1) => {
    booms.push({ p: p.clone(), s, d, t: 0, sd: rnd(9), k: kind });
    if (luz) {
      rayos.push({ p: p.clone(), t: 0, d: 0.22, c: HOT, w: s * 2.6, k: 2.2 * luz });
    }
    for (let i = 0; i < (tier ? 4 : 9) * Math.min(2, s); i++)
      sparks.push({
        p: p.clone(),
        v: vec(rnd(1, -1), rnd(1.6, 0.4), rnd(1, -1)).multiplyScalar(s * rnd(4.5, 1.6)),
        t: 0,
        d: rnd(0.9, 0.35),
      });
  };
  const golpe = (p, r, k = 1) => {
    TE.quema(p.x, p.z, r * 1.15);
    shake = Math.max(shake, k * 0.5);
    pum(vec(p.x, p.y + r * 0.35, p.z), r, 2.4, 0.45, 1);
    for (let i = 0; i < 5; i++) {
      const a = rnd(TAU),
        q = vec(p.x + Math.cos(a) * r * 0.7, p.y + rnd(r * 0.6), p.z + Math.sin(a) * r * 0.7);
      after(rnd(0.16), () => pum(q, r * rnd(0.6, 0.35), rnd(2, 1.2), 0.7, 0.4));
    }
    humo.push({ p: p.clone(), s: r * 0.55, t: 0, d: 9 });
    on.snd?.(k);
  };
  const trz = (a, b, c, v = 70, w = 0.035) => shells.push({ a: a.clone(), b: b.clone(), c, t: 0, d: a.distanceTo(b) / v, w, l: 2.2 });
  const parab = (a, b, c, d, h, f) => shells.push({ a: a.clone(), b: b.clone(), c, t: 0, d, h, w: 0.09, l: 1, f });
  const blanco = (u, o = vec()) => {
    const v = u.fig.filter(f => f.v === 1);
    u.pos(v.length ? pick(v) : u.fig[0], o);
    o.y += u.k === 'col' ? rnd(4.8, 2) : u.k === 'cae' ? rnd(2.3, 1.6) : u.k === 'inf' ? rnd(0.95, 0.4) : rnd(0.8, 0.4);
    return o;
  };
  const herir = (u, d) => {
    if (!u || !d) return;
    u.hp = Math.max(0, u.hp - d);
    if (u.hp < 0.02) u.hp = 0;
    u.sync(1);
    on.hp?.(u.id);
  };
  const encara = async (u, x, z, t = 0.35) => {
    const a = u.mira(x, z),
      cu = !TOR(u.k);
    u.w = 1;
    const a0 = cu ? u.a : 0,
      f0 = u.fig.map(f => f.ta);
    for (let e = 0; e < t;) {
      await wait(0.016);
      e += 0.016 * Math.max(1, vel);
      const k = sm(e / t);
      if (cu) u.a = giro(a0, a, k);
      else u.fig.forEach((f, i) => (f.ta = giro(f0[i], a - u.a, k)));
    }
  };
  async function dispara(u, v, d) {
    const V = u.fig.filter(f => f.v === 1);
    if (!V.length) return;
    await encara(u, v.x, v.z, u.k === 'col' ? 0.7 : TOR(u.k) ? 0.45 : 0.28);
    if (u.k === 'col') {
      for (let e = 0; e < 0.55;) {
        await wait(0.016);
        e += 0.016 * Math.max(1, vel);
        u.sm = sm(e / 0.55);
      }
      for (let e = 0; e < 0.13;) {
        await wait(0.012);
        e += 0.012 * Math.max(1, vel);
        u.sm = lerp(1, -1, cl(e / 0.13));
      }
      const l = ddist2(u, v),
        p = vec(v.x, alto(v.x, v.z), v.z);
      if (l > 4.4) {
        const f = V[0],
          c = Math.cos(u.a),
          q = Math.sin(u.a);
        for (const y of [-1, 1]) {
          const a = vec(u.x + c * 1.75 + q * y * 0.68, alto(u.x, u.z) + 5.25, u.z - q * 1.75 + c * y * 0.68);
          trz(a, p, HOT, 95, 0.12);
          rayos.push({ p: a, t: 0, d: 0.16, c: HOT, w: 2.4, k: 2.4 });
        }
        await wait(0.1);
      }
      golpe(p, 1.9, 1);
      ESC.push({ p: p.clone().setY(p.y + 0.2), t: 0, d: 0.9, c: SD[u.o].c });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU;
        humo.push({
          p: vec(p.x + Math.cos(a), p.y + 0.1, p.z + Math.sin(a)),
          v: vec(Math.cos(a) * 3.4, 0.3, Math.sin(a) * 3.4),
          s: 0.7,
          t: 0,
          d: 1.5,
          po: 1,
        });
      }
      herir(v, d);
      await wait(0.35);
      for (let e = 0; e < 0.5;) {
        await wait(0.016);
        e += 0.016 * Math.max(1, vel);
        u.sm = -1 + sm(e / 0.5);
      }
      u.sm = 0;
      await wait(0.25);
      return;
    }
    if (u.k === 'cae') {
      V.forEach((f, i) =>
        after(i * 0.13, () => {
          const b = blanco(v);
          f.da = {
            t: 0,
            d: 0.95,
            p: b,
            f: () => {
              rayos.push({ p: b, t: 0, d: 0.2, c: WHT, w: 2.2, k: 2.4 });
              pum(b, 0.6, 0.9, 0.3, 0);
              shake = Math.max(shake, 0.22);
              on.snd?.(0.3);
              for (let j = 0; j < 8; j++) sparks.push({ p: b.clone(), v: vec(rnd(5, -5), rnd(5, 1), rnd(5, -5)), t: 0, d: rnd(0.6, 0.2) });
            },
          };
        }),
      );
      await wait(0.13 * V.length + 0.45);
      herir(v, d);
      await wait(0.75);
      return;
    }
    if (u.k === 'inf') {
      for (let i = 0; i < (tier ? 9 : 15); i++) {
        const f = pick(V);
        after(i * 0.055, () => {
          const a = u.boca(f),
            b = blanco(v);
          b.x += rnd(0.4, -0.4);
          b.z += rnd(0.4, -0.4);
          f.rc = 1;
          trz(a, b, Math.random() < 0.5 ? GUN : SD[u.o].c, 58);
          rayos.push({ p: a, t: 0, d: 0.06, c: GUN, w: 0.42, k: 1.8 });
          if (Math.random() < 0.5)
            after(0.12, () => {
              for (let j = 0; j < 3; j++)
                sparks.push({ p: b.clone(), v: vec(rnd(2, -2), rnd(3, 0.5), rnd(2, -2)), t: 0, d: rnd(0.4, 0.15) });
            });
        });
      }
      on.snd?.(0.1);
      await wait(0.55);
      herir(v, d);
      await wait(0.45);
    } else if (u.k === 'bli') {
      V.forEach((f, i) =>
        after(i * 0.22, () => {
          const a = u.boca(f),
            b = blanco(v);
          f.rc = 1;
          trz(a, b, HOT, 90, 0.08);
          rayos.push({ p: a, t: 0, d: 0.12, c: HOT, w: 1.5, k: 2.4 });
          pum(a, 0.35, 0.5, 0.2, 0);
          on.snd?.(0.3);
          after(a.distanceTo(b) / 90, () => {
            pum(b, 0.95, 1.3, 0.4);
            TE.quema(b.x, b.z, 0.8);
          });
        }),
      );
      await wait(0.22 * V.length + 0.05);
      herir(v, d);
      await wait(0.65);
    } else {
      const f = V[0];
      f.el = 0.9;
      await wait(0.25);
      const a = u.boca(f),
        b = vec(v.x, alto(v.x, v.z) + 0.2, v.z),
        T = 0.95;
      f.rc = 1;
      a.y += 0.4;
      rayos.push({ p: a.clone(), t: 0, d: 0.16, c: HOT, w: 2, k: 2.4 });
      pum(a, 0.5, 0.7, 0.3, 0);
      on.snd?.(0.4);
      parab(a, b, HOT, T, 7);
      await wait(T);
      golpe(b, 1.35, 0.5);
      herir(v, d);
      await wait(0.55);
      f.el = 0;
    }
  }
  const ddist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const lanza = (desde, h, c, n, r, f) => {
    const [x, z] = HX(h);
    for (let i = 0; i < n; i++) after(i * 0.16, () => f(vec(x + (i ? rnd(1.5, -1.5) : 0), 0, z + (i ? rnd(1.5, -1.5) : 0)), i));
  };
  async function mueve(u, p) {
    const P = (u.k === 'cae' ? [p[0], p[p.length - 1]] : p).map(sitio),
      v = u.F.v;
    u.w = 0;
    for (const f of u.fig) f.ta = giro(f.ta, 0, 1);
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1],
        b = P[i],
        L_ = Math.hypot(b.x - a.x, b.z - a.z),
        T = L_ / v;
      for (let t = 0; t < T;) {
        await wait(0.012);
        t += 0.012 * Math.max(1, vel);
        const k = cl(t / T),
          nx = lerp(a.x, b.x, k),
          nz = lerp(a.z, b.z, k);
        const g = u.mira(b.x + (P[i + 1] ? (P[i + 1].x - b.x) * k * 0.8 : 0), b.z + (P[i + 1] ? (P[i + 1].z - b.z) * k * 0.8 : 0));
        if (k < 0.96) u.a = giro(u.a, g, 0.13);
        u.x = nx;
        u.z = nz;
        u.sk = lerp(a.k, b.k, k);
        u.dy = lerp(a.y, b.y, k * k);
        if (u.k === 'bli' && Math.random() < 0.25) humo.push({ p: u.pos(u.fig[0]), s: 0.22, t: 0, d: 1.4, po: 1 });
      }
    }
    u.h = p[p.length - 1];
  }
  const JG = {
    mv: async e => {
      const u = Us.get(e.u);
      if (u) await mueve(u, e.p);
    },
    at: async e => {
      const a = Us.get(e.a),
        b = Us.get(e.b);
      if (!a || !b) return;
      enfoca(a, b);
      await dispara(a, b, e.d);
      if (e.r > 0 && b.hp > 0) await dispara(b, a, e.r);
    },
    die: async e => {
      const u = Us.get(e.u);
      if (!u) return;
      u.hp = 0;
      u.sync(1);
      on.hp?.(u.id);
      await wait(0.25);
    },
    cap: async e => {
      const o = OB[e.ob],
        c = SD[e.o].c;
      o.o = e.o;
      for (let i = 0; i < 3; i++) after(i * 0.18, () => ESC.push({ p: o.p.clone().setY(o.p.y + 0.3 + i * 0.5), t: 0, d: 1, c }));
      on.snd?.(0.2);
      on.cap?.(e.ob, e.o);
      if (e.ob === 'esc') SHM.uniforms.k.t = e.o ? 1 : 0;
      await wait(e.ob === 'esc' ? 1.1 : 0.7);
    },
    orb: async e => {
      const [x, z] = HX(e.h),
        y = alto(x, z);
      miraA(x, z);
      for (let i = 0; i < 3; i++) after(i * 0.17, () => ESC.push({ p: vec(x, y + 0.15, z), t: 0, d: 0.6, c: SD[0].c, in: 1 }));
      await wait(0.7);
      lanza(null, e.h, 0, tier ? 4 : 7, 0, (p, i) => {
        p.y = alto(p.x, p.z);
        const a = vec(p.x - 26, 95, p.z - 30);
        trz(a, p, SD[0].c, 210, 0.2);
        after(0.5, () => {
          rayos.push({ p: p.clone(), t: 0, d: 0.35, c: WHT, w: 6, k: 2.6 });
          golpe(p, i ? 1.5 : 2.6, 1);
        });
      });
      await wait(0.85);
      for (const q of e.hit) herir(Us.get(q.u), q.d);
      await wait(1.2);
    },
    bat: async e => {
      const b = OB.bat,
        [x, z] = HX(e.h);
      b.ta = Math.atan2(-(z - b.p.z + 0.72), x - b.p.x);
      await wait(0.7);
      lanza(null, e.h, 0, 4, 0, (p, i) => {
        p.y = alto(p.x, p.z);
        const d = i & 1 ? 0.2 : -0.2,
          a = vec(b.p.x + Math.cos(b.a) * 2.3 - Math.sin(b.a) * d, b.p.y + 1.35, b.p.z - 0.72 - Math.sin(b.a) * 2.3 - Math.cos(b.a) * d);
        b.rc = 1;
        rayos.push({ p: a.clone(), t: 0, d: 0.16, c: HOT, w: 2.6, k: 2.4 });
        parab(a, p, SD[e.o].c, 0.8, 5);
        on.snd?.(0.4);
        after(0.8, () => golpe(p, 1.7, 0.7));
      });
      await wait(1.15);
      for (const q of e.hit) herir(Us.get(q.u), q.d);
      await wait(1);
    },
    mark: async () => {},
    turno: async () => {},
    ref: async e => {
      const u = new Uni({ ...e.dat });
      for (const f of u.fig) f.el = 0;
      Us.set(u.id, u);
      ESC.push({ p: vec(u.x, alto(u.x, u.z) + 0.3, u.z), t: 0, d: 1, c: SD[1].c });
      on.ref?.(u.id);
      await wait(0.6);
    },
    baja: async () => {},
    fin: async e => {
      await wait(0.6);
      if (e.win) SHM.uniforms.k.t = 0;
      if (e.win)
        for (let i = 0; i < 5; i++)
          after(i * 0.22, () => ESC.push({ p: OB.man.p.clone().setY(OB.man.p.y + 0.4 + i * 0.7), t: 0, d: 1.6, c: SD[0].c }));
      await wait(0.9);
    },
  };
  // llegada: cada unidad baja en su nave; a los flancos les espera el fuego antiaéreo
  async function aterriza(ev) {
    const l = ev.filter(e => e.k === 'baja');
    for (const e of l) Us.get(e.u).see = 0;
    fase = 1;
    HOLO.value = 0;
    const T = 2.6;
    l.forEach((e, i) => {
      const u = Us.get(e.u),
        [x, z] = HX(e.h),
        y = alto(x, z),
        t0 = i * 0.28;
      after(t0, () => {
        if (u.k === 'col' || u.k === 'cae') {
          u.see = 1;
          u.fl = 60;
          u.ca = { t: 0, T: u.k === 'col' ? 1.7 : 2.2, d: e.d };
        } else naves.push({ x, z, y, t: 0, T, e, u });
      });
    });
    await wait(0.28 * l.length + T + 2.2);
  }
  function nave(n, dt) {
    n.t += dt;
    const k = cl(n.t / n.T),
      e = 1 - Math.pow(1 - k, 2.6);
    let y = n.y + 62 * (1 - e),
      x = n.x - 46 * (1 - e),
      z = n.z + 10 * (1 - e),
      pi = (1 - k) * 0.22;
    if (n.t > n.T + 0.9) {
      const o = n.t - n.T - 0.9;
      y += o * o * 17;
      x -= o * o * 12;
      pi = o * 0.16;
      if (o > 2.4) return false;
    }
    if (k >= 1 && !n.ok) {
      n.ok = 1;
      n.u.see = 1;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        humo.push({
          p: vec(n.x + Math.cos(a) * 1.5, n.y + 0.1, n.z + Math.sin(a) * 1.5),
          v: vec(Math.cos(a) * 2.4, 0.3, Math.sin(a) * 2.4),
          s: 0.75,
          t: 0,
          d: 1.7,
          po: 1,
        });
      }
      on.snd?.(0.2);
      if (n.e.d > 0) herir(n.u, n.e.d);
    }
    if (n.e.d > 0 && k > 0.25 && k < 1 && Math.random() < dt * 24) {
      const b = OB.bat.p,
        q = vec(x + rnd(2.4, -2.4), y + rnd(2, -1), z + rnd(2.4, -2.4));
      trz(vec(b.x, b.y + 1.4, b.z - 0.7), q, SD[1].c, 120, 0.05);
      if (Math.random() < 0.5) pum(q, rnd(0.8, 0.4), 0.8, 0.8, 0.5);
    }
    q1.setFromAxisAngle(v4.set(0, 0, 1), pi);
    m1.compose(v1.set(x, y + 0.05, z), q1, v2.set(0.92, 0.92, 0.92));
    NV.add(m1);
    const po = k < 1 ? 1 : n.t > n.T + 0.7 ? 1.3 : 0.25;
    for (const e of NV.M.e) {
      v3.copy(e.p).multiplyScalar(0.92).applyQuaternion(q1).add(v1);
      fx.glow(v3, SD[0].c, 0.9 * po, 1.1);
      v4.copy(v3);
      v4.y -= 1.9 * po;
      fx.line(v4, v3, SD[0].c, 1.3 * po, 0.24, 1.3);
    }
    return true;
  }
  async function play(ev, sn) {
    for (const e of ev) {
      if (dead) return;
      if (e.k === 'ref') e.dat = sn;
      const f = JG[e.k];
      if (e.k === 'baja') continue;
      if (f) await f(e);
    }
  }
  /* cámara */
  const CM = { x: 0, z: 0.8, d: 58, yaw: 0, pit: 0.7 },
    CT = { ...CM },
    LIM = () => {
      CT.x = cl(CT.x, -TE.X1 + 4, TE.X1 - 3);
      CT.z = cl(CT.z, -TE.Z1 + 2, TE.Z1);
      CT.d = cl(CT.d, 17, CT.mx || 64);
      CT.pit = cl(CT.pit, 0.42, 1.25);
    };
  let W = 0,
    H = 0;
  const enfoca = (a, b) => {
      if (CT.d < 34 && !calm) {
        CT.x = lerp(CT.x, (a.x + b.x) / 2, 0.7);
        CT.z = lerp(CT.z, (a.z + b.z) / 2, 0.7);
        LIM();
      }
    },
    miraA = (x, z) => {
      if (CT.d < 34 && !calm) {
        CT.x = x;
        CT.z = z;
        LIM();
      }
    };
  const OU = { k: { value: 0 }, s: { value: new THREE.Vector2(0.5, 0.5) }, T: { value: 0 }, wh: { value: 0 } },
    out = makeOut(R, scene, cam, OU, { ms: tier ? 2 : 4, taps: 4 });
  let esc = tier ? 0.8 : Math.min(devicePixelRatio || 1, 1.5);
  out.fin.uniforms.g.value = 0.34;
  const size = () => {
    W = cv.clientWidth || innerWidth;
    H = cv.clientHeight || innerHeight;
    R.setPixelRatio(esc);
    R.setSize(W, H, false);
    out.size(Math.round(W * esc), Math.round(H * esc));
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
    /* todo el tablero a la vista */ const f = Math.tan((16 * Math.PI) / 180);
    CT.mx = cl(Math.max((TE.X1 + 1.5) / ((f * W) / H) + 8, ((TE.Z1 + 5) / f) * 0.86), 40, 96);
    if (!size.ok) {
      size.ok = 1;
      CT.d = CM.d = CT.mx;
      if (!calm) {
        CM.d *= 1.35;
        CM.pit = 0.5;
      }
    }
    LIM();
  };
  const ray = new THREE.Raycaster(),
    pl = new THREE.Plane(vec(0, 1, 0), 0),
    suelo = (x, y) => {
      const b = cv.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((x - b.left) / b.width) * 2 - 1, 1 - ((y - b.top) / b.height) * 2), cam);
      const o = ray.ray.origin,
        d = ray.ray.direction;
      let t = (o.y - 3) / -d.y;
      for (let i = 0; i < 60; i++) {
        v3.copy(o).addScaledVector(d, t);
        const h = v3.y - Math.max(-0.4, alto(v3.x, v3.z));
        if (h < 0.03) break;
        t += h * 0.8;
      }
      return v3.clone();
    };
  const casilla = (x, y) => {
    const p = suelo(x, y);
    let b = -1,
      bd = HS * HS;
    for (let h = 0; h < DW * DH; h++) {
      const [a, c] = HX(h),
        d = (p.x - a) ** 2 + (p.z - c) ** 2;
      if (d < bd) {
        bd = d;
        b = h;
      }
    }
    return b;
  };
  const ab = new AbortController(),
    sg = { signal: ab.signal };
  let dr = null;
  cv.addEventListener(
    'pointerdown',
    e => {
      dr = { x: e.clientX, y: e.clientY, b: e.button, m: 0 };
      cv.setPointerCapture(e.pointerId);
    },
    sg,
  );
  cv.addEventListener(
    'pointermove',
    e => {
      if (dr) {
        const dx = e.clientX - dr.x,
          dy = e.clientY - dr.y;
        if (!dr.m && Math.hypot(dx, dy) < 6) return;
        dr.m = 1;
        dr.x = e.clientX;
        dr.y = e.clientY;
        if (dr.b === 2) {
          CT.yaw = cl(CT.yaw - dx * 0.005, -1.1, 1.1);
          CT.pit += dy * 0.004;
        } else {
          const k = CM.d * 0.00105,
            c = Math.cos(CM.yaw),
            s = Math.sin(CM.yaw);
          CT.x -= (dx * c + dy * s * 1.3) * k;
          CT.z -= (-dx * s + dy * c * 1.3) * k;
        }
        LIM();
      } else on.hover?.(casilla(e.clientX, e.clientY));
    },
    sg,
  );
  cv.addEventListener(
    'pointerup',
    e => {
      const d = dr;
      dr = null;
      if (d && !d.m) on.click?.(casilla(e.clientX, e.clientY), d.b);
    },
    sg,
  );
  cv.addEventListener('pointerleave', () => on.hover?.(-1), sg);
  cv.addEventListener('contextmenu', e => e.preventDefault(), sg);
  cv.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      const p = suelo(e.clientX, e.clientY),
        k = Math.exp(e.deltaY * 0.0011),
        d = cl(CT.d * k, 17, CT.mx);
      if (d < CT.d) {
        CT.x = lerp(CT.x, p.x, 0.16);
        CT.z = lerp(CT.z, p.z, 0.16);
      }
      CT.d = d;
      if (d >= CT.mx - 0.5) {
        CT.x = 0;
        CT.z = 0.8;
      }
      LIM();
    },
    { passive: false, signal: ab.signal },
  );
  addEventListener('resize', size, sg);
  /* aire del planeta: nieve, ceniza o arena */
  const AI = bio.aire
      ? Array.from({ length: tier ? 60 : 150 }, () => ({ p: vec(rnd(30, -30), rnd(14), rnd(20, -18)), v: rnd(1, 0.4), h: rnd(6) }))
      : [],
    aiC = bio.aire && new C3(bio.aire[0]);
  let last = performance.now(),
    raf = 0,
    ft = [],
    lento = 0;
  function frame(now) {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const rd = (now - last) / 1000;
    last = now;
    const dt = Math.min(0.25, rd) * vel;
    clock += dt;
    U.T.value = clock;
    OU.T.value = clock;
    for (let i = 0; i < later.length; i++)
      if (later[i].t <= clock) {
        const x = later.splice(i--, 1)[0];
        x.f();
      }
    // si el equipo no llega, baja la resolución
    if (rd < 2 && !document.hidden) {
      ft.push(rd);
      const lim = rd > 0.1 ? 6 : 50;
      if (ft.length > lim) {
        const m = [...ft].sort((a, b) => a - b)[ft.length >> 1];
        ft = [];
        /* sin tarjeta gráfica: de golpe a lo mínimo, sin esperar */ if (m > 0.1) {
          if (lento < 9) {
            lento = 9;
            esc = 0.4;
            sun.castShadow = false;
            size();
          }
        } else if (m > 0.024 && lento < 4) {
          lento++;
          esc = Math.max(0.5, esc * 0.82);
          size();
        }
      }
    }
    const k = 1 - Math.exp(-Math.min(0.05, rd) * (calm ? 60 : 3.2));
    for (const q of ['x', 'z', 'd', 'yaw', 'pit']) CM[q] = lerp(CM[q], CT[q], k);
    shake = Math.max(0, shake - rd * 1.6);
    const sk = calm ? 0 : shake * shake * 0.5,
      cp = Math.cos(CM.pit);
    cam.position.set(
      CM.x + Math.sin(CM.yaw) * cp * CM.d + rnd(sk, -sk),
      Math.sin(CM.pit) * CM.d + rnd(sk, -sk),
      CM.z + Math.cos(CM.yaw) * cp * CM.d,
    );
    cam.lookAt(CM.x, 0, CM.z);
    cam.updateMatrixWorld();
    sky.position.copy(cam.position);
    {
      const s = SHM.uniforms;
      s.ht.value += dt * 0.9;
      const t = s.k.t ?? s.k.value;
      s.k.value = lerp(s.k.value, t, 1 - Math.exp(-dt * 2.2));
    }
    for (const u of Us.values()) u.step(dt);
    for (const q in OB) {
      const o = OB[q];
      pon(o.L[o.o], o.p.x, o.p.y, o.p.z, 0, 1);
      if (q === 'esc') {
        const L_ = nuc[o.o];
        q1.setFromAxisAngle(v4.set(0.3, 1, 0.2).normalize(), clock * 0.9);
        m1.compose(v1.set(o.p.x, o.p.y + 2.15 + Math.sin(clock * 1.3) * 0.08, o.p.z - 0.95), q1, v2.set(1, 1, 1));
        L_.add(m1);
        fx.glow(v1, SD[o.o].c, 0.8 + Math.sin(clock * 3) * 0.15, 1.9);
      }
      if (q === 'bat') {
        o.a = giro(o.a, o.ta, 1 - Math.exp(-dt * 4));
        o.rc = Math.max(0, o.rc - dt * 2);
        q1.setFromAxisAngle(Y, o.a);
        v1.set(-o.rc * 0.3, 0, 0).applyQuaternion(q1);
        m1.compose(v1.add(v4.set(o.p.x, o.p.y + 0.82, o.p.z - 0.72)), q1, v2.set(1, 1, 1));
        bac[o.o].add(m1);
      }
    }
    for (let i = 0; i < naves.length; i++) if (!nave(naves[i], dt)) naves.splice(i--, 1);
    for (let i = 0; i < shells.length; i++) {
      const s = shells[i];
      s.t += dt;
      const q = s.t / s.d;
      if (q >= 1) {
        shells.splice(i--, 1);
        continue;
      }
      const at = (k, o) => {
        o.lerpVectors(s.a, s.b, k);
        if (s.h) o.y += Math.sin(Math.PI * k) * s.h;
        return o;
      };
      at(q, v3);
      at(Math.max(0, q - (s.h ? 0.07 : s.l / Math.max(0.1, s.a.distanceTo(s.b)))), v4);
      fx.line(v4, v3, s.c, s.h ? 3 : 2.6, s.w, 1.2);
      if (s.h) fx.glow(v3, s.c, 1.6, 0.5);
    }
    for (let i = 0; i < booms.length; i++) {
      const b = booms[i];
      b.t += dt;
      if (b.t >= b.d) {
        booms.splice(i--, 1);
        continue;
      }
      fx.boom(b.p, b.s * 1.25, b.t / b.d, b.sd, b.k);
    }
    for (let i = 0; i < rayos.length; i++) {
      const b = rayos[i];
      b.t += dt;
      if (b.t >= b.d) {
        rayos.splice(i--, 1);
        continue;
      }
      fx.glow(b.p, b.c, b.k * (1 - b.t / b.d), b.w);
    }
    for (let i = 0; i < sparks.length; i++) {
      const b = sparks[i];
      b.t += dt;
      if (b.t >= b.d) {
        sparks.splice(i--, 1);
        continue;
      }
      v4.copy(b.p);
      b.v.y -= dt * 9;
      b.p.addScaledVector(b.v, dt);
      fx.line(v4.addScaledVector(b.v, -0.02), b.p, HOT, 2.2 * (1 - b.t / b.d), 0.022, 0);
    }
    for (let i = 0; i < humo.length; i++) {
      const b = humo[i];
      b.t += dt;
      if (b.t >= b.d) {
        humo.splice(i--, 1);
        continue;
      }
      if (b.po) {
        const g = b.t / b.d;
        if (b.v) b.p.addScaledVector(b.v, dt * (1 - g));
        fx.boom(b.p, b.s * (1 + g * 1.8), 0.5 + g * 0.5, b.p.x % 7, 1);
      } else if ((b.n = (b.n || 0) - dt) < 0) {
        b.n = 0.42;
        booms.push({ p: b.p.clone().add(vec(rnd(0.2, -0.2), 0.3, rnd(0.2, -0.2))), s: b.s, d: 3.4, t: 1.9, sd: rnd(9), k: 0.55, up: 1 });
      }
    }
    for (const b of booms)
      if (b.up) {
        b.p.y += dt * 0.85;
        b.p.x += dt * 0.35;
        b.s += dt * 0.12;
      }
    for (const f of fuegos) {
      f.t += dt;
      if ((f.n = (f.n || 0) - dt) < 0) {
        f.n = 1.3;
        booms.push({ p: f.p.clone(), s: f.s, d: 8, t: 4.4, sd: rnd(9), k: 0.5, up: 1 });
      }
      fx.glow(f.p, HOT, 0.5 + Math.random() * 0.25, f.s * 1.5);
    }
    for (let i = 0; i < ESC.length; i++) {
      const e = ESC[i];
      e.t += dt;
      const g = e.t / e.d;
      if (g >= 1) {
        ESC.splice(i--, 1);
        continue;
      }
      const r = e.in ? lerp(4.5, 1, g) : 0.5 + 2.6 * sm(g),
        N = 36;
      for (let j = 0; j < N; j++) {
        const a = (j / N) * TAU,
          b = ((j + 1) / N) * TAU;
        fx.line(
          v3.set(e.p.x + Math.cos(a) * r, e.p.y, e.p.z + Math.sin(a) * r),
          v4.set(e.p.x + Math.cos(b) * r, e.p.y, e.p.z + Math.sin(b) * r),
          e.c,
          2 * (1 - g),
          0.05,
          -1,
        );
      }
    }
    for (const a of AI) {
      a.p.y -= dt * a.v * (data.type === 'volcanico' ? -0.7 : 1.1);
      a.p.x += dt * (1.2 + Math.sin(clock * 0.5 + a.h));
      if (a.p.y < 0) a.p.y += 14;
      if (a.p.y > 14) a.p.y -= 14;
      if (a.p.x > 30) a.p.x -= 60;
      fx.glow(a.p, aiC, bio.aire[1] * 0.55, 0.1);
    }
    if (!calm && Math.random() < dt * 0.5) {
      const p = vec(rnd(120, -90), rnd(120, 70), -240);
      rayos.push({ p, t: 0, d: 0.5, c: Math.random() < 0.5 ? SD[0].c : HOT, w: rnd(12, 5), k: 1.4 });
    }
    for (const q of Ks) if (!q.fijo) q.end();
    fx.end();
    if (qp.includes('o')) {
      R.setRenderTarget(null);
      R.render(scene, cam);
    } else out.render();
    on.frame?.();
  }
  size();
  await R.compileAsync?.(scene, cam);
  if (on.stop?.()) {
    R.dispose();
    R.forceContextLoss();
    return null;
  }
  raf = requestAnimationFrame(t => {
    last = t;
    frame(t);
  });
  const est = TE.est,
    ctl = {
      tier,
      D: D0,
      play,
      aterriza,
      zona() {
        fase = 0;
        HOLO.value = 1;
      },
      vel(v) {
        vel = v;
      },
      coloca(id, h) {
        const u = Us.get(id);
        if (!u) return;
        const s = sitio(h);
        Object.assign(u, { h, x: s.x, z: s.z, sk: s.k, dy: s.y });
      },
      casillas(m) {
        est.fill(0);
        for (const h in m) {
          const [c, a] = m[h],
            i = h * 4;
          est[i] = c.r;
          est[i + 1] = c.g;
          est[i + 2] = c.b;
          est[i + 3] = a;
        }
        TE.tE.needsUpdate = true;
      },
      color: hex,
      hp: id => Us.get(id)?.hp ?? 0,
      ids: () => [...Us.values()].filter(u => u.hp > 0 && (u.see || fase === 0)).map(u => u.id),
      punto(id) {
        const u = Us.get(id);
        v3.set(u.x, alto(u.x, u.z) + ALT[u.k] + (u.see ? Math.min(u.fl, 40) : 0), u.z);
        return this.pant(v3);
      },
      casa(h, y = 0.5) {
        const [x, z] = HX(h);
        return this.pant(v3.set(x, alto(x, z) + y, z));
      },
      pant(p) {
        v4.copy(p).project(cam);
        return { x: ((v4.x + 1) * W) / 2, y: ((1 - v4.y) * H) / 2, v: v4.z < 1 };
      },
      cam(o) {
        Object.assign(CT, o);
        LIM();
        if (o.ya) Object.assign(CM, CT);
      },
      cm: () => ({ ...CT }),
      info: () => R.info.render,
      gpu,
      stop() {
        dead = 1;
        cancelAnimationFrame(raf);
        ab.abort();
        R.dispose();
        R.forceContextLoss();
        if (DES3D.ctl === ctl) DES3D.ctl = null;
      },
    };
  return (DES3D.ctl = ctl);
}
const DES3D = (window.DES3D = { open, ctl: null });

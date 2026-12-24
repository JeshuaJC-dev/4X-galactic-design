import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import KIT from './piezas.glb';
import iC from './cielo.webp';
import { bake, makeSky } from './espacio.js';
import { makeFx, noise3D } from './efectos.js';
import { makeOut } from './imagen.js';
import VIS from './visibles.json';
import { piel, simbolos } from './texturas.js';
// Portada en 3D: la ruina precursora. La interfaz (src/ui-portada.js) la monta sobre su lienzo y la destruye al salir del menú.
// Devuelve al momento {listo, pausa, entra, sale, stop}; `listo` se resuelve a false si el equipo no puede con ella (se queda la foto).
const nombreGPU = () => {
  const g = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' }),
    e = g?.getExtension('WEBGL_debug_renderer_info'),
    n = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '';
  g?.getExtension('WEBGL_lose_context')?.loseContext();
  return g ? n || '?' : null;
};
function start(o) {
  const oy = new AbortController(),
    ctl = {
      muerto: 0,
      stop() {
        if (ctl.muerto) return;
        ctl.muerto = 1;
        oy.abort();
        ctl.fuera?.();
      },
      pausa() {},
      entra(f) {
        f();
      },
      sale() {},
    },
    FIN = {};
  const gpu = nombreGPU();
  if (gpu === null || /SwiftShader|Basic Render|llvmpipe/i.test(gpu)) {
    ctl.listo = Promise.resolve(false);
    return ctl;
  }
  const rel = async () => {
    await new Promise(r => setTimeout(r));
    if (ctl.muerto) throw FIN;
  };
  ctl.listo = montar(o, ctl, gpu, rel, oy.signal, () => {
    ctl.stop();
    o.foto();
  })
    .then(() => true)
    .catch(e => {
      ctl.stop();
      if (e !== FIN) console.warn('Portada en 3D:', e);
      return false;
    });
  return ctl;
}
window.MENU3D = { start };
async function montar(o, ctl, gpu, rel, signal, foto) {
  const T0 = performance.now(),
    V3 = THREE.Vector3,
    C3 = THREE.Color,
    Q4 = THREE.Quaternion,
    vec = (x = 0, y = 0, z = 0) => new V3(x, y, z),
    cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
    lerp = (a, b, t) => a + (b - a) * t,
    sm = t => {
      t = cl(t);
      return t * t * (3 - 2 * t);
    },
    ease = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)),
    TAU = 6.2831853;
  const OJO = vec(-70, -84, 236);
  let sd = 20261;
  const rnd = (a = 1, b = 0) => b + ((sd = (sd * 16807) % 2147483647) / 2147483647) * (a - b),
    pick = l => l[(rnd() * l.length) | 0],
    hs = (a, b = 0) => {
      const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
  const qp = new URLSearchParams(location.search),
    calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
    nivel = qp.get('menu'),
    tier = ['baja', 'fija'].includes(nivel) || (/Intel(?!.*Arc)|UHD|Iris/i.test(gpu) && nivel !== 'alta') ? 1 : 0;
  let fija = nivel === 'fija',
    raf = 0;
  const dbg = (window.M3 = { gpu, tier });
  await rel();
  const R = new THREE.WebGLRenderer({ canvas: o.c, antialias: false, powerPreference: 'high-performance' });
  ctl.fuera = () => {
    cancelAnimationFrame(raf);
    dbg.stop = 1;
    if (dbg.comp) return;
    /* three sigue preguntando por los programas: se cierra al terminar de compilar */ R.dispose();
    R.forceContextLoss();
    if (window.M3 === dbg) delete window.M3;
  };
  o.c.addEventListener('webglcontextlost', () => !ctl.muerto && foto(), { signal });
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = 1;
  R.shadowMap.enabled = true;
  R.shadowMap.type = tier ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  R.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(46, 1, 0.3, 3200),
    UT = { value: 0 };
  /* medidas: el pozo mira hacia +z; NF anillos octogonales que se pierden hacia la estrella */
  const NF = 13,
    FR = [];
  {
    let z = 16;
    for (let k = 0; k < NF; k++) {
      const D = k ? rnd(34, 22) : 34;
      FR.push({ R: k ? lerp(39, 24, k / NF) + rnd(3, -3) : 40, z, D, w: k ? 13 : 14 });
      z -= D + rnd(22, 9);
    }
  }
  /* el pozo baja inclinado, casi en la línea de la mirada, para que se vea el fondo desde abajo */
  const AX = 0.268,
    AY = 0.3,
    SP = vec(840 * AX, 840 * AY, -840),
    ex = z => Math.max(0, -z) * AX,
    ey = z => Math.max(0, -z) * AY,
    oct = (x, y) => {
      let m = 0;
      for (let j = 0; j < 4; j++) {
        const a = (j * TAU) / 8;
        m = Math.max(m, Math.abs(x * Math.cos(a) + y * Math.sin(a)));
      }
      return m;
    },
    fr = new Float32Array(NF + 1),
    fz = new Float32Array(NF + 1),
    fe = new Float32Array(NF + 1),
    fo = Array.from({ length: NF + 1 }, (_, k) =>
      k < NF ? new THREE.Vector2(ex(FR[k].z - FR[k].D / 2), ey(FR[k].z - FR[k].D / 2)) : new THREE.Vector2(),
    );
  const nz = noise3D(tier ? 32 : 64),
    G = await piel(tier ? 1024 : 2048, tier ? 2 : 8, rel);
  await rel();
  const GT = simbolos();
  await rel();
  const FOG = `uniform vec3 sp;uniform float T,E;uniform highp sampler3D nz;
vec4 neb(vec3 w){vec3 v=w-cameraPosition;float d=length(v);vec3 r=v/d;float g=max(0.,dot(r,normalize(sp-cameraPosition)));float bq=mix(1.,.10,smoothstep(-10.,50.,w.z));float n=texture(nz,w*.0042+vec3(T*.0016,-T*.003,0.)).r,n2=${tier ? 'n' : 'texture(nz,w*.013-vec3(0.,T*.004,0.)).r'};
 float f=1.-exp(-max(0.,d-190.)*mix(.0013,.0040,smoothstep(-40.,20.,w.z+max(0.,length(w.xy+w.z*vec2(.268,.300))-70.)*4.))*(.35+n*.9+n2*.35));f=max(f,smoothstep(-34.,-190.,w.y+n*46.)*.93);
 float fa=smoothstep(380.,900.,d);n=mix(n,.5,fa);vec3 a=vec3(.019,.027,.037)*(.7+n*.8)+vec3(.62,.78,.95)*(pow(g,260.)*.30+pow(g,40.)*.030+pow(g,6.)*.012)*E*bq*(.6+n2*.8)+vec3(.022,.034,.050)*smoothstep(420.,1250.,d)*(1.25-.75*smoothstep(-200.,900.,w.y));return vec4(a,min(f,mix(.93,.80,fa)));}`;
  const SU = {
    sp: { value: SP },
    T: UT,
    E: { value: 1 },
    nz: { value: nz },
    G: { value: G },
    fr: { value: fr },
    fz: { value: fz },
    fe: { value: fe },
    fo: { value: fo },
  };
  /* material de la máquina: piel con relieve a dos escalas, luz de la estrella y niebla */
  const ROT = `uniform float fr[${NF + 1}],fz[${NF + 1}];uniform vec2 fo[${NF + 1}];vec3 giro(vec3 p,float k,float m){if(k<-.5)return p;int i=int(k+.5);float c=cos(fr[i]),s=sin(fr[i]);return vec3(vec2(c*p.x-s*p.y,s*p.x+c*p.y)+fo[i]*m,p.z+fz[i]*m);}`;
  const SOMBRA = `float sombra(sampler2D m,vec2 S,float it,float b,float rd,vec4 c){vec3 q=c.xyz/c.w;q.z+=b;if(any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q.xy,vec2(1.)))||q.z>1.)return 1.;vec2 k=q.xy*S+.5,f=fract(k);ivec2 i=ivec2(floor(k))-1,L=ivec2(S)-1;
#define SB(x,y) step(q.z,unpackRGBAToDepth(texelFetch(m,clamp(i+ivec2(x,y),ivec2(0),L),0)))
 float a=SB(-1,-1)+SB(2,-1)+SB(-1,2)+SB(2,2)+SB(0,0)+SB(1,1);if(a<.5)return 1.-it;if(a>5.5)return 1.;
 vec4 w=vec4(1.-f.x,1.,1.,f.x);a=dot(w,vec4(SB(-1,-1),SB(0,-1),SB(1,-1),SB(2,-1)))*(1.-f.y)+dot(w,vec4(SB(-1,0),SB(0,0),SB(1,0),SB(2,0)))+dot(w,vec4(SB(-1,1),SB(0,1),SB(1,1),SB(2,1)))+dot(w,vec4(SB(-1,2),SB(0,2),SB(1,2),SB(2,2)))*f.y;return mix(1.,a/9.,it);}`,
    LUCES = THREE.ShaderChunk.lights_fragment_begin.replace(
      '( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap',
      '( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) ? sombra( directionalShadowMap',
    );
  const MEGA = s => {
    Object.assign(s.uniforms, SU);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>\nattribute vec4 iS,iP;uniform float T;varying vec3 vL,vN0,wP;varying vec4 vP;varying float vSd;${ROT}`,
      )
      .replace(
        '#include <defaultnormal_vertex>',
        'mat3 im=mat3(instanceMatrix);vec3 tn=im*(objectNormal/max(iS.xyz*iS.xyz,vec3(1e-4)));tn=giro(tn,iP.x,0.);vec3 transformedNormal=normalize(mat3(viewMatrix)*tn);',
      )
      .replace(
        '#include <begin_vertex>',
        'vec3 transformed=position;vL=position*iS.xyz;vN0=normal;vP=iP;vSd=iS.w;if(iP.y>=0.){float q=fract(T/(16.+iS.w*22.)+iP.y);float b=smoothstep(0.,.16,q)*(1.-smoothstep(.80,.94,q));transformed.y-=(1.-b)*1.15;}',
      )
      .replace(
        '#include <project_vertex>',
        'vec4 wp=instanceMatrix*vec4(transformed,1.);wp.xyz=giro(wp.xyz,iP.x,1.);wP=wp.xyz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;',
      )
      .replace('#include <worldpos_vertex>', 'vec4 worldPosition=wp;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nprecision highp sampler3D;varying vec3 vL,vN0,wP;varying vec4 vP;varying float vSd;uniform sampler2D G;uniform float fe[${NF + 1}];${FOG}`,
      )
      .replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n#ifdef USE_SHADOWMAP\n' + SOMBRA + '\n#endif')
      .replace('#include <lights_fragment_begin>', LUCES)
      .replace(
        '#include <normal_fragment_maps>',
        `vec3 al=abs(vN0);vec2 gu=al.y>.6?vL.xz:al.x>al.z?vL.zy:vL.xy;gu+=vSd*vec2(37.,91.);vec4 g1=texture2D(G,gu/(vP.w>2.?210.:27.)),g2=texture2D(G,gu/6.1+.37);float ds=length(vViewPosition),k2=1.-smoothstep(90.,330.,ds);vec2 gn=(g1.xy-.5)*2.1+(g2.xy-.5)*1.5*k2;
   {vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(gu),s1=dFdy(gu);vec3 nn=normal,a=cross(q1,nn),b=cross(nn,q0);vec3 Tt=a*s0.x+b*s1.x,Bb=a*s0.y+b*s1.y;float dt=max(dot(Tt,Tt),dot(Bb,Bb));float sc=dt==0.?0.:inversesqrt(dt);normal=normalize(nn+(Tt*gn.x+Bb*gn.y)*sc*.85);}
   float hu=(.35+g1.b*1.05)*(mix(1.,.45+g2.b*.95,k2*.8));{float m1=texture(nz,wP*.011+vSd*.7).r,ch=0.,m2=0.;if(k2>0.){ch=textureLod(nz,vec3(wP.x*.13,wP.y*.012,wP.z*.13),0.).r;m2=${tier ? '1.-ch' : 'textureLod(nz,vec3(gu*.21,vSd*5.),0.).r'};}vec3 tn=mix(vec3(.80,.93,1.06),vec3(1.10,.98,.84),smoothstep(.34,.66,m1+(vSd-.5)*.34));tn=mix(tn,vec3(1.02,.66,.44),smoothstep(.60,.80,m2*.55+ch*.55)*.55*k2);tn=abs(vP.w-.25)<.01?vec3(1.02,.99,.95):tn;diffuseColor.rgb*=tn*hu*vP.z*(.58+.84*m1)*(.80+.40*fract(vSd*7.31))*mix(1.,.62,smoothstep(.52,.72,ch)*k2);}`,
      )
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
   {vec3 wN=inverseTransformDirection(normal,viewMatrix),L=sp-wP;float dl=length(L);L/=dl;float nl=max(0.,dot(wN,L));vec3 V=normalize(cameraPosition-wP);float gz=pow(1.-max(0.,dot(wN,V)),3.);float in0=1.-smoothstep(${(FR[0].R + 3).toFixed(1)},${(FR[0].R + 34).toFixed(1)},length(wP.xy-vec2(${AX},${AY})*max(0.,-wP.z)));in0=max(in0,.12);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.85,.93,1.)*(nl*1.9+gz*nl*3.)*E*in0;
   float ek=vP.x<-.5?0.:fe[int(vP.x+.5)];reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.60,.30)*ek*.42;}
   if(vP.w>0.){if(g1.a>.004)totalEmissiveRadiance+=vec3(1.,.86,.62)*g1.a*step(.58,textureLod(nz,wP*.03+vSd*3.,0.).r+.30*vSd)*4.2*min(vP.w,1.6);if(g2.a*k2>.004)totalEmissiveRadiance+=vec3(.8,.92,1.)*g2.a*k2*step(.50,textureLod(nz,wP*.05+vSd,0.).r)*1.2*vP.w;}`,
      )
      .replace('#include <opaque_fragment>', 'vec4 fg=neb(wP);outgoingLight=mix(outgoingLight,fg.rgb,fg.a);\n#include <opaque_fragment>');
  };
  function mega(o = {}) {
    const m = tier
      ? new THREE.MeshLambertMaterial({ color: o.c || '#848c93', vertexColors: true })
      : new THREE.MeshStandardMaterial({ color: o.c || '#8f979e', metalness: o.m ?? 0.25, roughness: o.r ?? 0.72, vertexColors: true });
    m.onBeforeCompile = MEGA;
    return m;
  }
  const parse = b => new Promise((o, e) => new GLTFLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), '', o, e)),
    kit = {};
  {
    const g = await parse(KIT);
    g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => {
      if (o.isMesh) {
        const n = o.name.replace(/_\d+$/, m => (/^[kl]_\d+$/.test(o.name) ? m : ''));
        (kit[n] ??= []).push(o);
      }
    });
  }
  {
    const b = new THREE.BoxGeometry(1, 1, 1);
    b.translate(0, 0.5, 0);
    b.setAttribute('color', new THREE.BufferAttribute(new Float32Array(72).fill(1), 3));
    kit.caja = [{ geometry: b }];
  }
  await rel();
  /* colocador: apunta cada pieza (qué, dónde, hacia dónde mira, tamaño) y al final se crean los lotes */
  let np0 = 0;
  const VB = VIS.v && !qp.has('todo') ? atob(VIS.v) : '',
    ve = i => (VB ? (VB.charCodeAt(i >> 2) >> ((i & 3) * 2)) & 3 : 2),
    pos0 = vec(),
    lots = {},
    qA = new Q4(),
    qB = new Q4(),
    UPY = vec(0, 1, 0),
    mA = new THREE.Matrix4();
  const LEJOS = 0.048;
  function put(k, p, n, sx, sy, sz, o = {}) {
    qA.setFromUnitVectors(UPY, n);
    if (o.q) qA.copy(o.q);
    let a = o.a ?? 0;
    if (o.t) {
      /* alinea el eje x local con la tangente */ const x = vec(1, 0, 0).applyQuaternion(qA),
        c = x.dot(o.t),
        s = vec().crossVectors(x, o.t).dot(n);
      a = Math.atan2(s, c);
    }
    qB.setFromAxisAngle(UPY, a);
    qA.multiply(qB);
    mA.compose(p, qA, vec(sx, sy, sz));
    if (tier || ((o.f ?? -1) < 0 && Math.max(sx, sz) < p.distanceTo(OJO) * LEJOS) || p.z < -70 || p.x > 130 || p.y > 120 || p.y < -110)
      k = k === 'losa' ? 'losal' : k.replace('k_', 'l_');
    const key = k + (o.g != null ? '|g' : '');
    const id = np0++,
      vi = ve(id),
      az = rnd();
    /* el azar se gasta siempre: si no, cambiaría la ciudad */ if (vi)
      (lots[key] ??= []).push({
        id,
        vi,
        d: p.distanceToSquared(OJO),
        m: mA.clone(),
        s: [sx, sy, sz, az],
        p: [o.f ?? -1, o.g ?? -1, o.l ?? 1, o.w ?? 1],
      });
  }
  const KB = ['k_0', 'k_1', 'k_2', 'k_3', 'k_4', 'k_5', 'k_6', 'k_8'],
    KW = ['k_10', 'k_10', 'k_10', 'k_11', 'k_11', 'k_12', 'k_2', 'k_4'],
    glifos = [],
    Z = vec(0, 0, 1);
  // pieza para una cara: las que tienen plantas o nichos se colocan derechas y la compuerta solo donde no se deforma
  const cara = (w, h) => {
      const q = rnd();
      return q < 0.1 && w / h > 0.74 && w / h < 1.35 ? 'k_13' : q < 0.56 ? pick(KW) : pick(KB);
    },
    muro = (p, n, up, w, d, h, o) => put(cara(w, h), p, n, w, d, h, { ...o, t: vec().crossVectors(up, n) });
  const glifo = (p, n, t, s, f) => glifos.push({ p, n, t, s, f, e: 0, h: 0, id: rnd(64) | 0, w: vec() });
  /* anillos del pozo */
  FR.forEach((F, k) => {
    for (let j = 0; j < 8; j++) {
      const a = ((j + 0.5) * TAU) / 8,
        d = vec(Math.cos(a), Math.sin(a), 0),
        t = vec(-Math.sin(a), Math.cos(a), 0),
        L = 2 * F.R * Math.tan(TAU / 16),
        roto = k > 0 && hs(k * 7 + 3, j) < 0.13,
        at = (r, s, z) => vec().addScaledVector(d, r).addScaledVector(t, s).setZ(z),
        o = { f: k, t };
      if (roto) {
        for (let i = 0; i < 4; i++) put('k_9', at(F.R + 7, ((i - 1.5) * L) / 4, F.z - F.D * 0.5), Z, L / 4, rnd(12, 7), 13, { ...o, w: 0 });
        continue;
      }
      const W = k ? 34 : 16;
      put('caja', at(F.R + W / 2 + 0.6, 0, F.z - F.D), Z, L * (1 + (W / F.R) * 0.42), F.D - 0.6, W, { ...o, l: 0.8, w: 0.4 });
      // cara: banda de símbolos y, por fuera, maquinaria
      const n = Math.max(3, Math.round(L / 8.6)),
        w = L / n;
      for (let i = 0; i < n; i++) {
        const s = (i - (n - 1) / 2) * w,
          p = at(F.R + 4.6, s, F.z - 0.7);
        put('losa', p, Z, w * 0.985, 3.2, 9.2, { ...o, w: 0, l: 1.12 });
        glifo(at(F.R + 4.6, s, F.z + 0.86), Z, t, Math.min(w, 9) * 0.8, k);
      }
      for (let row = 0; row < (k ? 2 : 1); row++) {
        const r0 = F.R + 9.6 + row * 11,
          ln = 2 * r0 * Math.tan(TAU / 16) + 4,
          m = Math.max(3, Math.round(ln / 9));
        for (let i = 0; i < m; i++) {
          const wd = ln / m,
            h = rnd(7.5, 2.5) + (row ? 3 : 0);
          put(pick(KB), at(r0 + 5, (i - (m - 1) / 2) * wd, F.z - 1.2), Z, wd * 0.98, h, 10, { ...o });
          if (hs(i + j * 9, k) < 0.16)
            put('k_7', at(r0 + rnd(8, 2), (i - (m - 1) / 2) * wd, F.z + h * 0.4), Z, rnd(5, 3), rnd(13, 7), rnd(5, 3), o);
        }
      }
      // paredes interiores
      const nz2 = Math.max(2, Math.round(F.D / 10)),
        nd = d.clone().negate();
      for (let q = 0; q < nz2; q++)
        for (let i = 0; i < n; i++) {
          const s = (i - (n - 1) / 2) * w,
            z = F.z - 1 - ((q + 0.5) * (F.D - 1)) / nz2,
            g = hs(i * 3 + j * 17 + q, k * 5) < 0.16 ? rnd() : null;
          put(
            q ? cara(w, (F.D - 1) / nz2) : pick(KB),
            at(F.R + 1.4, s, z),
            nd,
            w * 0.985,
            g != null ? rnd(5, 3) : rnd(3.2, 1.4),
            ((F.D - 1) / nz2) * 0.985,
            { f: k, t, g, l: 0.95 },
          );
        }
      for (let i = 0; i < n; i++)
        put('k_14', at(F.R + 1.6, (i - (n - 1) / 2) * w, F.z - 1.7), nd, w * 0.99, 3.6, 2.8, { f: k, t, l: 1.05, w: 0 });
      // esquina
      const ca = (j * TAU) / 8,
        cd = vec(Math.cos(ca), Math.sin(ca), 0),
        cr = F.R / Math.cos(TAU / 16);
      put(
        'k_15',
        cd
          .clone()
          .multiplyScalar(cr + 6)
          .setZ(F.z - 0.6),
        Z,
        8.5,
        7.5,
        15,
        { f: k, t: vec(-cd.y, cd.x, 0), l: 1.15, w: 0.3 },
      );
      if (k % 3 === 2 && j % 3 === k % 2)
        put(
          'k_7',
          cd
            .clone()
            .multiplyScalar(cr + 1)
            .setZ(F.z - F.D * 0.45),
          cd.clone().negate(),
          4.5,
          rnd(20, 12),
          4.5,
          { f: k, l: 1 },
        );
    }
    if (k < NF - 1) {
      const N = FR[k + 1],
        z0 = F.z - F.D + 1,
        z1 = N.z - 1.5,
        mz = (z0 + z1) / 2,
        R1 = Math.max(F.R, N.R) + 7;
      for (let j = 0; j < 8; j++) {
        const a = ((j + 0.5) * TAU) / 8,
          d = vec(Math.cos(a), Math.sin(a), 0),
          t = vec(-d.y, d.x, 0),
          L = 2 * (R1 + 18) * Math.tan(TAU / 16);
        put(
          'caja',
          d
            .clone()
            .multiplyScalar(R1 + 18)
            .add(vec(ex(mz), ey(mz), z1 - 8)),
          Z,
          L,
          z0 - z1 + 16,
          36,
          { t, l: 0.55, w: 1.3 },
        );
        const m = 5,
          w = (2 * R1 * Math.tan(TAU / 16)) / m;
        for (let i = 0; i < m; i++)
          put(
            pick(KB),
            d
              .clone()
              .multiplyScalar(R1 + 0.6)
              .addScaledVector(t, (i - (m - 1) / 2) * w)
              .add(vec(ex(mz), ey(mz), mz)),
            d.clone().negate(),
            w,
            rnd(4, 2),
            z0 - z1,
            { t, l: 0.65, w: 1.3 },
          );
      }
      for (let j = 0; j < 8; j++)
        if (k && hs(k * 7 + 3, j) < 0.13) {
          const a = ((j + 0.5) * TAU) / 8,
            d = vec(Math.cos(a), Math.sin(a), 0),
            t = vec(-d.y, d.x, 0);
          put(
            'caja',
            d
              .clone()
              .multiplyScalar(F.R + 30)
              .setZ(F.z - F.D),
            Z,
            2 * (F.R + 30) * Math.tan(TAU / 16),
            F.D,
            32,
            { f: k, t, l: 0.6 },
          );
        }
    }
    if (k % 3 === 1 && k < 5) {
      const a = rnd(TAU),
        c = vec(Math.cos(a), Math.sin(a), 0);
      put('viga', vec(0, 0, F.z - F.D - 4).addScaledVector(vec(-c.y, c.x, 0), rnd(9, -9) + F.R * 0.45), Z, 34, 34, F.R * 2.5, {
        f: k,
        q: new Q4().setFromUnitVectors(vec(0, 0, 1), c),
        w: 0,
        l: 0.8,
      });
    }
  });
  for (let j = 0; j < 8; j++) {
    const a = ((j + 0.5) * TAU) / 8,
      d = vec(Math.cos(a), Math.sin(a), 0),
      t = vec(-d.y, d.x, 0),
      r = FR[0].R + 34,
      L = 2 * (r + 20) * Math.tan(TAU / 16);
    put('caja', d.clone().multiplyScalar(r).setZ(-70), Z, L, 62, 44, { t, l: 0.7 });
    for (let i = 0; i < 7; i++)
      put(
        pick(KB),
        d
          .clone()
          .multiplyScalar(FR[0].R + 22)
          .addScaledVector(t, ((i - 3) * L) / 7)
          .setZ(-8.4),
        Z,
        L / 7,
        rnd(9, 3),
        13,
        { t, l: 0.8 },
      );
  }
  /* ocho contrafuertes colosales que abrazan la boca del pozo y bajan en escalones */
  for (let j = 0; j < 8; j++) {
    const a = (j * TAU) / 8,
      d = vec(Math.cos(a), Math.sin(a), 0),
      t = vec(-d.y, d.x, 0),
      nd = d.clone().negate();
    for (let i = 0; i < 6; i++) {
      const L = 9.5,
        r = FR[0].R + 22 + i * L,
        h = [24, 40, 33, 25, 17, 10][i],
        w = [6.5, 9, 8.2, 7.4, 6.6, 5.8][i],
        c = d.clone().multiplyScalar(r);
      put('caja', c.clone().setZ(-20), Z, L * 0.99, h + 20, w, { t: d, l: 0.8, w: 0 });
      put(['k_11', 'k_1', 'k_3', 'k_2', 'k_1', 'k_3'][i], c.clone().setZ(h - 0.3), Z, w * 1.04, rnd(3, 1.8), L, { t, l: 1.1 });
      if (i === 1)
        for (const q of [-0.27, 0.27])
          put(
            'k_7',
            c
              .clone()
              .addScaledVector(t, q * w)
              .setZ(h + 1),
            Z,
            3.2,
            rnd(17, 10),
            3.2,
            { l: 1.05 },
          );
      const m = h > 20 ? 3 : 2,
        H = (h + 8) / m;
      for (const q of [1, -1])
        for (let v = 0; v < m; v++)
          put(
            (v + i) % 2 ? 'k_10' : 'k_11',
            c
              .clone()
              .addScaledVector(t, q * w * 0.49)
              .setZ(-8 + (v + 0.5) * H),
            t.clone().multiplyScalar(q),
            L * 0.985,
            rnd(2.4, 1.4),
            H * 0.985,
            { t: vec().crossVectors(Z, t).multiplyScalar(q), l: 0.95 },
          );
      if (i < 2)
        for (let v = 0; v < 2; v++)
          put(
            'k_12',
            c
              .clone()
              .addScaledVector(d, -L * 0.49)
              .setZ((i ? 26 : 4) + v * (i ? 9 : 12)),
            nd,
            w * 0.98,
            2.6,
            i ? 8.8 : 11.8,
            { t: vec().crossVectors(Z, nd), l: 1 },
          );
    }
  }
  /* la luna y su cantera: terrazas octogonales talladas por la máquina, con maquinaria en cada escalón */
  const MP = vec(345, 262, -190),
    MR = 98,
    MC = vec(-0.82, -0.28, 0.34).normalize(),
    cu = vec()
      .crossVectors(MC, vec(0, 1, 0))
      .normalize(),
    cw = vec().crossVectors(cu, MC),
    NT = 8,
    te = k => ({ r: 0.13 + k * 0.079, h: 0.2 + k * 0.066 }),
    oc8 = a => {
      const q = (((a % (TAU / 8)) + TAU / 8) % (TAU / 8)) - TAU / 16;
      return 1 / Math.cos(q);
    },
    enL = (a, r, h) =>
      MP.clone()
        .addScaledVector(cu, Math.cos(a) * r * MR)
        .addScaledVector(cw, Math.sin(a) * r * MR)
        .addScaledVector(MC, h * MR);
  for (let k = 0; k < NT - 1; k++) {
    const { r, h } = te(k);
    for (let j = 0; j < 8; j++) {
      const a = ((j + 0.5) * TAU) / 8,
        n = 1 + Math.floor(k * 0.8),
        w = (2 * (r + 0.04) * Math.tan(TAU / 16)) / n,
        t = enL(a + TAU / 4, 1, 0)
          .sub(MP)
          .normalize(),
        d = enL(a, 1, 0).sub(MP).normalize();
      for (let i = 0; i < n; i++) {
        if (rnd() < 0.42) continue;
        put(
          pick(KB),
          enL(a, r + 0.042, h + 0.066).addScaledVector(t, (i - (n - 1) / 2) * w * MR),
          MC,
          w * MR * rnd(0.92, 0.5),
          rnd(5, 1.5),
          MR * 0.05,
          { t, l: 1.05, w: 0.5 },
        );
      }
      if (rnd() < 0.35) put('k_7', enL(a, r + 0.03, h + 0.066), MC, 4, rnd(16, 8), 4, { t: d, l: 1 });
    }
  }
  /* fachada: un acantilado de torres sin arriba ni abajo; por la derecha se acaba y sigue creciendo */
  const sky0 = x => (x < 8 ? 1e3 : x < 50 ? lerp(150, 82, (x - 8) / 42) : 82 - (x - 50) * 1.05),
    altura = (x, y) => {
      const a = Math.floor(x / 34),
        b = Math.floor(x / 13);
      return hs(a, 3) * 26 + hs(b, 8) * 20 + hs(b, Math.floor(y / 44)) * 11 + (hs(a * 3 + b, 1) < 0.2 ? -22 : 0);
    },
    tops = [];
  function trozo(x0, x1, y0, y1, d) {
    const w = x1 - x0,
      h = y1 - y0,
      cx = (x0 + x1) / 2,
      cy = (y0 + y1) / 2,
      ro = oct(cx, cy),
      lim = FR[0].R + 15.5;
    if (d && (w > 17 || h > 26 || rnd() < 0.25 * (w > 9 && h > 12))) {
      if (w > h * 0.62) {
        const c = x0 + w * rnd(0.64, 0.36);
        trozo(x0, c, y0, y1, d - 1);
        trozo(c, x1, y0, y1, d - 1);
      } else {
        const c = y0 + h * rnd(0.64, 0.36);
        trozo(x0, x1, y0, c, d - 1);
        trozo(x0, x1, c, y1, d - 1);
      }
      return;
    }
    if (ro < lim + Math.min(w, h) * 0.38) return;
    const s = sky0(cx) + hs(Math.floor(cx / 9), 5) * 30 - 12;
    if (cy > s) return;
    const bor = s - cy < 26 && cx > 8,
      H = altura(cx, cy) * cl((ro - lim) / 26, 0.25, 1) + 4,
      oc = cl(0.55 + H / 70, 0.5, 1.12);
    if (bor && rnd() < 0.62) {
      put('k_9', vec(cx, cy, H - 14), Z, w, rnd(34, 16), h, { w: 0 });
      if (rnd() < 0.6) put('caja', vec(cx, cy, -40), Z, w * 0.8, H + 22, h * 0.8, { l: 0.5 });
      return;
    }
    put('caja', vec(cx, cy, -46), Z, w * 0.99, H + 46, h * 0.99, { l: oc * 0.9 });
    const g = rnd() < 0.17 ? rnd() : null;
    put(cara(w, h), vec(cx, cy, H - 0.4), Z, w * 0.985, g != null ? rnd(13, 7) : rnd(8, 2.6), h * 0.985, { g, l: oc });
    tops.push({ x: cx, y: cy, z: H, w, h });
    if (rnd() < 0.13)
      put('k_7', vec(cx + rnd(w * 0.2, -w * 0.2), cy + rnd(h * 0.2, -h * 0.2), H + 2), Z, rnd(8, 4), rnd(30, 12), rnd(8, 4), { l: 1.05 });
    for (const [n, u, e, b] of [
      [vec(-1, 0, 0), h, w, altura(x0 - 3, cy)],
      [vec(1, 0, 0), h, w, altura(x1 + 3, cy)],
    ])
      if (H - b > 10 && rnd() < 0.8) {
        const q = Math.min(4, Math.ceil((H - b) / 11));
        for (let i = 0; i < q; i++)
          muro(vec(cx + n.x * e * 0.5, cy, H - 5 - i * 11), n, UPY, 10.8, rnd(4, 1.4), u * 0.97, {
            l: oc * (0.9 - i * 0.12),
            g: rnd() < 0.1 ? rnd() : null,
          });
      }
  }
  for (let x = -300; x < 300; x += 50) for (let y = -300; y < 260; y += 56) trozo(x, x + 50, y, y + 56, 7);
  // columnas de símbolos colgadas de la fachada
  for (const [x, y0, n, s] of [
    [-73, 52, 9, 11],
    [-104, 96, 12, 13],
    [67, 14, 8, 9.5],
    [-60, -52, 7, 8.5],
    [30, -66, 6, 9],
    [96, -20, 8, 11],
    [-134, 40, 9, 14],
  ]) {
    const z =
      Math.max(...tops.filter(t => Math.abs(t.x - x) < t.w / 2 + s * 0.6 && t.y < y0 + s && t.y > y0 - n * s * 1.06 - s).map(t => t.z), 6) +
      7;
    put('caja', vec(x, y0 - (n - 1) * s * 0.53, z - 30), Z, s * 1.12, 29.2, n * s * 1.06 + s * 0.3, { l: 0.7, w: 0 });
    for (let i = 0; i < n; i++) {
      const p = vec(x, y0 - i * s * 1.06, z - 1);
      put('losa', p, Z, s, 3.4, s, { w: 0, l: 1.1 });
      glifo(p.clone().setZ(z + 0.65), Z, vec(1, 0, 0), s * 0.8, -1);
      for (const q of [-1, 1])
        for (let j = 0; j < 2; j++)
          muro(vec(x + q * s * 0.55, p.y, z - 8.5 - j * 14), vec(q, 0, 0), UPY, 13.8, rnd(3, 1.4), s * 1.05, { l: 0.95 - j * 0.15 });
    }
  }
  // puentes entre torres y piezas en primer plano que dan profundidad
  for (let i = 0; i < 34; i++) {
    const a = pick(tops),
      L = rnd(46, 18);
    if (oct(a.x + L / 2, a.y) < FR[0].R + 20) continue;
    put('viga', vec(a.x + L / 2, a.y + rnd(6, -6), a.z - rnd(9, 2)), Z, rnd(44, 24), rnd(44, 24), L, {
      q: new Q4().setFromUnitVectors(Z, vec(1, 0, 0)),
      w: 0,
      l: 0.9,
    });
  }
  for (const [x, y, z, w, h, H] of [
    [-176, 0, 90, 26, 520, 60],
    [104, -96, 50, 24, 90, 60],
    [136, -84, 74, 30, 120, 60],
  ]) {
    put('caja', vec(x, y, z - H), Z, w, H, h, { l: 0.62, w: 0.6 });
    for (let i = 0; i < h / 22; i++)
      put(pick(KB), vec(x, y - h / 2 + 11 + i * 22, z - 0.4), Z, w * 0.98, rnd(6, 2), 21.6, { l: 0.75, w: 0.7 });
    for (let i = 0; i < h / 18; i++)
      for (let j = 0; j < 3; j++)
        muro(vec(x - w * 0.49, y - h / 2 + 9 + i * 18, z - 8 - j * 16), vec(-1, 0, 0), UPY, 15.8, rnd(4, 1.6), 17.8, {
          l: 0.85 - j * 0.12,
          w: 0.7,
        });
  }
  // lo que se ve crecer: torres contra el cielo y puentes que se tienden hacia fuera
  for (let i = 0; i < 30; i++) {
    const x = rnd(74, 6),
      y = sky0(Math.max(x, 9)) - rnd(34, 8),
      w = rnd(11, 5),
      h = rnd(58, 22),
      z = rnd(24, -24),
      g = rnd();
    if (i % 3) {
      const e = w * rnd(1.4, 0.8),
        m = Math.max(2, Math.round(h / 11));
      put('caja', vec(x, y, z), UPY, w, h, e, { l: 0.9, w: 0 });
      for (let j = 0; j < m; j++)
        for (const [n, l, q] of [
          [Z, w, e],
          [vec(-1, 0, 0), e, w],
        ])
          muro(vec(x, y + ((j + 0.5) * h) / m, z).addScaledVector(n, q * 0.48), n, UPY, l * 0.99, rnd(w * 0.3, w * 0.12), (h / m) * 0.985, {
            l: 1.05,
            w: 1,
          });
      put('k_1', vec(x, y + h, z), UPY, w * 1.06, w * 0.3, e * 1.06, { l: 1.05 });
      put('k_7', vec(x, y + h + w * 0.2, z), UPY, w * 0.8, h * 0.5, w * 0.8, { g, l: 1.05 });
    } else put('k_9', vec(x, y, z), UPY, w, h, w * 1.1, { g, l: 1.05, w: 0 });
  }
  for (let i = 0; i < 14; i++) {
    const x = rnd(60, 20),
      y = sky0(x) - rnd(60, 24);
    put('k_9', vec(x + 14, y, rnd(20, -10)), vec(1, 0, 0), rnd(10, 6), rnd(60, 28), rnd(10, 6), { g: rnd(), w: 0 });
  }
  // otras partes de la misma máquina, a miles de kilómetros
  for (const [x, z, w, y0, y1] of [
    [590, -600, 56, -900, 600],
    [800, -760, 120, -900, 1700],
    [1010, -640, 60, -900, 430],
    [1330, -820, 150, -900, 2300],
    [720, -520, 30, -900, 300],
    [1160, -560, 44, -900, 820],
  ]) {
    put('caja', vec(x, (y0 + y1) / 2, z - w), Z, w, w * 1.4, y1 - y0, { l: 1.3, w: 3 });
    const n = Math.round((y1 - y0) / w / 0.8),
      h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.5) * h;
      if (rnd() < 0.55)
        muro(vec(x + rnd(w * 0.12, -w * 0.12), y, z + w * 0.38), Z, UPY, w * rnd(1.25, 0.95), rnd(w * 0.42, w * 0.16), h * 0.96, {
          l: 1.3,
          w: 3,
        });
      else
        for (const q of [-0.25, 0.25])
          muro(vec(x + q * w, y, z + w * 0.38), Z, UPY, w * 0.49, rnd(w * 0.36, w * 0.12), h * 0.96, { l: 1.3, w: 3 });
      muro(vec(x - w * 0.49, y, z - w * 0.3), vec(-1, 0, 0), UPY, w * 1.3, rnd(w * 0.2, w * 0.08), h * 0.96, { l: 1.2, w: 3 });
    }
    for (let i = 0; i < 3; i++)
      if (rnd() < 0.8)
        put('viga', vec(x + w * 1.6, rnd(y1 - 40, -60), z), Z, w * 2.2, w * 2.2, w * 3, {
          q: new Q4().setFromUnitVectors(Z, vec(1, 0, 0)),
          w: 0,
          l: 1.2,
        });
  }
  /* lotes. «pre» pinta antes solo la profundidad de las piezas sencillas (hasta 300 triángulos): lo que tapan no gasta luz ni sombra */
  const mat = mega(),
    group = new THREE.Group(),
    pre = new THREE.Group(),
    matZ = new THREE.ShaderMaterial({
      colorWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: 0.5,
      polygonOffsetUnits: 2,
      uniforms: SU,
      vertexShader: `attribute vec4 iS,iP;uniform float T;${ROT}void main(){vec3 transformed=position;if(iP.y>=0.){float q=fract(T/(16.+iS.w*22.)+iP.y);float b=smoothstep(0.,.16,q)*(1.-smoothstep(.80,.94,q));transformed.y-=(1.-b)*1.15;}vec4 wp=instanceMatrix*vec4(transformed,1.);wp.xyz=giro(wp.xyz,iP.x,1.);vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;}`,
      fragmentShader: 'void main(){gl_FragColor=vec4(1.);}',
    });
  scene.add(group, pre);
  let tris = 0;
  for (const key in lots) {
    const l = lots[key].sort((a, b) => b.vi - a.vi || a.d - b.d),
      [k, g] = key.split('|'),
      nm = l.filter(q => q.vi > 1).length;
    for (const src of kit[k]) {
      const ge = src.geometry.clone(),
        im = new THREE.InstancedMesh(ge, mat, l.length),
        S = new Float32Array(l.length * 4),
        P = new Float32Array(l.length * 4);
      l.forEach((q, i) => {
        im.setMatrixAt(i, q.m);
        S.set(q.s, i * 4);
        P.set(q.p, i * 4);
      });
      ge.setAttribute('iS', new THREE.InstancedBufferAttribute(S, 4));
      ge.setAttribute('iP', new THREE.InstancedBufferAttribute(P, 4));
      im.frustumCulled = false;
      im.receiveShadow = true;
      im.castShadow = !g;
      im.renderOrder = k === 'caja' ? 1 : 0;
      im.userData = { g: !!g, n: nm, ids: l.map(q => q.id) };
      im.count = nm;
      im.visible = nm > 0;
      group.add(im);
      if ((ge.index ? ge.index.count : ge.attributes.position.count) <= 900) {
        const z = new THREE.InstancedMesh(ge, matZ, 1);
        z.instanceMatrix = im.instanceMatrix;
        z.count = nm;
        z.visible = nm > 0;
        z.frustumCulled = false;
        z.renderOrder = -1;
        pre.add(z);
        im.userData.z = z;
      }
      tris += (l.length * (ge.index ? ge.index.count : ge.attributes.position.count)) / 3;
    }
  }
  const ver = t => {
    for (const m of group.children) {
      const z = m.userData.z;
      m.count = t ? m.userData.ids.length : m.userData.n;
      m.visible = m.count > 0;
      if (z) {
        z.count = m.count;
        z.visible = m.visible;
      }
    }
  };
  dbg.ver = ver;
  if (VIS.v && VIS.n !== np0) console.error('visibles.json no corresponde: ejecuta src/visibles.cjs', VIS.n, np0);
  dbg.np = np0;
  dbg.n = Object.values(lots).reduce((a, l) => a + l.length, 0);
  dbg.tris = tris | 0;
  await rel();
  /* símbolos */
  const gG = new THREE.PlaneGeometry(1, 1),
    nG = glifos.length,
    gE = new THREE.InstancedBufferAttribute(new Float32Array(nG * 4), 4);
  gE.setUsage(THREE.DynamicDrawUsage);
  gG.setAttribute('iE', gE);
  const gM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -4,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { ...SU, A: { value: GT } },
    vertexShader: `attribute vec4 iE;varying vec2 u;varying vec3 wP;varying vec4 e;${ROT}void main(){u=uv;e=iE;vec4 w=instanceMatrix*vec4(position*vec3(1.55,1.55,1.),1.);w.xyz=giro(w.xyz,iE.x,1.);wP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `precision highp sampler3D;uniform sampler2D A;varying vec2 u;varying vec3 wP;varying vec4 e;${FOG}vec2 gl(vec2 q){if(max(abs(q.x),abs(q.y))>.5)return vec2(0.);float id=floor(e.y+.5);vec2 c=vec2(mod(id,8.),7.-floor(id/8.));return texture2D(A,(c+clamp(q+.5,.015,.985))/8.).rg;}
 void main(){vec2 q=(u-.5)*1.55;vec2 g=gl(q);float hi=gl(q+vec2(-.012,.012)).r;float en=e.z,r=length(q);float on=smoothstep(r*1.25-.25,r*1.25+.18,en);float fl=.78+.30*texture(nz,wP*.10+vec3(0.,T*.10,0.)).r+.10*sin(T*7.+e.w*40.)*(1.-en);
 vec3 am=mix(vec3(1.,.42,.08),vec3(1.,.74,.38),en*en);float halo=exp(-r*r*7.)*smoothstep(.78,.5,max(abs(q.x),abs(q.y)));vec3 c=am*(g.r*3.6*on+g.g*1.05*on*en+halo*.24*en*en)*fl;c+=vec3(.16,.18,.20)*max(0.,g.r-hi)*(1.-on)*.9;vec4 f=neb(wP);float a=g.r*.82;gl_FragColor=vec4(c*(1.-f.a*.72)+f.rgb*f.a*a,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,
  });
  const gI = new THREE.InstancedMesh(gG, gM, nG);
  glifos.forEach((g, i) => {
    const y = vec().crossVectors(g.n, g.t).normalize();
    if (g.f >= 0) y.copy(g.p).setZ(0).normalize().negate();
    const x = vec().crossVectors(y, g.n);
    mA.makeBasis(x, y, g.n)
      .scale(vec(g.s, g.s, 1))
      .setPosition(g.p);
    gI.setMatrixAt(i, mA);
    gE.setXYZW(i, g.f, g.id, 0, rnd());
  });
  gI.frustumCulled = false;
  gI.renderOrder = 3;
  scene.add(gI);
  /* fuera: cielo, estrella presa, luna cantera */
  const tC = await (async () => {
    const i = new Image();
    i.src = iC;
    await i.decode();
    const t = new THREE.Texture(i);
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  })();
  const sky = makeSky(
    R,
    bake(
      R,
      2048,
      1024,
      'vec3 c=texture2D(A,u).rgb;c=max(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.,0.);gl_FragColor=vec4(c*c*.62*vec3(.8,.95,1.15),1.);',
      THREE.HalfFloatType,
      { A: { value: tC } },
      'uniform sampler2D A;',
    ),
  );
  sky.scale.setScalar(4);
  sky.rotation.set(0.4, 2.1, 0.3);
  scene.add(sky);
  const star = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: SU,
      vertexShader:
        'varying vec2 u;void main(){u=uv*2.-1.;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*620.;gl_Position=projectionMatrix*m;}',
      fragmentShader: `precision highp sampler3D;uniform sampler3D nz;uniform float T,E;varying vec2 u;void main(){float d=length(u),R=.105;float a=atan(u.y,u.x);float s=smoothstep(R,R*.965,d);vec3 q=vec3(u/R*.5,sqrt(max(0.,1.-d*d/R/R))*.5);float n=texture(nz,q+vec3(T*.004)).r*.6+texture(nz,q*2.7-vec3(T*.006)).r*.4;vec3 c=mix(vec3(1.,.62,.34),vec3(1.,.95,.86),smoothstep(.3,.62,n))*s*(2.4+3.*n);float co=texture(nz,vec3(cos(a)*.6,sin(a)*.6,d*1.6-T*.012)).r;c+=vec3(.70,.84,1.)*(exp(-max(0.,d-R)*13.)*.95*(.5+co)+exp(-d*4.)*.16)*(1.-smoothstep(.75,1.,d));gl_FragColor=vec4(c*E,1.);}`,
    }),
  );
  star.position.copy(SP);
  scene.add(star);
  const moonG = [],
    moon = (() => {
      const g = new THREE.SphereGeometry(1, tier ? 220 : 420, tier ? 150 : 300),
        p = g.attributes.position,
        v = vec(),
        cr = Array.from({ length: 95 }, () => ({
          d: vec(rnd(1, -1), rnd(1, -1), rnd(1, -1)).normalize(),
          r: 0.03 + Math.pow(rnd(), 4) * 0.3,
        })),
        cut = MC,
        col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).normalize();
        let h = 0;
        for (const c of cr) {
          const a = v.angleTo(c.d) / c.r;
          if (a < 1.4) h += c.r * (a < 1 ? -0.17 + 0.21 * a * a : (0.04 * (1.4 - a)) / 0.4);
        }
        let r = 1 + h * 0.8,
          k = cl(1.02 + h * 5, 0.55, 1.35);
        const dt = v.dot(cut),
          lim = 0.16;
        if (dt * r > lim) {
          r = lim / dt;
          k = 0.4;
        }
        p.setXYZ(i, v.x * r, v.y * r, v.z * r);
        col.set([k, k, k], i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.computeVertexNormals();
      g.setAttribute('iS', new THREE.InstancedBufferAttribute(new Float32Array([MR, MR, MR, 0.3]), 4));
      g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array([-1, -1, 1.25, 0.25]), 4));
      const m = mega({ c: '#b8b0a4', m: 0, r: 0.95 }),
        o = new THREE.InstancedMesh(g, m, 1);
      o.setMatrixAt(0, mA.compose(MP, new Q4(), vec(MR, MR, MR)));
      o.frustumCulled = false;
      scene.add(o);
      // cantera: del borde natural de la esfera se baja por escalones planos hasta el fondo
      const mm = mega({ c: '#b8b0a4', m: 0, r: 0.95 }),
        NA = 96,
        P = [],
        C = [],
        I = [];
      const fila = (f, c) => {
          for (let i = 0; i <= NA; i++) {
            const a = (i / NA) * TAU,
              [r, h] = f(a),
              v = vec()
                .addScaledVector(cu, Math.cos(a) * r)
                .addScaledVector(cw, Math.sin(a) * r)
                .addScaledVector(MC, h);
            P.push(v.x, v.y, v.z);
            C.push(c, c, c);
          }
          return P.length / 3 / (NA + 1) - 1;
        },
        une = (a, b) => {
          for (let i = 0; i < NA; i++) {
            const p = a * (NA + 1) + i,
              q = b * (NA + 1) + i;
            I.push(p, p + 1, q, p + 1, q + 1, q);
          }
        },
        sup = r => Math.sqrt(Math.max(0, 1 - r * r)),
        banda = (f, g, c, d, n = 1) => {
          let z = fila(f, c);
          for (let k = 1; k <= n; k++) {
            const u = k / n,
              y = fila(
                a => {
                  const p = f(a),
                    q = g(a);
                  return [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
                },
                lerp(c, d, u),
              );
            une(z, y);
            z = y;
          }
        };
      {
        const t0 = te(0);
        banda(
          () => [0, t0.h],
          a => [t0.r * oc8(a), t0.h],
          0.5,
          0.42,
        );
        for (let k = 0; k < NT; k++) {
          const { r, h } = te(k),
            h2 = h + 0.066,
            r2 = te(k + 1).r,
            cap = (a, q, z) => {
              const e = q * oc8(a);
              return [e, Math.min(z, sup(e) * 1.001)];
            };
          banda(
            a => cap(a, r, h),
            a => cap(a, r + 0.006, h2),
            0.3,
            0.85,
          );
          banda(
            a => cap(a, r + 0.006, h2),
            a => cap(a, r2, h2),
            0.95,
            0.55,
            4,
          );
        }
        const rf = te(NT).r;
        let z = null;
        for (let k = 0; k <= 26; k++) {
          const u = k / 26,
            y = fila(a => {
              const e = lerp(rf * oc8(a), 0.9885, u);
              return [e, Math.min(k ? 9 : te(NT - 1).h + 0.066, sup(e) * 1.001)];
            }, 0.98);
          if (z != null) une(z, y);
          z = y;
        }
      }
      const qg = new THREE.BufferGeometry();
      qg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3));
      qg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(C), 3));
      qg.setIndex(I);
      const qp2 = qg.toNonIndexed();
      qp2.computeVertexNormals();
      qp2.setAttribute('iS', new THREE.InstancedBufferAttribute(new Float32Array([MR, MR, MR, 0.3]), 4));
      qp2.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array([-1, -1, 1.25, 0.35]), 4));
      const lb = new THREE.InstancedMesh(qp2, mm, 1);
      lb.setMatrixAt(0, mA.compose(MP, new Q4(), vec(MR, MR, MR)));
      lb.frustumCulled = false;
      scene.add(lb);
      moonG.push(o, lb);
      o.userData.luna = lb.userData.luna = 1;
      return o;
    })();
  await rel();
  /* cables */
  {
    const cm = new THREE.MeshStandardMaterial({ color: '#15191d', roughness: 0.8 });
    cm.onBeforeCompile = s => {
      Object.assign(s.uniforms, SU);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 wP;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nwP=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nprecision highp sampler3D;varying vec3 wP;' + FOG)
        .replace('#include <opaque_fragment>', 'vec4 fg=neb(wP);outgoingLight=mix(outgoingLight,fg.rgb,fg.a);\n#include <opaque_fragment>');
    };
    const cab = (a, b, sag, r) => {
      const m = a.clone().lerp(b, 0.5);
      m.y -= sag;
      const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 40, r, 6), cm);
      o.frustumCulled = false;
      scene.add(o);
    };
    for (let i = 0; i < 9; i++)
      cab(vec(-150 + rnd(20), rnd(70, -20), rnd(70, 40)), vec(-48 + rnd(20, -14), rnd(75, 30), rnd(26, 14)), rnd(34, 12), rnd(0.42, 0.14));
    for (let i = 0; i < 7; i++)
      cab(
        MP.clone()
          .addScaledVector(MC, MR * 0.55)
          .add(vec(rnd(20, -20), -MR * 0.42 + rnd(20, -20), rnd(20, -20))),
        vec(rnd(70, 34), rnd(48, -4), rnd(26, 14)),
        rnd(40, 14),
        rnd(0.5, 0.2),
      );
    for (let i = 0; i < 5; i++) cab(vec(-70 + rnd(20), 92 + rnd(20), 60), vec(120, rnd(20, -30), 70), rnd(-10, -46) * -1, rnd(0.5, 0.2));
  }
  /* luz: un sol lejano y rasante, y el foco de la exploradora */
  const LD = vec(-0.5, 0.62, 0.6).normalize(),
    sun = new THREE.DirectionalLight('#e6edf6', 5.2);
  sun.target.position.set(0, 0, 0);
  sun.position.copy(LD).multiplyScalar(420);
  sun.castShadow = true;
  sun.shadow.mapSize.set(tier ? 2048 : 4096, tier ? 2048 : 4096);
  Object.assign(sun.shadow.camera, { left: -210, right: 210, top: 190, bottom: -190, near: 40, far: 900 });
  sun.shadow.normalBias = 0.25;
  sun.shadow.bias = -0.0006;
  scene.add(sun, sun.target, new THREE.HemisphereLight('#54708c', '#0a0c10', 0.4));
  const spot = new THREE.SpotLight('#fff1d8', 0, 0, 0.13, 0.65, 0);
  scene.add(spot, spot.target);
  const fx = makeFx(scene, nz, tier);
  /* niebla en capas dentro del pozo y sobre el abismo */
  const mist = [];
  {
    const g = new THREE.PlaneGeometry(1, 1);
    const add = (p, sx, sy, k, s) => {
      const m = new THREE.Mesh(
        g,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { ...SU, k: { value: k }, s: { value: s } },
          vertexShader:
            'varying vec2 u;varying vec3 w;void main(){u=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
          fragmentShader: `precision highp sampler3D;uniform float k,s;varying vec2 u;varying vec3 w;${FOG}void main(){vec4 f=neb(w);float n=texture(nz,vec3(w.xy*.007+vec2(T*.0022,T*.0009),s)).r,m=texture(nz,vec3(w.xy*.022-vec2(T*.003,0.),s+.4)).r;float a=smoothstep(.42,.80,n*.72+m*.34)*k*pow(max(0.,1.-dot(u,u)),1.2);gl_FragColor=vec4(f.rgb*1.35+.004,a);}`,
        }),
      );
      m.position.copy(p);
      m.scale.set(sx, sy, 1);
      m.renderOrder = 4;
      scene.add(m);
      mist.push(m);
    };
    for (let k = 1; k < NF; k += 2) add(vec(fo[k].x, fo[k].y, FR[k].z - FR[k].D - 4), 150, 150, 0.42, k * 0.17);
    add(vec(-20, -74, 58), 330, 120, 0.55, 0.2);
    add(vec(20, -92, 84), 300, 110, 0.6, 0.6);
    add(vec(-70, -40, 100), 190, 120, 0.32, 0.85);
  }
  /* obreros: recorren los anillos y las torres, y sueldan */
  const NB = tier ? 34 : 64,
    ob = [],
    mk = (k, n) =>
      kit[k].map(s => {
        const g = s.geometry.clone();
        g.setAttribute(
          'iS',
          new THREE.InstancedBufferAttribute(
            new Float32Array(n * 4).map((_, i) => (i % 4 === 3 ? rnd() : 2)),
            4,
          ),
        );
        g.setAttribute(
          'iP',
          new THREE.InstancedBufferAttribute(
            new Float32Array(n * 4).map((_, i) => [-1, -1, 1.5, 1][i % 4]),
            4,
          ),
        );
        const lz = s.material.name === 'luz' || s.material.name === 'win',
          im = new THREE.InstancedMesh(g, lz ? new THREE.MeshBasicMaterial({ color: new C3(3.2, 2.3, 1.2) }) : mega({ c: '#b3aa98' }), n);
        im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        im.frustumCulled = false;
        scene.add(im);
        return im;
      }),
    oB = mk('obrero', NB),
    oA = mk('brazo', NB);
  {
    const big = tops.filter(t => t.w > 9 && t.h > 12 && Math.abs(t.x) < 130 && Math.abs(t.y) < 80 && oct(t.x, t.y) > 60);
    for (let i = 0; i < NB; i++) {
      const s = rnd(2.3, 1.3);
      if (i < NB * 0.55)
        ob.push({ k: i % 5 < 3 ? 0 : 1 + (i % 3), a: rnd(TAU), v: rnd(0.012, 0.005) * pick([1, -1]), r: rnd(3, 0), s, ph: rnd(99) });
      else {
        const t = pick(big);
        ob.push({ t, s, ph: rnd(99), v: rnd(0.09, 0.04) });
      }
    }
  }
  const tip = vec(),
    fwd = vec(),
    nor = vec(),
    pos = vec(),
    qO = new Q4(),
    bx = vec(),
    v1 = vec(),
    v2 = vec(),
    v3 = vec(),
    SPK = new C3(0.72, 0.87, 1),
    AMB = new C3(1, 0.52, 0.16),
    WHT = new C3(1, 0.95, 0.85);
  function obreros(dt, T) {
    ob.forEach((o, i) => {
      const c = (T * 0.05 + o.ph) % 1,
        para = c > 0.45,
        w = para ? 0 : 1;
      if (o.t) {
        o.q = (o.q || 0) + dt * o.v * w;
        const s = Math.sin(o.q * 2 + o.ph);
        pos.set(o.t.x + Math.cos(o.ph) * o.t.w * 0.2, o.t.y + s * o.t.h * 0.34, o.t.z + 7);
        fwd.set(0, Math.cos(o.q * 2 + o.ph) > 0 ? 1 : -1, 0);
      } else {
        o.a += dt * o.v * w;
        const F = FR[o.k],
          a = o.a + fr[o.k],
          r = F.R + 18 + o.r,
          q = (((a % (TAU / 8)) + TAU / 8) % (TAU / 8)) - TAU / 16,
          rr = r / Math.cos(q);
        pos.set(Math.cos(a) * rr + fo[o.k].x, Math.sin(a) * rr + fo[o.k].y, F.z + fz[o.k] + 6.4);
        fwd.set(-Math.sin(a), Math.cos(a), 0).multiplyScalar(Math.sign(o.v));
      }
      nor.set(0, 0, 1);
      bx.crossVectors(nor, fwd).normalize();
      /* local: +y arriba, -z delante (Blender +Y) */ mA.makeBasis(v1.copy(bx).negate(), nor, v2.copy(fwd).negate());
      qO.setFromRotationMatrix(mA);
      pos.z += w * Math.abs(Math.sin(T * 5 + o.ph)) * 0.05 * o.s;
      mA.compose(pos, qO, v1.setScalar(o.s));
      oB.forEach(m => m.setMatrixAt(i, mA));
      const sw = para ? Math.sin(T * 0.9 + o.ph) * 0.7 : 0.2,
        dp = para ? Math.sin(T * 1.7 + o.ph) * 0.16 : -0.35;
      qA.setFromAxisAngle(UPY, sw);
      qB.setFromAxisAngle(vec(1, 0, 0), dp);
      qO.multiply(qA).multiply(qB);
      tip
        .copy(pos)
        .addScaledVector(nor, 0.66 * o.s)
        .addScaledVector(fwd, 0.3 * o.s);
      mA.compose(tip, qO, v1);
      oA.forEach(m => m.setMatrixAt(i, mA));
      if (para) {
        v3.set(0, -0.06, -1.12).multiplyScalar(o.s).applyQuaternion(qO).add(tip);
        const f = hs(Math.floor(T * 24), i);
        if (f > 0.32) {
          fx.glow(v3, SPK, 1 + f * 1.8, 0.6 + f * 1.1);
          for (let j = 0; j < 3; j++) {
            const a = hs(Math.floor(T * 13) + j, i) * TAU,
              l = 0.6 + hs(j, Math.floor(T * 13)) * 1.7;
            fx.line(v3, v1.set(v3.x + Math.cos(a) * l, v3.y + Math.sin(a) * l - 1, v3.z + 1.5), SPK, 1.4 * f, 0.045, 1.2);
          }
        }
      }
      v1.setScalar(o.s);
    });
    for (const m of [...oB, ...oA]) m.instanceMatrix.needsUpdate = true;
  }
  /* bloques arrancados de la luna que viajan hasta su sitio */
  const NC = tier ? 26 : 46,
    cg = kit.k_0[0].geometry.clone(),
    cs = new Float32Array(NC * 4),
    cp = new Float32Array(NC * 4),
    carg = [];
  for (let i = 0; i < NC; i++) {
    const s = rnd(3.6, 1.1);
    cs.set([s, s, s, rnd()], i * 4);
    cp.set([-1, -1, 1.3, 0.4], i * 4);
    const a = rnd(TAU),
      r = rnd(66, 54);
    carg.push({
      s,
      p: rnd(),
      v: rnd(0.016, 0.008),
      b: i % 3 ? vec(Math.cos(a) * r, Math.sin(a) * r, rnd(26, 14)) : vec(rnd(90, 60), rnd(30, -50), 24),
      m: vec(rnd(190, 110), rnd(150, 70), rnd(40, -10)),
      ax: vec(rnd(1, -1), rnd(1, -1), rnd(1, -1)).normalize(),
    });
  }
  cg.setAttribute('iS', new THREE.InstancedBufferAttribute(cs, 4));
  cg.setAttribute('iP', new THREE.InstancedBufferAttribute(cp, 4));
  const cI = new THREE.InstancedMesh(cg, mega({ c: '#a8a29a' }), NC);
  cI.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  cI.frustumCulled = false;
  scene.add(cI);
  const CA = MP.clone().addScaledVector(MC, MR * 0.45);
  function bloques(dt, T) {
    carg.forEach((c, i) => {
      const t = (c.p + T * c.v) % 1,
        u = 1 - t;
      pos
        .copy(CA)
        .multiplyScalar(u * u)
        .addScaledVector(c.m, 2 * u * t)
        .addScaledVector(c.b, t * t);
      const k = sm(t * 14) * sm((1 - t) * 22);
      qO.setFromAxisAngle(c.ax, T * 0.12 * (1 - t) + i);
      mA.compose(pos, qO, v1.setScalar(c.s * k + 0.001));
      cI.setMatrixAt(i, mA);
      if (k > 0.3) {
        v2.copy(pos).addScaledVector(c.ax, -c.s * 0.6);
        fx.glow(v2, i % 4 ? SPK : AMB, 0.8 + 0.4 * Math.sin(T * 3 + i), 0.7);
      }
    });
    cI.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 7; i++) {
      const n = Math.floor(T * 0.35 + i * 0.37),
        f = hs(Math.floor(T * 22), i);
      if ((T * 0.35 + i * 0.37) % 1 < 0.55 && f > 0.35) {
        v2.copy(MP)
          .addScaledVector(MC, MR * 0.62)
          .add(v3.set(hs(n, i) - 0.5, hs(i, n) - 0.5, (hs(n + 3, i) - 0.5) * 1.4).multiplyScalar(MR * 0.9));
        v2.addScaledVector(MC, Math.max(0, MR * 0.3 - v3.copy(v2).sub(MP).dot(MC)));
        fx.glow(v2, SPK, 1.5 + f * 2.5, 4 + f * 5);
      }
    }
  }
  /* enjambre: miles de luces que van y vienen; solo sirven para entender el tamaño */
  {
    const n = tier ? 1100 : 2600,
      a = new Float32Array(n * 3),
      b = new Float32Array(n * 3),
      c = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const L = i % 26,
        h = hs(L, Math.floor(i / 26 / 20) * 0 + 3);
      sd = (L * 977 + 13) % 2147483647 || 7;
      const p = L % 2 ? [rnd(120, -150), rnd(80, -110), rnd(56, 30)] : [rnd(56, -56), rnd(56, -56), rnd(30, -60)],
        q =
          L % 2
            ? [p[0] + rnd(70, -70), p[1] + rnd(120, -120), p[2] + rnd(16, -16)]
            : (z => [ex(z) + rnd(14, -14), ey(z) + rnd(14, -14), z])(rnd(-160, -420));
      sd = (i * 7919 + 31) % 2147483647 || 9;
      for (let j = 0; j < 3; j++) {
        a[i * 3 + j] = p[j] + rnd(1.6, -1.6);
        b[i * 3 + j] = q[j] + rnd(1.6, -1.6);
      }
      c.set([rnd(), rnd(0.03, 0.012) * (i % 3 ? 1 : -1), L % 5 === 0 ? 1 : 0, rnd()], i * 4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(a, 3));
    g.setAttribute('b', new THREE.BufferAttribute(b, 3));
    g.setAttribute('c', new THREE.BufferAttribute(c, 4));
    const m = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { ...SU, pr: { value: 1 } },
        vertexShader: `precision highp sampler3D;attribute vec3 b;attribute vec4 c;uniform float pr;varying vec4 C;${FOG}void main(){float t=fract(c.x+T*c.y);vec3 p=mix(position,b,t);p.y+=sin(t*3.14159)*4.*(c.w-.5);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(pr*230./-m.z,1.1,5.);vec4 f=neb(p);C=vec4(mix(vec3(.75,.9,1.),vec3(1.,.6,.25),c.z),(1.-f.a*.85)*(.45+.55*step(.35,fract(T*.9+c.w*9.)))*smoothstep(0.,.05,t)*smoothstep(1.,.95,t));}`,
        fragmentShader:
          'varying vec4 C;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(C.rgb*C.a*smoothstep(1.,.2,d)*1.5,1.);}',
      }),
    );
    m.frustumCulled = false;
    m.renderOrder = 5;
    scene.add(m);
    dbg.sw = m;
  }
  /* exploradora */
  const nave = new THREE.Group();
  {
    const h = new THREE.MeshStandardMaterial({ color: '#e3e8ec', metalness: 0.3, roughness: 0.45, vertexColors: true }),
      d = new THREE.MeshStandardMaterial({ color: '#4c545d', metalness: 0.5, roughness: 0.5, vertexColors: true }),
      M = {
        hull: h,
        hull2: d,
        visor: new THREE.MeshStandardMaterial({ color: '#0a0f14', roughness: 0.1 }),
        orange: new THREE.MeshStandardMaterial({ color: '#ff6a1c', roughness: 0.5 }),
        win: new THREE.MeshBasicMaterial({ color: new C3(3, 2.2, 1.2) }),
        cyan: new THREE.MeshBasicMaterial({ color: new C3(1.2, 3.4, 4.2) }),
      };
    for (const s of kit.nave) nave.add(new THREE.Mesh(s.geometry, M[s.material.name] || d));
    scene.add(nave);
  }
  const NS = 1.55,
    np = vec(-34, -40, 150),
    nv = vec(),
    nf = vec(0, 0, -1),
    aimP = vec(0, 40, 16),
    luz = vec(0, 40, 16);
  let aimK = 0;
  await rel();
  /* salida de imagen */
  const OU = { s: { value: new THREE.Vector2() }, k: { value: 0.5 }, T: { value: 0 }, wh: { value: 0 } },
    comp = makeOut(R, scene, cam, OU, { ms: tier ? 0 : 4, taps: tier ? 20 : 36, suave: !!tier });
  let W = 1,
    H = 1;
  function size() {
    let prv = dbg.pr;
    W = innerWidth;
    H = innerHeight;
    const pr = Math.min(devicePixelRatio, tier ? 1 : 1.5) * (dbg.pr || (tier ? 0.85 : 1));
    R.setPixelRatio(pr);
    R.setSize(W, H, false);
    comp.size(Math.round(W * pr), Math.round(H * pr));
    cam.aspect = W / H;
    cam.fov = 46;
    dbg.off = 0.1;
    cam.setViewOffset(W, H, -W * dbg.off, 0, W, H);
    cam.updateProjectionMatrix();
    dbg.sw.material.uniforms.pr.value = (pr * H) / 900;
    if (dbg.ok && fija && !go) congela();
  }
  addEventListener('resize', size, { signal });
  size();
  /* transmisiones de la exploradora */
  const TX = [
    'Apunta el foco: los símbolos responden a la luz.',
    'Once días bajando. El sondeo sigue sin encontrar el fondo.',
    'Esa luna mide 1.700 kilómetros. La están usando de cantera.',
    'Aquí no queda nadie. La ruina se construye sola.',
    'Cada símbolo es más grande que una ciudad.',
    'Pulso en tres frecuencias, idéntico al de las ruinas más antiguas de la galaxia.',
    'Al fondo hay una estrella. La máquina se está alimentando de ella.',
  ];
  let tx = 0,
    tt = -4.5,
    msg = '',
    shown = -1;
  function di(m) {
    msg = o.tr(m);
    tt = 0;
    shown = -1;
    o.radio('');
  }
  function radio(dt) {
    if (go) return;
    tt += dt;
    if (!msg) {
      if (tt > 0) {
        di(TX[tx++ % TX.length]);
      }
      return;
    }
    const n = Math.min(msg.length, (tt * 34) | 0);
    if (n !== shown) {
      shown = n;
      o.radio('«' + msg.slice(0, n) + (n === msg.length ? '»' : ''));
    }
    if (tt > msg.length / 34 + 4.2) {
      msg = '';
      tt = -5.5;
      o.radio(null);
    }
  }
  /* ratón, foco y símbolos */
  const ms = { x: 0, y: 0, X: 0, Y: 0, on: 0, t: -9 };
  let go = 0,
    goT = 0,
    despierta = 0,
    dT = -1;
  addEventListener(
    'pointermove',
    e => {
      ms.x = (e.clientX / W) * 2 - 1;
      ms.y = (e.clientY / H) * 2 - 1;
      ms.on = document.elementFromPoint(e.clientX, e.clientY) === R.domElement ? 1 : 0;
      ms.t = UT.value;
    },
    { signal },
  );
  const ray = new THREE.Raycaster(),
    ondas = [];
  function mira(x, y, o) {
    ray.setFromCamera(v3.set(x, y, 0), cam);
    const a = ray.ray.origin,
      d = ray.ray.direction;
    for (let k = 0; k < NF; k++) {
      const F = FR[k],
        t = (F.z + fz[k] - a.z) / d.z;
      if (t < 0) continue;
      o.copy(a).addScaledVector(d, t);
      if (oct(o.x - fo[k].x, o.y - fo[k].y) >= F.R) {
        if (!k && oct(o.x, o.y) > FR[0].R + 16) {
          const q = (altura(o.x, o.y) * 0.5 + 8 - a.z) / d.z;
          o.copy(a).addScaledVector(d, q);
        }
        return k;
      }
    }
    o.copy(SP);
    return -1;
  }
  R.domElement.addEventListener(
    'click',
    e => {
      const p = vec();
      if (mira((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2, p) < 0) {
        for (let k = 0; k < NF; k++) ondas.push({ k: NF - 1 - k, t: -k * 0.13, f: 1 });
        return;
      }
      ondas.push({ p, r: 0, t: 0, f: 0 });
      giroA(rnd(NF) | 0);
    },
    { signal },
  );
  const gir = FR.map(() => ({ a: 0, b: 0, t: 1, d: 5 }));
  function giroA(k, n = 1) {
    const g = gir[k];
    if (g.t < 1) return;
    g.a = g.b;
    g.b += (TAU / 8) * pick([1, -1]) * n;
    g.t = 0;
    g.d = rnd(6.5, 4.5);
  }
  let nx = 4,
    lat = 3;
  function anillos(dt, T) {
    if (fija && !go) return;
    nx -= dt;
    if (nx < 0) {
      nx = rnd(5, 2.2);
      giroA((2 + rnd(NF - 2)) | 0);
    }
    for (let k = 0; k < NF; k++) {
      const g = gir[k];
      if (g.t < 1) {
        g.t = Math.min(1, g.t + dt / g.d);
        if (g.t >= 1 && k < 6) {
          /* encaje: chispas en las esquinas */ for (let j = 0; j < 8; j++) golpes.push({ k, a: (j * TAU) / 8, t: 0 });
        }
      }
      const q = g.t,
        e = q < 0.12 ? 0 : q > 0.94 ? 1 : sm((q - 0.12) / 0.82);
      fr[k] = lerp(g.a, g.b, e);
      fz[k] = k ? Math.sin(cl(q) * Math.PI) * 3.2 * (g.t < 1 ? 1 : 0) : 0;
    }
    for (let i = golpes.length; i--;) {
      const g = golpes[i];
      g.t += dt * 1.6;
      if (g.t > 1) {
        golpes.splice(i, 1);
        continue;
      }
      const F = FR[g.k],
        r = F.R / Math.cos(TAU / 16) + 3;
      v1.set(Math.cos(g.a + fr[g.k]) * r + fo[g.k].x, Math.sin(g.a + fr[g.k]) * r + fo[g.k].y, F.z + 5);
      fx.glow(v1, WHT, 2.2 * (1 - g.t) ** 2, 7 * (1 - g.t * 0.5));
    }
  }
  const golpes = [];
  const nR = new THREE.Vector4(),
    sc = vec();
  function luces(dt, T) {
    let s = 0;
    const act = !go && aimK >= 0,
      rad = W < 760 ? 0.2 : 0.15;
    fe.fill(0);
    lat -= dt;
    if (lat < 0) {
      lat = 11;
      for (let k = 0; k < NF; k++) ondas.push({ k: NF - 1 - k, t: -k * 0.2, f: 0.55 });
      ondas.push({ p: vec(0, 0, 10), r: 0, t: -2.4, f: 0.62 });
    }
    for (let i = ondas.length; i--;) {
      const o = ondas[i];
      o.t += dt;
      if (o.p) o.r = o.t * 62;
      if (o.t > (o.p ? 3.2 : 0.5)) ondas.splice(i, 1);
    }
    sc.copy(luz).project(cam);
    const lx = sc.x,
      ly = sc.y,
      as = W / H;
    for (let i = 0; i < nG; i++) {
      const g = glifos[i];
      if (g.f >= 0) {
        const c = Math.cos(fr[g.f]),
          q = Math.sin(fr[g.f]);
        g.w.set(c * g.p.x - q * g.p.y + fo[g.f].x, q * g.p.x + c * g.p.y + fo[g.f].y, g.p.z + fz[g.f]);
      } else g.w.copy(g.p);
      let up = 0;
      if (act) {
        v2.copy(g.w).project(cam);
        const dx = (v2.x - lx) * as * 0.5,
          dy = (v2.y - ly) * 0.5,
          d = Math.hypot(dx, dy);
        if (v2.z < 1) up = cl(1.25 - (d / rad) * 1.25);
      }
      for (const o of ondas) {
        if (o.t < 0) continue;
        if (o.p) {
          const d = Math.abs(g.w.distanceTo(o.p) - o.r);
          if (d < 13) up = Math.max(up, (1 - d / 13) * (1 - o.t / 3.3) * (o.f || 1.35));
        } else if (o.k === g.f) up = Math.max(up, o.f * (1 - o.t * 2));
      }
      if (despierta > 0) up = Math.max(up, cl(dT * 1.1 - (g.f < 0 ? 0 : (NF - g.f) * 0.12)));
      g.e =
        up > g.e ? Math.min(up, g.e + dt * (up > 0.8 ? 3.2 : 1.6)) : Math.max(0, g.e - dt * (0.018 + 0.055 * g.e) * (despierta ? 0.2 : 1));
      s += g.e;
      if (g.f >= 0) fe[g.f] += g.e;
      gE.array[i * 4 + 2] = g.e;
    }
    gE.needsUpdate = true;
    const c = new Int16Array(NF + 1);
    for (const g of glifos) if (g.f >= 0) c[g.f]++;
    for (let k = 0; k < NF; k++) fe[k] /= c[k] || 1;
    dbg.en = s / nG;
    if (!despierta && s / nG > 0.3 && !go) {
      despierta = 1;
      dT = 0;
      di('La ruina ha despertado. Y sabe que estamos aquí.');
      for (let k = 0; k < NF; k++) gir[k].t >= 1 && giroA(k, k % 2 ? 1 : 2);
    }
    if (despierta) {
      dT += dt;
      if (dT > 11) {
        despierta = 0;
        dT = -1;
        for (const g of glifos) g.e *= 0.5;
      }
    }
  }
  function explora(dt, T) {
    const idle = !ms.on || T - ms.t > 9;
    let mx = ms.X,
      my = -ms.Y;
    if (idle) {
      const a = T * 0.21;
      mx = 0.24 + Math.cos(a) * 0.34;
      my = 0.02 + Math.sin(a * 1.0) * 0.62;
      if (W < H) {
        mx = Math.cos(a) * 0.6;
        my = 0.36 + Math.sin(a) * 0.34;
      }
    } else {
      mx = ms.x;
      my = -ms.y;
    }
    aimK = mira(mx, my, aimP);
    luz.lerp(aimP, 1 - Math.exp(-dt * (aimK < 0 ? 1 : 4.5)));
    ray.setFromCamera(v3.set(cl(mx * 0.72 - 0.02, W < H ? -0.6 : -0.42, 0.72), cl(my * 0.62 - 0.26, -0.74, 0.45), 0), cam);
    v1.copy(ray.ray.origin).addScaledVector(ray.ray.direction, 58);
    v1.x += Math.sin(T * 0.7) * 0.7;
    v1.y += Math.sin(T * 0.9) * 0.5;
    if (go) {
      v1.copy(SP).sub(cam.position).normalize().multiplyScalar(26).add(cam.position);
      v1.x += Math.sin(T * 2) * 0.6;
      v1.y -= 3.2;
    }
    v2.copy(v1)
      .sub(np)
      .multiplyScalar(go ? 6 : 1.1);
    const mxv = go ? 900 : 22;
    if (v2.length() > mxv) v2.setLength(mxv);
    nv.lerp(v2, 1 - Math.exp(-dt * (go ? 9 : 2.2)));
    np.addScaledVector(nv, dt);
    v1.copy(luz).sub(np).normalize().multiplyScalar(6).add(nv).normalize();
    nf.lerp(v1, 1 - Math.exp(-dt * 2.6)).normalize();
    v2.crossVectors(nf, v3.set(0, 1, 0)).normalize();
    const rl = cl(-nv.dot(v2) * 0.05, -0.9, 0.9);
    v3.crossVectors(v2, nf);
    v3.applyAxisAngle(nf, -rl);
    v2.crossVectors(nf, v3);
    mA.makeBasis(v2, v3, v1.copy(nf).negate());
    nave.quaternion.setFromRotationMatrix(mA);
    nave.position.copy(np);
    nave.scale.setScalar(NS);
    for (const s of [-1, 1]) {
      v1.set(s * 0.44, 0, 0.76)
        .multiplyScalar(NS)
        .applyQuaternion(nave.quaternion)
        .add(np);
      const p = 0.5 + cl(nv.length() / 22) * 0.9 + go * 0.35;
      v2.copy(nf)
        .multiplyScalar(-(1.6 + p * 2.6) * (go ? 1.8 : 1))
        .add(v1);
      fx.line(v2, v1, CY, 2.4 * p, 0.13, 1.5);
      fx.glow(v1, CY, 1.5 * p, 0.9);
    }
    // haz del foco
    v1.set(0, -0.155, -0.41).multiplyScalar(NS).applyQuaternion(nave.quaternion).add(np);
    spot.position.copy(v1);
    spot.target.position.copy(luz);
    spot.intensity = go ? 0 : 9;
    fx.glow(v1, WHT, 2.4, 0.8);
    if (aimK >= 0 && !go) {
      v2.copy(luz).sub(v1);
      haz.position.copy(v1);
      haz.scale.set(v2.length() * 0.085, v2.length() * 0.085, v2.length());
      haz.lookAt(luz);
      haz.visible = true;
    } else haz.visible = false;
    fx.glow(v1.copy(np).addScaledVector(v3.set(0, 1, 0), 0.5), RED, hs(Math.floor(T * 1.4)) > 0.5 ? 1.6 : 0, 0.7);
  }
  const CY = new C3(0.35, 0.85, 1),
    RED = new C3(1, 0.18, 0.1),
    haz = (() => {
      const g = new THREE.CylinderGeometry(1, 0.012, 1, 40, 1, true);
      g.rotateX(Math.PI / 2);
      g.translate(0, 0, 0.5);
      const m = new THREE.Mesh(
        g,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          uniforms: SU,
          vertexShader:
            'varying vec3 p,n,w;void main(){p=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*vec3(normal.xy,0.));gl_Position=projectionMatrix*viewMatrix*q;}',
          fragmentShader:
            'precision highp sampler3D;uniform sampler3D nz;uniform float T;varying vec3 p,n,w;void main(){float f=pow(abs(dot(normalize(n),normalize(cameraPosition-w))),1.8);float a=texture(nz,w*.03+vec3(T*.02,0.,0.)).r;gl_FragColor=vec4(vec3(1.,.93,.80)*f*(.4+a)*(.05+.22*exp(-p.z*4.))*(1.-smoothstep(.8,1.,p.z)),1.);}',
        }),
      );
      m.frustumCulled = false;
      m.renderOrder = 6;
      scene.add(m);
      return m;
    })();
  /* cámara */
  const CP = vec(-70, -84, 236),
    LK = vec(24, 26, 0),
    entra = f => {
      if (go) return;
      go = 1;
      fin = f;
      ver(1);
      if (fija) comp.fija(null);
      goT = 0;
      msg = '';
      tt = -3;
      o.radio(null);
      for (let k = 0; k < NF; k++) ondas.push({ k, t: -1.2 - k * 0.13, f: 1 });
    },
    sale = () => {
      go = 0;
      ver(0);
      if (fija) congela();
      goT = 0;
      msg = '';
      tt = -3;
      np.set(-34, -40, 150);
      nv.set(0, 0, 0);
      OU.wh.value = 0;
      fin = null;
    };
  let fin = null;
  function camara(dt, T) {
    ms.X = ease(ms.X, calm ? 0 : ms.x, 1.6, dt);
    ms.Y = ease(ms.Y, calm ? 0 : ms.y, 1.6, dt);
    const fj = fija && !go;
    const i = calm || fj ? 1 : 1 - Math.pow(1 - cl(T / 9), 3);
    if (fj) {
      v1.copy(CP);
      v2.copy(LK);
      cam.position.copy(v1);
      cam.up.set(0, 1, 0);
      cam.lookAt(v2);
      cam.updateMatrixWorld();
      sky.position.copy(cam.position);
      return;
    }
    v1.copy(CP);
    v1.x += ms.X * 7 + Math.sin(T * 0.07) * 3;
    v1.y += -ms.Y * 5 + Math.sin(T * 0.1) * 1.6 - (1 - i) * 12;
    v1.z += (1 - i) * 9 + (W < H ? 26 : 0);
    v2.copy(LK);
    v2.x += ms.X * 3;
    v2.y -= (1 - i) * 10;
    let up = Math.sin(T * 0.05) * 0.012 - ms.X * 0.012;
    if (go) {
      goT += dt * 1.6;
      const k = cl(goT / 5.2),
        q = sm(goT / 1.9);
      const z0 = v1.z,
        zz = lerp(z0, SP.z + 150, Math.pow(k, 2.6));
      v1.lerp(v3.set(ex(zz), ey(zz) - 1, 0), q);
      v1.z = zz;
      v2.lerp(SP, q);
      up += Math.pow(k, 2) * 0.9;
      OU.wh.value = sm((goT - 4.3) / 0.9);
      if (goT > 5.1 && fin) {
        const f = fin;
        fin = null;
        f();
      }
    }
    cam.position.copy(v1);
    cam.up.set(Math.sin(up), Math.cos(up), 0);
    cam.lookAt(v2);
    cam.updateMatrixWorld();
    sky.position.copy(cam.position);
  }
  let shN = 0;
  function step(dt) {
    const T = (UT.value += dt);
    if (shN < 2) {
      R.shadowMap.needsUpdate = true;
      shN++;
    }
    camara(dt, T);
    anillos(dt, T);
    explora(dt, T);
    obreros(dt, T);
    bloques(dt, T);
    luces(dt, T);
    radio(dt);
    fx.end();
    OU.T.value = T;
    const l = Math.pow(Math.max(0, Math.sin(T * 0.7)), 8);
    SU.E.value = ease(SU.E.value, 0.92 + l * 0.16 + (despierta ? 0.9 : 0) + go * sm(goT / 5) * 1.2, 3, dt);
    v1.copy(SP).project(cam);
    OU.s.value.set(v1.x * 0.5 + 0.5, v1.y * 0.5 + 0.5);
    OU.k.value = (dbg.rk ?? 0.5) * SU.E.value;
  }
  // ciudad fija: se pinta una vez al doble de resolución y después solo se dibuja lo que se mueve
  const quietos = () => [
    ...group.children.filter(m => !m.userData.g),
    ...scene.children.filter(o => (o.isInstancedMesh && o.userData.luna) || o === sky || o === star),
  ];
  function congela() {
    for (let k = 0; k < NF; k++) {
      fr[k] = 0;
      fz[k] = 0;
      gir[k].a = gir[k].b = 0;
      gir[k].t = 1;
    }
    camara(0, UT.value);
    R.shadowMap.needsUpdate = true;
    const q = quietos(),
      v = [];
    group.visible = true;
    for (const o of scene.children) {
      v.push([o, o.visible]);
      if (!q.includes(o) && o !== group && !o.isLight) o.visible = false;
    }
    for (const m of group.children) {
      v.push([m, m.visible]);
      if (m.userData.g) m.visible = false;
    }
    const si = spot.intensity;
    spot.intensity = 0;
    for (const m of moonG) m.visible = true;
    comp.captura();
    spot.intensity = si;
    for (const [o, x] of v) o.visible = x;
    comp.fija({ q: [...q, pre], spot, cam });
  }
  function draw() {
    comp.render();
  }
  R.info.autoReset = false;
  let lt = 0,
    ac = 0,
    an = 0,
    ut = 0,
    hz = 8;
  function loop(t) {
    if (ctl.muerto) return;
    raf = requestAnimationFrame(loop);
    const activo = document.hasFocus();
    hz += (cl(t - ut, 3, 40) - hz) * 0.05;
    ut = t;
    /* una pantalla de 75 Hz va a su ritmo: la mitad se vería a saltos */ if (
      !dbg.libre &&
      t - lt < (activo || go ? (hz > 12 && hz < 13.7 ? 11.5 : 15.5) : 32)
    )
      return;
    const dt = Math.min(0.05, (t - lt) / 1000 || 0.016);
    lt = t;
    if (dbg.stop || document.hidden) return;
    step(dt);
    R.info.reset();
    draw();
    if (!activo) {
      ac = an = 0;
      return;
    }
    ac += dt;
    an++;
    if (ac > 2.5) {
      dbg.fps = an / ac;
      const pr = dbg.pr || (tier ? 0.85 : 1);
      if (dbg.fps < 40 && !go) {
        if (pr > 0.6) {
          dbg.pr = Math.max(0.6, pr * 0.85);
          size();
        } else if (!fija && dbg.fps < 32 && !nivel) {
          fija = true;
          dbg.pr = 0.85;
          size();
        } else if (fija && dbg.fps < 15 && !nivel) return foto();
      }
      ac = an = 0;
    }
  }
  Object.assign(dbg, {
    T0,
    CP,
    LK,
    sun,
    moon,
    R,
    scene,
    cam,
    step,
    draw,
    THREE,
    SU,
    comp,
    FR,
    glifos,
    ms,
    entra,
    sale,
    run(n, dt = 1 / 30) {
      for (let i = 0; i < n; i++) step(dt);
      draw();
    },
  });
  dbg.tc = performance.now();
  await rel();
  dbg.comp = 1;
  await R.compileAsync(scene, cam);
  dbg.comp = 0;
  if (ctl.muerto) ctl.fuera();
  await rel();
  {
    const gl = R.getContext(),
      px = new Uint8Array(4),
      mide = n => {
        let b = 1e9;
        for (let i = 0; i < n; i++) {
          const a = performance.now();
          R.info.reset();
          comp.render();
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          b = Math.min(b, performance.now() - a);
        }
        return b;
      };
    step(0.016);
    comp.render();
    mide(1);
    dbg.ms = mide(3);
    if (!fija && tier) {
      /* ms = fijo + por píxel: busca la mayor nitidez que deje 60 imágenes por segundo */ const a = dbg.ms;
      dbg.pr = 0.6;
      size();
      const c = mide(3),
        r = Math.min(devicePixelRatio, 1) * 0.85,
        k = Math.max(0.1, (a - c) / (r * r - 0.36)),
        f = c - k * 0.36;
      dbg.pr = cl(Math.sqrt(Math.max(0.01, (15 - f) / k)), 0.6, 1);
      if (c > 30 && !nivel) {
        fija = true;
        dbg.pr = 0.85;
      }
      size();
    } else if (!tier && dbg.ms > 14) {
      dbg.pr = cl(Math.sqrt(14 / dbg.ms), 0.6, 1);
      size();
    }
    dbg.fija = () => fija;
    if (fija) congela();
    UT.value = 0;
  }
  dbg.ok = 1;
  dbg.tf = performance.now();
  raf = requestAnimationFrame(loop);
  ctl.pausa = b => {
    dbg.stop = b ? 1 : 0;
  };
  ctl.entra = entra;
  ctl.sale = sale;
  ctl.nivel = () => (fija ? 'fija' : tier ? 'ligera' : 'alta');
}

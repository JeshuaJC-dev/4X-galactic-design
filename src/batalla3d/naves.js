// Modelos y materiales de las naves: los usan el visor (main.js) y el generador de iconos (iconos.js)
import * as THREE from 'three';
import BIN from './naves.bin';
import { desempacar } from './desempacar.js';
const V3 = THREE.Vector3,
  vec = (x = 0, y = 0, z = 0) => new V3(x, y, z);
/* modelos: se descomprimen una vez y sirven para todas las batallas. Los comunes van dentro; los de cada especie se descargan al necesitarlos (naves3d/clave.js) */
const packs = {},
  pack = (k, get) =>
    packs[k] ||
    (packs[k] = get()
      .then(desempacar)
      .catch(e => {
        delete packs[k];
        throw e;
      }));
const script = (k, v) =>
  new Promise((ok, no) => {
    const N = window.BAT3D_N || {};
    if (N[k]) return ok();
    const s = document.createElement('script');
    s.src = `naves3d/${k}.js?v=${v || 0}`;
    s.onload = () => ok();
    s.onerror = () => {
      s.remove();
      no(Error('red'));
    };
    document.head.append(s);
  });
const b64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
// claves: 'a' (humanos) y 'b' (Kessari) son comunes; si una especie no se puede descargar, su flota sale con las comunes
export async function models(keys = [], v) {
  const l = await Promise.all([
    pack('', async () => BIN),
    ...keys
      .filter(k => SPM[k])
      .map(k =>
        pack(k, async () => {
          await script(k, v);
          return b64(window.BAT3D_N[k]);
        }).catch(() => ({})),
      ),
  ]);
  return Object.assign({}, ...l);
}
// materiales de cada especie: color, metal, rugosidad y 1 si lleva planchas
export const SPM = {
  leg: {
    traje: ['#e9edf2', 0.05, 0.34],
    gris: ['#343a44', 0.35, 0.42],
    piel: ['#b98062', 0, 0.55],
    pelo: ['#15110f', 0, 0.6],
    cristal: ['#a8dcff', 0.3, 0.06],
    cas: ['#7d8276', 0.5, 0.45, 1],
    hull: ['#7f8579', 0.45, 0.45, 1],
    hull2: ['#434a45', 0.6, 0.5, 1],
  },
  vey: {
    piel: ['#43325f', 0.45, 0.27],
    piel2: ['#1d172b', 0.5, 0.36],
    ala: ['#a98bd8', 0.25, 0.22],
    cas: ['#4a3d66', 0.4, 0.4],
    cas2: ['#241d36', 0.5, 0.4],
  },
  sol: { cas: ['#c8983c', 0.75, 0.4, 1], cas2: ['#5e4a2c', 0.6, 0.5, 1], ala: ['#e8c468', 0.75, 0.3], solar: ['#8a5f1e', 0.7, 0.35] },
  lum: { piel: ['#b9a3e0', 0.35, 0.05], piel2: ['#6d5bb0', 0.45, 0.08], cas2: ['#4d4560', 0.9, 0.25] },
  tha: { cas: ['#9a6238', 0.45, 0.6, 1], cas2: ['#574a40', 0.5, 0.6, 1] },
  jes: { cas: ['#ddd4be', 0.12, 0.5, 1], cas2: ['#94794a', 0.6, 0.4, 1] },
  ond: { piel: ['#5580c4', 0.35, 0.2], piel2: ['#bcd2e4', 0.15, 0.3], cas2: ['#34518c', 0.4, 0.25] },
  gra: { piel: ['#84705c', 0, 0.92], piel2: ['#5e5148', 0, 0.95], cas: ['#8d867b', 0.7, 0.45, 1], cas2: ['#403b38', 0.7, 0.5, 1] },
  syl: { piel: ['#e4e8d8', 0.08, 0.2], piel2: ['#5c6b4c', 0.2, 0.3], cas2: ['#2b3324', 0.5, 0.4] },
  var: { cas: ['#a4bcb8', 0.45, 0.4, 1], cas2: ['#3c4d50', 0.55, 0.5, 1] },
  myr: { piel: ['#6d2036', 0, 0.38], piel2: ['#a8937c', 0, 0.75], cas: ['#4a1c36', 0, 0.45], cas2: ['#33202a', 0.1, 0.6] },
};
// las unidades legendarias comparten paquete (naves3d/leg.js)
// piel de las especies vivas o de piedra: n2 = ruido, fr = borde visto de canto, ec = color del imperio
const PIEL = {
  vey: {
    piel: 'float st=texture(nz,vO*vec3(.5,2.2,2.2)).r;diffuseColor.rgb*=.55+.8*st;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.35,.42),fr*.55);',
    piel2: 'diffuseColor.rgb*=.6+.7*n2;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.08,.36),fr*.5);',
    ala: 'diffuseColor.rgb*=.5+.9*n2;totalEmissiveRadiance+=ec*.10;',
  },
  leg: {
    brasa:
      'float gr=abs(texture(nz,vO*.42).r-.5),g2=abs(texture(nz,vO*1.3).r-.5);totalEmissiveRadiance*=.10+smoothstep(.07,.0,gr)*2.6+smoothstep(.05,.0,g2)*.9;',
    cristal: 'float gr=abs(texture(nz,vO*vec3(.3,.9,.9)).r-.5);totalEmissiveRadiance+=ec*(fr*.9+smoothstep(.06,.0,gr)*1.1+.35);',
  },
  lum: {
    piel: 'float gr=abs(texture(nz,vO*vec3(.12,.7,.7)).r-.5);diffuseColor.rgb*=.45+2.2*gr;totalEmissiveRadiance+=ec*(fr*.55+smoothstep(.05,.0,gr)*.5+.05);',
    piel2:
      'float gr=abs(texture(nz,vO*vec3(.16,.8,.8)).r-.5);diffuseColor.rgb*=.5+2.*gr;totalEmissiveRadiance+=ec*(fr*.4+smoothstep(.04,.0,gr)*.35);',
  },
  gra: {
    piel: 'float rk=texture(nz,vO*.9).r;diffuseColor.rgb*=.45+.55*rk+.6*n2;float ve=abs(texture(nz,vO*.17+.3).r-.5+(rk-.5)*.12);totalEmissiveRadiance+=ec*smoothstep(.016,.002,ve)*2.6;diffuseColor.rgb*=.5+.5*smoothstep(.0,.05,ve);',
    piel2: 'float rk=texture(nz,vO*.9).r;diffuseColor.rgb*=.45+.55*rk+.6*n2;',
  },
  ond: {
    piel: 'float ma=texture(nz,vO*vec3(.32,.32,.1)).r;diffuseColor.rgb*=.55+.9*smoothstep(.35,.7,ma);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.85,.95),fr*.45);totalEmissiveRadiance+=ec*smoothstep(.03,.0,abs(ma-.52))*.55;',
    piel2: 'diffuseColor.rgb*=.75+.4*n2;',
  },
  syl: {
    piel: 'float li=abs(texture(nz,vO*vec3(.13,.4,.4)).r-.5);diffuseColor.rgb*=.82+.25*n2;totalEmissiveRadiance+=ec*smoothstep(.012,.0,li)*.9;',
  },
  myr: {
    piel: 'float mo=texture(nz,vO*.55).r;diffuseColor.rgb*=.4+1.1*mo;totalEmissiveRadiance+=ec*smoothstep(.70,.80,texture(nz,vO*.8+.4).r)*1.6;',
    piel2: 'float es=texture(nz,vO*vec3(.4,1.6,1.6)).r;diffuseColor.rgb*=.45+.85*es;',
    cas: 'diffuseColor.rgb*=.5+.9*n2;',
  },
};
export function makeMats(S, maps, nz) {
  const HUL = { hull: ['#a4acb4', 0.35], hull2: ['#4d5661', 0.55], hullb: ['#6a5f5e', 0.5], hullb2: ['#352f34', 0.65] },
    MT = {
      dark: { color: '#4a4f57', metalness: 0.7, roughness: 0.45 },
      skin: { color: '#6a4a80', metalness: 0.05, roughness: 0.38 },
      skin2: { color: '#3b2549', metalness: 0.05, roughness: 0.5 },
      void: { color: '#4b4663', metalness: 0.85, roughness: 0.28 },
      void2: { color: '#82799c', metalness: 0.7, roughness: 0.4 },
    },
    mats = {};
  return function mat(n, o, sp) {
    const k = n + o + sp,
      E = SPM[sp]?.[n];
    if (mats[k]) return mats[k];
    const s = S[o],
      m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, shadowSide: THREE.BackSide, emissive: '#000' });
    if (n === 'brasa') {
      m.color.set('#111');
      m.emissive.copy(s.c);
      m.emissiveIntensity = 0.75;
    } else if (n === 'luz') {
      m.color.set('#111');
      m.emissive.copy(s.c);
      m.emissiveIntensity = 2.6;
    } else if (E && E[3] !== 1) {
      m.color.set(E[0]).lerp(s.c, 0.12);
      m.metalness = E[1];
      m.roughness = E[2];
    } else if (E) {
      m.map = maps.map;
      m.normalMap = maps.nor;
      m.normalScale.set(0.8, 0.8);
      m.roughnessMap = maps.rou;
      m.metalness = E[1];
      m.color.set(E[0]).lerp(s.c, 0.12);
    } else if (HUL[n]) {
      m.map = maps.map;
      m.normalMap = maps.nor;
      m.normalScale.set(0.8, 0.8);
      m.roughnessMap = maps.rou;
      m.metalness = HUL[n][1];
      m.color.set(HUL[n][0]).lerp(s.c, 0.1);
    } else if (n === 'blue' || n === 'red') {
      m.color.copy(s.acc);
      m.metalness = 0.2;
      m.roughness = 0.45;
    } else if (n === 'win') {
      m.color.set('#111');
      m.emissive.setRGB(1, 0.72, 0.38);
      m.emissiveIntensity = 2.2;
    } else if (n === 'cyan' || n === 'redl' || n === 'bio' || n === 'vio') {
      m.color.set('#111');
      m.emissive.copy(s.c);
      m.emissiveIntensity = n === 'bio' ? 2.2 : 3;
    } else {
      const t = MT[n] || MT.dark;
      m.color.set(t.color);
      m.metalness = t.metalness;
      m.roughness = t.roughness;
    }
    const pi = PIEL[sp]?.[n] || '',
      ec = s.c;
    m.customProgramCacheKey = () => pi;
    m.onBeforeCompile = s => {
      s.uniforms.ec = { value: ec };
      s.uniforms.nz = { value: nz };
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec4 fx;varying vec4 vX;varying vec3 vO;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvX=fx;vO=position;');
      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nprecision highp sampler3D;uniform sampler3D nz;uniform vec3 ec;varying vec4 vX;varying vec3 vO;',
        )
        .replace(
          '#include <clipping_planes_fragment>',
          `float ck=0.;if(vX.x!=0.){float e=(vO.x-vX.w+(texture(nz,vO*.23).r-.5)*2.6+(texture(nz,vO*.9).r-.5)*.7)*vX.x;if(e<0.)discard;ck=exp(-e*2.6);}else if(!gl_FrontFacing)discard;`,
        )
        .replace(
          '#include <emissivemap_fragment>',
          (pi ? `{float n2=texture(nz,vO*.45).r,fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.5);${pi}}` : '') +
            `float dm=smoothstep(.78-.24*vX.y,.86-.20*vX.y,texture(nz,vO*.31+vX.w*.1).r)*min(1.,vX.y*2.);diffuseColor.rgb*=1.-dm*.85;totalEmissiveRadiance*=vX.z*(1.-dm);float gl=texture(nz,vO*1.1).r;totalEmissiveRadiance+=vec3(3.2,.62,.07)*(ck*ck*(.35+gl*1.6)*vX.y+dm*(1.-dm)*2.2*smoothstep(.35,.7,gl)*vX.y*vX.y);if(!gl_FrontFacing){diffuseColor.rgb*=.12;totalEmissiveRadiance+=vec3(1.7,.34,.04)*vX.y*(.25+gl)*(.3+ck);}`,
        );
    };
    return (mats[k] = m);
  };
}

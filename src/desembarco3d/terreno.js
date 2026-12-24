// Suelo del desembarco: la malla sale del mapa de casillas (altos, cortados y llano) y el tablero se pinta en el propio suelo.
import * as THREE from 'three';
export const HS = 2,
  RT = Math.sqrt(3);
const C = h => {
  const c = new THREE.Color(h);
  return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`;
};
// aspecto de cada tipo de planeta: a, b suelos · r roca · n manto de arriba (nieve, hierba) y cuánto · liq líquido de los cortados · cielo · piezas de cobertura
const B0 = {
  a: '#5d5038',
  b: '#3f4a28',
  r: '#6b645a',
  n: '#54682f',
  nk: 0.5,
  liq: ['#0d3a48', '#2f8a94', 0],
  top: '#2c5a94',
  hor: '#b9c6cc',
  sol: '#ffe6c0',
  sk: 3.3,
  niebla: 0.0078,
  cob: ['ar_b0', 'ar_b1', 'ro_0'],
  roca: '#7a736a',
  hoja: '#33491f',
  aire: null,
};
export const BIO = {
  continental: B0,
  oceanico: {
    ...B0,
    a: '#8a7a58',
    b: '#5e6a3c',
    n: '#57773a',
    liq: ['#06405c', '#38b0b8', 0],
    top: '#2a72b0',
    hor: '#c9dde2',
    roca: '#7d7a70',
  },
  tundra: {
    ...B0,
    a: '#5a5548',
    b: '#6a6a58',
    n: '#c9d2d8',
    nk: 0.62,
    liq: ['#12323f', '#5b8a98', 0],
    top: '#5a7590',
    hor: '#cdd4d8',
    sol: '#ffe9d0',
    sk: 2.6,
    roca: '#77756f',
    hoja: '#2b3b2c',
    aire: ['#e8eef4', 0.5],
  },
  helado: {
    ...B0,
    a: '#8ea6b8',
    b: '#b9c9d6',
    r: '#5f7386',
    n: '#e4edf5',
    nk: 0.85,
    liq: ['#0a3a5c', '#4fb4dc', 0],
    top: '#3c638c',
    hor: '#c5d8e6',
    sol: '#ffeedd',
    sk: 2.5,
    cob: ['cr_i', 'ro_1', 'cr_i'],
    roca: '#9ec4dc',
    aire: ['#ffffff', 0.6],
  },
  arido: {
    ...B0,
    a: '#a5754e',
    b: '#85583a',
    r: '#7f5038',
    n: '#c39a6c',
    nk: 0.35,
    liq: ['#3a2114', '#5c3820', 0],
    top: '#5c6a80',
    hor: '#e0b083',
    sol: '#ffd9a0',
    sk: 3.7,
    cob: ['ro_0', 'ro_3', 'ro_2'],
    roca: '#a8623a',
    aire: ['#e8b070', 0.4],
  },
  volcanico: {
    ...B0,
    a: '#4a403c',
    b: '#5c4d46',
    r: '#5a4d48',
    n: '#6e5d55',
    nk: 0.3,
    liq: ['#ff4a08', '#ffc040', 1],
    top: '#241c22',
    hor: '#a8583a',
    sol: '#ffc79a',
    sk: 4,
    niebla: 0.01,
    cob: ['ro_1', 'ro_3', 'ro_0'],
    roca: '#5a4d47',
    aire: ['#ff7a30', 1],
  },
  yermo: {
    ...B0,
    a: '#7d7468',
    b: '#5e574e',
    r: '#645d54',
    n: '#948a7b',
    nk: 0.3,
    liq: ['#1c1a18', '#2e2a26', 0],
    top: '#12161e',
    hor: '#6e6a66',
    sol: '#fff2e0',
    sk: 3.9,
    niebla: 0.0065,
    cob: ['ro_0', 'ro_2', 'ro_3'],
    roca: '#8a8176',
    aire: null,
  },
};
export const bioOf = t => BIO[t] || BIO.continental;
// cielo y aire comparten color: así el horizonte se funde
export const AIRE = (
  b,
  sun,
) => `uniform float T;uniform highp sampler3D nz;const vec3 SUN=vec3(${sun.x.toFixed(4)},${sun.y.toFixed(4)},${sun.z.toFixed(4)});
vec3 cielo(vec3 d){float y=max(d.y,0.),s=max(0.,dot(d,SUN));vec3 c=mix(${C(b.hor)}*.92,${C(b.top)},pow(y,.42));return c+${C(b.sol)}*(pow(s,8.)*.16+pow(s,90.)*.35);}
vec3 aire(vec3 c,vec3 w){vec3 v=w-cameraPosition;float d=length(v);v/=d;float f=1.-exp(-pow(d*${b.niebla.toFixed(4)},2.4));f*=mix(1.,.45,smoothstep(0.,30.,w.y));vec3 a=cielo(normalize(vec3(v.x,max(v.y,.02),v.z)));return mix(c,a*.80,f);}`;
export function hacerTerreno({ DW, DH, c, ob }, bio, sun, U, tier) {
  const hx = h => {
      const x = h % DW,
        y = (h / DW) | 0;
      return [HS * RT * (x + (y & 1) * 0.5 - (DW - 1) / 2 - 0.25), HS * 1.5 * (y - (DH - 1) / 2)];
    },
    x0 = hx(0)[0],
    z0 = hx(0)[1];
  const LV = c.map(t => (t === 2 ? 1.15 : t === 3 ? -1.9 : 0)),
    P = c.map((_, h) => hx(h)),
    fl = ob.map(h => P[h]);
  // ruido de valores barato para la malla
  const hs = (x, y) => {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return s - Math.floor(s);
    },
    vn = (x, y) => {
      const i = Math.floor(x),
        j = Math.floor(y),
        u = x - i,
        v = y - j,
        a = u * u * (3 - 2 * u),
        b = v * v * (3 - 2 * v);
      return (hs(i, j) * (1 - a) + hs(i + 1, j) * a) * (1 - b) + (hs(i, j + 1) * (1 - a) + hs(i + 1, j + 1) * a) * b;
    },
    fb = (x, y) => vn(x, y) * 0.55 + vn(x * 2.1 + 9, y * 2.1) * 0.28 + vn(x * 4.3, y * 4.3 + 5) * 0.17;
  const X1 = (HS * RT * DW) / 2,
    Z1 = (HS * 1.5 * DH) / 2;
  const alto = (x, z) => {
    let s = 0,
      w = 1e-6;
    for (let i = 0; i < P.length; i++) {
      const a = x - P[i][0],
        b = z - P[i][1],
        d = a * a + b * b;
      if (d > 22) continue;
      const k = Math.exp(-d * 1.15);
      s += LV[i] * k;
      w += k;
    }
    const out = Math.max(0, Math.abs(x) - X1, Math.abs(z) - Z1),
      in0 = out > 0 ? 0 : 1;
    let h = out > 5 ? 0 : s / w;
    const n = fb(x * 0.3 + 31, z * 0.3 + 7) - 0.5;
    h += n * 0.42 * (out > 0 ? 1.4 : 1);
    let q = 1;
    for (const f of fl) {
      const d = Math.hypot(x - f[0], z - f[1]);
      q = Math.min(q, Math.max(0, Math.min(1, (d - 1.7) / 0.8)));
    }
    h = h * q;
    // sierra al fondo y a los lados; hacia la cámara baja para no tapar
    if (out > 2) {
      const o = out - 2,
        ciudad = x > X1 ? Math.max(0, 1 - Math.abs(z + 6) / 26) : 0,
        m = Math.min(1, o / 24),
        cr = 1 - Math.abs(fb(x * 0.052 + 3, z * 0.052 + 11) * 2 - 1);
      h +=
        (Math.pow(cr, 2.2) * 30 * Math.pow(m, 1.5) + m * 4 + (fb(x * 0.17, z * 0.17) - 0.4) * 7 * m) *
        (1 - ciudad * 0.93) *
        (z > Z1 ? 0.1 : 1) *
        (x < -X1 ? 0.3 + 0.7 * Math.min(1, Math.max(0, (-z - Z1) / 20)) : 1);
    }
    return h;
  };
  const nx = tier ? 200 : 330,
    nz = tier ? 140 : 230,
    W0 = 230,
    D0 = 170,
    pos = new Float32Array((nx + 1) * (nz + 1) * 3),
    ix = [];
  // malla más densa en el tablero
  const wx = i => {
      const t = (i / nx) * 2 - 1;
      return (
        Math.sign(t) *
        (Math.abs(t) < 0.62 ? (Math.abs(t) / 0.62) * (X1 + 4) : X1 + 4 + Math.pow((Math.abs(t) - 0.62) / 0.38, 1.8) * (W0 - X1 - 4))
      );
    },
    wz = j => {
      const t = (j / nz) * 2 - 1;
      return (
        Math.sign(t) *
        (Math.abs(t) < 0.62 ? (Math.abs(t) / 0.62) * (Z1 + 4) : Z1 + 4 + Math.pow((Math.abs(t) - 0.62) / 0.38, 1.8) * (D0 - Z1 - 4))
      );
    };
  for (let j = 0, k = 0; j <= nz; j++)
    for (let i = 0; i <= nx; i++, k += 3) {
      pos[k] = wx(i);
      pos[k + 2] = wz(j);
      pos[k + 1] = alto(pos[k], pos[k + 2]);
    }
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i,
        b = a + nx + 1;
      ix.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  // estado del tablero (color por casilla) y quemaduras
  const est = new Float32Array(DW * DH * 4),
    tE = new THREE.DataTexture(est, DW, DH, THREE.RGBAFormat, THREE.FloatType);
  tE.needsUpdate = true;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 512;
  const K = cv.getContext('2d');
  K.fillStyle = '#000';
  K.fillRect(0, 0, 512, 512);
  const tQ = new THREE.CanvasTexture(cv);
  tQ.colorSpace = THREE.NoColorSpace;
  const QX = X1 + 12,
    QZ = Z1 + 12;
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 }),
    UU = { ...U, tE: { value: tE }, tQ: { value: tQ }, gr: { value: 1 } };
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, UU);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 wP,wN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nwP=position;wN=normal;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nprecision highp sampler3D;varying vec3 wP,wN;uniform sampler2D tE,tQ;uniform float gr;vec3 eG;${AIRE(bio, sun)}
   vec3 hexa(vec2 p){vec2 q=p-vec2(${x0.toFixed(4)},${z0.toFixed(4)});float r=q.y/${(HS * 1.5).toFixed(1)},a=q.x/${(HS * RT).toFixed(5)}-r*.5,b=-a-r;vec3 v=vec3(a,b,r),i=floor(v+.5),d=abs(i-v);if(d.x>d.y&&d.x>d.z)i.x=-i.y-i.z;else if(d.y<=d.z)i.z=-i.x-i.y;float o=mod(i.z,2.);vec2 of=vec2(i.x+(i.z-o)*.5,i.z),ce=vec2(${(HS * RT).toFixed(5)}*(of.x+o*.5),${(HS * 1.5).toFixed(1)}*of.y);vec2 l=abs(q-ce);return vec3(of,${((HS * RT) / 2).toFixed(5)}-max(l.x,l.x*.5+l.y*.8660254));}`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `vec3 N0=normalize(wN);float d0=length(vViewPosition);${`{float e=.012,f=.33;vec3 q=wP*f;float n0=texture(nz,q).r;vec3 g=vec3(texture(nz,q+vec3(e,0,0)).r-n0,texture(nz,q+vec3(0,e,0)).r-n0,texture(nz,q+vec3(0,0,e)).r-n0)/e*.078;vec3 q2=wP*1.7;${tier ? '' : `float n2=texture(nz,q2).r;g+=vec3(texture(nz,q2+vec3(e,0,0)).r-n2,0.,texture(nz,q2+vec3(0,0,e)).r-n2)/e*.045*(1.-smoothstep(40.,90.,d0));`}g-=N0*dot(g,N0);normal=normalize(normal-mat3(viewMatrix)*g*.75);}`}
   float na=texture(nz,wP*vec3(.021,.03,.021)).r,nb=texture(nz,wP*.13).r,nc=texture(nz,wP*.62).r;float pend=1.-N0.y;vec3 al=mix(${C(bio.a)},${C(bio.b)},smoothstep(.35,.65,na*.6+nb*.4));al*=.74+.5*nc;
   float man=smoothstep(.5,.62,nb*.55+na*.45+${(bio.nk - 0.5).toFixed(2)}*.55)*(1.-smoothstep(.10,.32,pend));al=mix(al,${C(bio.n)}*(.75+.5*nc),man);
   float ro=smoothstep(.12,.34,pend+(nb-.5)*.16);al=mix(al,${C(bio.r)}*(.45+1.1*texture(nz,wP*vec3(.35,1.1,.35)).r),ro);al*=mix(.55,1.,smoothstep(-1.7,-.2,wP.y));
   vec2 qu=wP.xz/vec2(${QX.toFixed(2)},${QZ.toFixed(2)})*.5+.5;float qm=texture2D(tQ,vec2(qu.x,1.-qu.y)).r*step(abs(qu.x-.5),.5)*step(abs(qu.y-.5),.5);al*=1.-.86*smoothstep(.05,.7,qm*(.6+nc*.8));diffuseColor.rgb=al;
   eG=vec3(0.);{vec3 h=hexa(wP.xz);if(h.x>-.5&&h.y>-.5&&h.x<${DW - 0.5}&&h.y<${DH - 0.5}){vec4 e=texture2D(tE,(h.xy+.5)/vec2(${DW}.,${DH}.));float w=max(.03,fwidth(h.z)*.7),ln=1.-smoothstep(w*.6,w*1.5,abs(h.z-.10)),lg=1.-smoothstep(.012,.012+w,h.z);float bo=(1.-smoothstep(0.,.62,h.z));float pu=e.a<0.?.62+.38*sin(T*5.):1.;float k=abs(e.a);eG=e.rgb*k*pu*(ln*1.5+bo*bo*.55+.10)+vec3(.55,.8,.9)*lg*.13*gr*(1.-min(1.,k));diffuseColor.rgb*=1.-.35*min(1.,k)*(.3+bo);}}`,
      )
      .replace('#include <emissivemap_fragment>', '')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\ntotalEmissiveRadiance+=eG;')
      .replace('#include <opaque_fragment>', 'outgoingLight=aire(outgoingLight,wP);\n#include <opaque_fragment>');
  };
  const m = new THREE.Mesh(g, mat);
  m.receiveShadow = true;
  m.castShadow = true;
  m.frustumCulled = false;
  // líquido de los cortados: agua, hielo derretido o lava
  const lq = new THREE.Mesh(
    new THREE.PlaneGeometry(2 * X1 + 16, 2 * Z1 + 16).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: { ...U },
      vertexShader:
        'varying vec3 wP;void main(){wP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wP,1.);}',
      fragmentShader: `precision highp float;precision highp sampler3D;varying vec3 wP;${AIRE(bio, sun)}
  void main(){float a=texture(nz,vec3(wP.xz*.11,T*.02)).r,b=texture(nz,vec3(wP.xz*.31+a*.3,T*${bio.liq[2] ? '.015' : '.05'})).r;vec3 V=normalize(cameraPosition-wP);
  ${bio.liq[2] ? `float k=smoothstep(.40,.62,a*.5+b*.5);vec3 c=mix(vec3(.05,.02,.015),${C(bio.liq[0])}*1.7,k);c+=${C(bio.liq[1])}*pow(smoothstep(.52,.75,b),2.)*2.2;` : `vec3 n=normalize(vec3((b-.5)*.55,1.,(a-.5)*.55));float f=pow(1.-max(0.,dot(n,V)),4.);vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 c=mix(mix(${C(bio.liq[0])},${C(bio.liq[1])},a*.55)*.7,cielo(R),.18+.7*f);c+=${C(bio.sol)}*pow(max(0.,dot(R,SUN)),180.)*3.;`}
  gl_FragColor=vec4(aire(c,wP),1.);}`,
    }),
  );
  lq.position.y = -1.02;
  return {
    m,
    lq,
    alto,
    hx,
    est,
    tE,
    U: UU,
    X1,
    Z1,
    quema(x, z, r) {
      const u = ((x / QX) * 0.5 + 0.5) * 512,
        v = ((z / QZ) * 0.5 + 0.5) * 512,
        R = (r / QX) * 256;
      const q = K.createRadialGradient(u, v, 0, u, v, R);
      q.addColorStop(0, 'rgba(255,255,255,.85)');
      q.addColorStop(0.45, 'rgba(255,255,255,.5)');
      q.addColorStop(1, 'rgba(255,255,255,0)');
      K.fillStyle = q;
      K.fillRect(u - R, v - R, 2 * R, 2 * R);
      tQ.needsUpdate = true;
    },
  };
}

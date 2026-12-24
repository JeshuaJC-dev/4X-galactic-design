// Cielo de estrellas y texturas del casco.
import * as THREE from 'three';
export const NOISE = `float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p,int o){float a=.5,s=0.;for(int i=0;i<9;i++){if(i>=o)break;s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
vec3 dir(vec2 u){float t=u.x*6.2831853,q=u.y*3.14159265;return vec3(-cos(t)*sin(q),-cos(q),sin(t)*sin(q));}`;
export function bake(R, w, h, frag, type = THREE.UnsignedByteType, uniforms = {}, head = '') {
  const rt = new THREE.WebGLRenderTarget(w, h, {
    type,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    wrapS: THREE.RepeatWrapping,
    anisotropy: 8,
    depthBuffer: false,
  });
  const s = new THREE.Scene(),
    m = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: 'precision highp float;varying vec2 u;' + head + NOISE + 'void main(){' + frag + '}',
        depthTest: false,
      }),
    );
  s.add(m);
  const tm = R.toneMapping;
  R.toneMapping = THREE.NoToneMapping;
  R.setRenderTarget(rt);
  R.render(s, new THREE.Camera());
  R.setRenderTarget(null);
  R.toneMapping = tm;
  m.material.dispose();
  return rt.texture;
}
export function makeSky(R, neb) {
  const g = new THREE.Group();
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(600, 48, 32),
      new THREE.MeshBasicMaterial({ map: neb, side: THREE.BackSide, depthWrite: false }),
    ),
  );
  const n = 5200,
    p = new Float32Array(n * 3),
    c = new Float32Array(n * 3),
    z = new Float32Array(n),
    v = new THREE.Vector3(),
    cs = ['#ffffff', '#cfe4ff', '#a9c8ff', '#fff0d6', '#ffd2a8'].map(x => new THREE.Color(x));
  for (let i = 0; i < n; i++) {
    do {
      v.randomDirection();
    } while (Math.random() > 0.35 + Math.exp(-Math.pow((v.y * 0.85 + v.x * 0.42 + 0.12) * 2.6, 2)));
    v.multiplyScalar(500);
    p.set([v.x, v.y, v.z], i * 3);
    const b = Math.pow(Math.random(), 7),
      q = cs[(Math.random() * 5) | 0],
      k = 0.25 + b * 3.4;
    c.set([q.r * k, q.g * k, q.b * k], i * 3);
    z[i] = 1.1 + b * 2.6;
  }
  const s = new THREE.BufferGeometry();
  s.setAttribute('position', new THREE.BufferAttribute(p, 3));
  s.setAttribute('color', new THREE.BufferAttribute(c, 3));
  s.setAttribute('z', new THREE.BufferAttribute(z, 1));
  g.add(
    new THREE.Points(
      s,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { pr: { value: Math.min(devicePixelRatio, 2) } },
        vertexShader:
          'attribute vec3 color;attribute float z;uniform float pr;varying vec3 c;void main(){c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=z*pr*1.35;}',
        fragmentShader: 'varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*smoothstep(1.,.1,d),1.);}',
      }),
    ),
  );
  return g;
}
// casco: juntas, remaches, manchas y arañazos; de la altura salen las normales
export function hullMaps(R, tier) {
  const S = tier ? 512 : 1024,
    K = S / 1024,
    cv = () => {
      const c = document.createElement('canvas');
      c.width = c.height = S;
      return [c, c.getContext('2d', { willReadFrequently: true })];
    };
  let q = 77;
  const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  const [a, A] = cv(),
    [h, H] = cv(),
    [o, O] = cv();
  A.fillStyle = '#d9dde2';
  A.fillRect(0, 0, S, S);
  H.fillStyle = '#808080';
  H.fillRect(0, 0, S, S);
  O.fillStyle = '#8c8c8c';
  O.fillRect(0, 0, S, S);
  const box = (x, y, w, H_, d) => {
    if (d > 0 && (w > H_ ? w : H_) > 150 * K) {
      const f = 0.3 + r() * 0.4;
      if (w > H_) {
        box(x, y, w * f, H_, d - 1);
        box(x + w * f, y, w * (1 - f), H_, d - 1);
      } else {
        box(x, y, w, H_ * f, d - 1);
        box(x, y + H_ * f, w, H_ * (1 - f), d - 1);
      }
      return;
    }
    const v = (205 + r() * 42) | 0,
      t = (r() * 8) | 0;
    A.fillStyle = `rgb(${v - t},${v - 2},${v + t * 0.6})`;
    A.fillRect(x, y, w, H_);
    const g = (110 + r() * 60) | 0;
    O.fillStyle = `rgb(${g},${g},${g})`;
    O.fillRect(x, y, w, H_);
    H.strokeStyle = '#2a2a2a';
    H.lineWidth = 3 * K;
    H.strokeRect(x, y, w, H_);
    A.strokeStyle = 'rgba(20,28,38,.55)';
    A.lineWidth = 2 * K;
    A.strokeRect(x, y, w, H_);
    H.fillStyle = '#b4b4b4';
    const e = 9 * K;
    for (let i = x + e; i < x + w - e / 2; i += 34 * K)
      for (const j of [y + e, y + H_ - e]) {
        H.beginPath();
        H.arc(i, j, 2.2 * K, 0, 7);
        H.fill();
      }
  };
  box(0, 0, S, S, 5);
  for (let i = 0; i < 70; i++) {
    const x = r() * S,
      y = r() * S,
      R_ = (20 + r() * 90) * K,
      g = A.createRadialGradient(x, y, 0, x, y, R_);
    g.addColorStop(0, `rgba(40,36,32,${0.05 + r() * 0.1})`);
    g.addColorStop(1, 'rgba(40,36,32,0)');
    A.fillStyle = g;
    A.fillRect(x - R_, y - R_, 2 * R_, 2 * R_);
    const G = O.createRadialGradient(x, y, 0, x, y, R_);
    G.addColorStop(0, 'rgba(220,220,220,.35)');
    G.addColorStop(1, 'rgba(220,220,220,0)');
    O.fillStyle = G;
    O.fillRect(x - R_, y - R_, 2 * R_, 2 * R_);
  }
  for (let i = 0; i < 240; i++) {
    const x = r() * S,
      y = r() * S,
      l = (6 + r() * 46) * K,
      t = r() * 6.28;
    for (const [c, s] of [
      [A, 'rgba(255,255,255,.16)'],
      [O, 'rgba(60,60,60,.4)'],
    ]) {
      c.strokeStyle = s;
      c.lineWidth = K;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(t) * l, y + Math.sin(t) * l);
      c.stroke();
    }
  }
  const D = H.getImageData(0, 0, S, S).data,
    N = new Uint8ClampedArray(S * S * 4),
    at = (x, y) => D[(((y + S) % S) * S + ((x + S) % S)) * 4] / 255;
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const dx = (at(x - 1, y) - at(x + 1, y)) * 2.2,
        dy = (at(x, y + 1) - at(x, y - 1)) * -2.2,
        l = 1 / Math.hypot(dx, dy, 1),
        i = (y * S + x) * 4;
      N[i] = (dx * l * 0.5 + 0.5) * 255;
      N[i + 1] = (dy * l * 0.5 + 0.5) * 255;
      N[i + 2] = (l * 0.5 + 0.5) * 255;
      N[i + 3] = 255;
    }
  const nt = new THREE.DataTexture(N, S, S),
    mk = (t, srgb) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(0.34, 0.34);
      t.anisotropy = 8;
      t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
      return t;
    };
  return { map: mk(new THREE.CanvasTexture(a), true), nor: mk(nt), rou: mk(new THREE.CanvasTexture(o)) };
}

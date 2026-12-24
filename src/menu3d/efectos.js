// Efectos por lotes: trazos (disparos y estelas), brillos, explosiones con volumen, escudos y restos.
import * as THREE from 'three';
export function noise3D(S = 64) {
  const D = new Uint8Array(S * S * S),
    F = new Float32Array(S * S * S);
  let q = 1234;
  const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  let A = 0.5;
  for (const P of [4, 8, 16, 32]) {
    const L = new Float32Array(P * P * P).map(r),
      k = P / S,
      I = [],
      W = [];
    for (let i = 0; i < S; i++) {
      const x = i * k,
        f = x - (x | 0);
      I.push(x | 0);
      W.push(f * f * (3 - 2 * f));
    }
    for (let z = 0; z < S; z++) {
      const z0 = I[z] * P * P,
        z1 = ((I[z] + 1) % P) * P * P,
        c = W[z];
      for (let y = 0; y < S; y++) {
        const y0 = I[y] * P,
          y1 = ((I[y] + 1) % P) * P,
          b = W[y];
        for (let x = 0; x < S; x++) {
          const x0 = I[x],
            x1 = (x0 + 1) % P,
            a = W[x],
            l = (i, j) => {
              const m = L[i + j + x0];
              return m + (L[i + j + x1] - m) * a;
            },
            u = l(z0, y0),
            v = l(z0, y1),
            s = l(z1, y0),
            t = l(z1, y1),
            m = u + (v - u) * b,
            n = s + (t - s) * b;
          F[(z * S + y) * S + x] += A * (m + (n - m) * c);
        }
      }
    }
    A *= 0.5;
  }
  for (let i = 0; i < F.length; i++) D[i] = Math.max(0, Math.min(255, ((F[i] / 0.9375 - 0.5) * 2 + 0.5) * 255));
  const t = new THREE.Data3DTexture(D, S, S, S);
  t.format = THREE.RedFormat;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}
class Pool {
  constructor(n, at, mat, geo = new THREE.PlaneGeometry(1, 1)) {
    const g = new THREE.InstancedBufferGeometry();
    g.index = geo.index;
    for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
    this.b = {};
    for (const k in at) {
      const b = new THREE.InstancedBufferAttribute(new Float32Array(n * at[k]), at[k]);
      b.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(k, b);
      this.b[k] = b;
    }
    this.n = n;
    this.i = 0;
    this.m = new THREE.Mesh(g, mat);
    this.m.frustumCulled = false;
  }
  end() {
    this.m.geometry.instanceCount = this.i;
    this.m.visible = this.i > 0;
    for (const k in this.b) {
      const b = this.b[k];
      b.clearUpdateRanges();
      b.addUpdateRange(0, this.i * b.itemSize);
      b.needsUpdate = true;
    }
    this.i = 0;
  }
}
const ADD = { transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending };
export function makeFx(scene, nz, tier) {
  const S = new Pool(
    tier ? 1200 : 2600,
    { a: 3, b: 3, c: 3, w: 2 },
    new THREE.ShaderMaterial({
      ...ADD,
      vertexShader: `attribute vec3 a,b,c;attribute vec2 w;varying vec2 x;varying vec3 C;varying float F;void main(){vec3 A=(viewMatrix*vec4(a,1.)).xyz,B=(viewMatrix*vec4(b,1.)).xyz,d=B-A;float L=length(d);d/=max(L,1e-5);float y=position.y+.5;vec3 m=mix(A,B,y);vec3 s=cross(d,m/max(length(m),1e-4));float sl=length(s);s/=max(sl,1e-4);float mn=-m.z*.0011,W=max(w.x,mn);C=c*(w.x/W);m+=s*position.x*2.*W+d*position.y*W*min(1.,w.x*2.);x=vec2(position.x*2.,y);F=w.y;gl_Position=projectionMatrix*vec4(m,1.);}`,
      fragmentShader: `varying vec2 x;varying vec3 C;varying float F;void main(){float k=min(1.,x.x*x.x),Y=clamp(x.y,0.,1.);float e=(1.-k)*exp(-k*4.);float y=F>0.?pow(Y+1e-4,F)*(1.-smoothstep(.94,1.,Y)):F<0.?1.:smoothstep(0.,.08,Y)*(1.-smoothstep(.92,1.,Y));gl_FragColor=vec4((C*e+vec3(dot(C,vec3(.4)))*exp(-k*26.)*.8)*y,1.);}`,
    }),
  );
  const G = new Pool(
    700,
    { a: 3, c: 3, w: 1 },
    new THREE.ShaderMaterial({
      ...ADD,
      vertexShader: `attribute vec3 a,c;attribute float w;varying vec2 x;varying vec3 C;void main(){vec4 m=viewMatrix*vec4(a,1.);m.xyz*=1.-min(.4,w*.5/length(m.xyz));m.xy+=position.xy*2.*w;x=position.xy*2.;C=c;gl_Position=projectionMatrix*m;}`,
      fragmentShader:
        'varying vec2 x;varying vec3 C;void main(){float d=dot(x,x);if(d>1.)discard;float f=1.-d;gl_FragColor=vec4(C*(f*f*f*.16+exp(-d*7.)*.3+exp(-d*60.)*1.3),1.);}',
    }),
  );
  const N = tier ? 8 : 15,
    E = new Pool(
      110,
      { a: 3, s: 4 },
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        uniforms: { nz: { value: nz }, L: { value: new THREE.Vector3(-0.6, 0.6, 0.5) } },
        vertexShader: `attribute vec3 a;attribute vec4 s;varying vec2 x;varying vec4 S;void main(){vec4 m=viewMatrix*vec4(a,1.);m.xy+=position.xy*2.*s.x;m.xyz*=1.-min(.5,s.x*.8/length(m.xyz));x=position.xy*2.;S=s;gl_Position=projectionMatrix*m;}`,
        fragmentShader: `precision highp sampler3D;uniform sampler3D nz;uniform vec3 L;varying vec2 x;varying vec4 S;
  vec3 ramp(float t){return vec3(1.,.20,.03)*smoothstep(.02,.45,t)*1.5+vec3(1.,.55,.16)*smoothstep(.35,.78,t)*2.6+vec3(1.,.9,.7)*smoothstep(.74,1.05,t)*5.;}
  void main(){float r2=dot(x,x);if(r2>1.)discard;float z=sqrt(1.-r2),dz=2.*z/${N}.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453),g=S.y,R=mix(.22,.98,1.-pow(max(0.,1.-g),3.2)),T=1.;vec3 C=vec3(0.);vec3 of=S.z*vec3(1.31,2.17,.73);
  for(int i=0;i<${N};i++){vec3 p=vec3(x,z-dz*(float(i)+j));float l=length(p);vec3 q=p*.34/(.45+R*.55)+of;float n=texture(nz,q).r*.62+texture(nz,q*2.9+vec3(0.,g*.12,0.)).r*.38;
   float d=smoothstep(0.,.30,R*(.42+n*.95)-l)*smoothstep(g*g*.80-.12,g*g*.80+.16,n);if(d<.01)continue;
   float h=pow(max(0.,1.-g),1.7)*1.35+(n-.5)*.95*(1.-g*.5)-l/R*.42+.10;float lt=clamp((n-texture(nz,q+L*.05).r)*2.6+.42,0.,1.);float al=1.-exp(-d*dz*mix(5.5,11.,S.w));
   vec3 e=ramp(h)+mix(vec3(.05,.052,.06),vec3(.105,.085,.075),S.w)*(.25+lt*1.7)+vec3(.55,.13,.02)*pow(max(0.,1.-g),1.5)*.35;C+=T*al*e;T*=1.-al;if(T<.03)break;}
  float f=(1.-smoothstep(.72,1.,g))*(1.-smoothstep(.86,1.,r2));gl_FragColor=vec4(C*f,(1.-T)*f*mix(.75,1.,S.w));}`,
      }),
    );
  // escudos: elipsoide por nave con ondas desde el punto de impacto
  const H = new Pool(
    48,
    { m0: 4, m1: 4, m2: 4, h: 4, k: 4 },
    new THREE.ShaderMaterial({
      ...ADD,
      side: THREE.FrontSide,
      vertexShader: `attribute vec4 m0,m1,m2,h,k;varying vec3 o,n,v;varying vec4 H,K;void main(){o=position;vec4 p=vec4(position,1.);vec3 w=vec3(dot(m0,p),dot(m1,p),dot(m2,p));n=normalize(vec3(dot(m0.xyz,position),dot(m1.xyz,position),dot(m2.xyz,position)));v=cameraPosition-w;H=h;K=k;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader: `varying vec3 o,n,v;varying vec4 H,K;float hx(vec2 p){p*=vec2(1.,1.1547);vec2 a=mod(p,vec2(1.,2.))-vec2(.5,1.),b=mod(p+vec2(.5,1.),vec2(1.,2.))-vec2(.5,1.);vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);return max(g.x,g.x*.5+g.y*.75);}
  void main(){vec3 O=normalize(o);float d=length(O-H.xyz),t=H.w,fr=t*1.5*K.w;float ring=exp(-pow((d-fr)/.13,2.))*(1.-t);float cor=exp(-d*d*9.)*pow(max(0.,1.-t),2.)*2.4;vec3 A=abs(O);vec2 q=A.x>A.y&&A.x>A.z?O.yz:A.y>A.z?O.xz:O.xy;float x=smoothstep(.40,.5,hx(q*7.));float f=pow(max(0.,1.-abs(dot(normalize(n),normalize(v)))),2.);float zone=exp(-d*d*2.2/K.w)*(1.-t);gl_FragColor=vec4(K.rgb*(ring*(.35+x*1.3)+cor+zone*(x*.55+.10+f*.8)),1.);}`,
    }),
    new THREE.SphereGeometry(1, 40, 26),
  );
  [E, S, G, H].forEach((p, i) => {
    p.m.renderOrder = 10 + i;
    scene.add(p.m);
  });
  return {
    S,
    G,
    E,
    H,
    line(a, b, c, k, w, f = 0) {
      if (S.i >= S.n) return;
      const i = S.i++,
        B = S.b;
      B.a.setXYZ(i, a.x, a.y, a.z);
      B.b.setXYZ(i, b.x, b.y, b.z);
      B.c.setXYZ(i, c.r * k, c.g * k, c.b * k);
      B.w.setXY(i, w, f);
    },
    glow(p, c, k, w) {
      if (G.i >= G.n) return;
      const i = G.i++,
        B = G.b;
      B.a.setXYZ(i, p.x, p.y, p.z);
      B.c.setXYZ(i, c.r * k, c.g * k, c.b * k);
      B.w.setX(i, w);
    },
    boom(p, s, g, seed, kind) {
      if (E.i >= E.n) return;
      const i = E.i++;
      E.b.a.setXYZ(i, p.x, p.y, p.z);
      E.b.s.setXYZW(i, s, g, seed, kind);
    },
    shield(m, d, t, c, k) {
      if (H.i >= H.n) return;
      const i = H.i++,
        e = m.elements,
        B = H.b;
      B.m0.setXYZW(i, e[0], e[4], e[8], e[12]);
      B.m1.setXYZW(i, e[1], e[5], e[9], e[13]);
      B.m2.setXYZW(i, e[2], e[6], e[10], e[14]);
      B.h.setXYZW(i, d.x, d.y, d.z, t);
      B.k.setXYZW(i, c.r, c.g, c.b, k);
    },
    end() {
      E.end();
      S.end();
      G.end();
      H.end();
    },
  };
}

// Planeta bajo la batalla: cada impacto deja calor, brasas y ceniza en una textura que recuerda los daños.
import * as THREE from 'three';
import { bake } from './espacio.js';
export const RAD = 62;
// aspecto de cada tipo: nivel del mar, colores (mar hondo y somero, tierra húmeda y seca, roca, hielo), latitud del hielo, nubes, aire y lava
const v = a => `vec3(${a.map(x => x.toFixed(4)).join(',')})`,
  TY = {
    continental: {},
    oceanico: {
      lv: 0.6,
      sea: [
        [0.006, 0.045, 0.1],
        [0.03, 0.24, 0.28],
      ],
      wet: [0.07, 0.13, 0.05],
      cl: 1.1,
    },
    helado: {
      lv: 0.44,
      sea: [
        [0.1, 0.2, 0.3],
        [0.32, 0.46, 0.55],
      ],
      wet: [0.55, 0.64, 0.72],
      dry: [0.72, 0.8, 0.86],
      rock: [0.86, 0.91, 0.96],
      ice: 0.34,
      cl: 0.8,
      air: [0.34, 0.62, 0.95],
    },
    tundra: {
      lv: 0.46,
      sea: [
        [0.012, 0.05, 0.08],
        [0.06, 0.17, 0.2],
      ],
      wet: [0.13, 0.14, 0.1],
      dry: [0.3, 0.29, 0.25],
      rock: [0.62, 0.66, 0.7],
      ice: 0.56,
      cl: 0.95,
    },
    arido: {
      lv: 0.33,
      sea: [
        [0.03, 0.09, 0.09],
        [0.1, 0.2, 0.16],
      ],
      wet: [0.34, 0.2, 0.1],
      dry: [0.5, 0.31, 0.15],
      rock: [0.4, 0.23, 0.13],
      ice: 1.2,
      cl: 0.35,
      air: [0.62, 0.44, 0.28],
    },
    volcanico: {
      lv: 0.42,
      sea: [
        [0.9, 0.14, 0.01],
        [2.2, 0.62, 0.06],
      ],
      wet: [0.045, 0.036, 0.034],
      dry: [0.1, 0.065, 0.055],
      rock: [0.16, 0.13, 0.12],
      ice: 2,
      cl: 0.45,
      air: [0.8, 0.32, 0.14],
      lava: 1,
    },
    yermo: {
      lv: 0.1,
      wet: [0.16, 0.15, 0.14],
      dry: [0.29, 0.26, 0.23],
      rock: [0.4, 0.37, 0.34],
      ice: 1.4,
      cl: 0.04,
      air: [0.3, 0.32, 0.36],
    },
    gaseoso: { lv: 0.1, ice: 3, cl: 0, air: [0.62, 0.52, 0.4], gas: 1 },
  };
const pal = t => ({
  lv: 0.485,
  sea: [
    [0.008, 0.035, 0.065],
    [0.02, 0.13, 0.17],
  ],
  wet: [0.075, 0.1, 0.05],
  dry: [0.3, 0.19, 0.1],
  rock: [0.5, 0.47, 0.45],
  ice: 0.8,
  cl: 1,
  air: [0.24, 0.52, 1],
  lava: 0,
  gas: 0,
  ...TY[t],
});
export function makeWarPlanet(R, tier, nz, sunP, img, type, pop) {
  const Z = pal(type);
  const w = tier ? 2048 : 4096,
    NI = tier ? 6 : 12;
  const t = bake(
    R,
    w,
    w / 2,
    `vec3 d=dir(u);float X=clamp(u.x,.0004,.9996)*.5;float a=texture(nz,d*31.).r-.5,b=texture(nz,d*67.+.3).r-.5;gl_FragColor=vec4(texture2D(A,vec2(X,u.y)).r+a*.008+b*.008,clamp(texture2D(A,vec2(.5+X,u.y)).r*(1.+b*.06),0.,1.),texture2D(B,vec2(X,u.y)).r,texture2D(B,vec2(.5+X,u.y)).r);`,
    THREE.UnsignedByteType,
    { A: { value: img.a }, B: { value: img.b }, nz: { value: nz } },
    'precision highp sampler3D;uniform sampler2D A,B;uniform sampler3D nz;',
  );
  const sw = tier ? 1024 : 2048,
    scar = new THREE.WebGLRenderTarget(sw, sw / 2, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, depthBuffer: false });
  const im = Array.from({ length: NI }, () => new THREE.Vector4(0, 1, 0, -99)),
    is = new Float32Array(NI),
    U = {
      t: { value: t },
      k: { value: scar.texture },
      nz: { value: nz },
      s: { value: sunP },
      c: { value: 0 },
      T: { value: 0 },
      im: { value: im },
      is: { value: is },
    };
  // sello de impactos: guarda «hasta cuándo quema» con mezcla por máximo, así no hay que apagarlos a mano
  const st = { d: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, m: { value: new Float32Array(8) }, nz: { value: nz } },
    sc = new THREE.Scene(),
    cam = new THREE.Camera();
  sc.add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: st,
        depthTest: false,
        depthWrite: false,
        transparent: true,
        blending: THREE.CustomBlending,
        blendEquation: THREE.MaxEquation,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneFactor,
        vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: `precision highp float;precision highp sampler3D;varying vec2 u;uniform vec4 d[8];uniform float m[8];uniform sampler3D nz;void main(){float a=u.x*6.2831853,q=u.y*3.14159265;vec3 o=vec3(-cos(a)*sin(q),-cos(q),sin(a)*sin(q));float n=texture(nz,o*5.).r*.6+texture(nz,o*13.).r*.4;vec3 z=vec3(-3000.);
  for(int i=0;i<8;i++){if(d[i].w<=0.)continue;float s=length(o-d[i].xyz)*${RAD}./d[i].w;s*=.55+n*.95;if(s>2.2)continue;float I=exp(-s*s*2.2);z=max(z,vec3(m[i]+9.*log(I),m[i]+48.*log(exp(-s*s*1.5)),m[i]+110.*log(exp(-s*s*.75))));}gl_FragColor=vec4(z,1.);}`,
      }),
    ),
  );
  const wipe = () => {
    const c = new THREE.Color(),
      a = R.getClearAlpha();
    R.getClearColor(c);
    R.setRenderTarget(scar);
    R.setClearColor(new THREE.Color().setRGB(0, 0, 0), 1);
    const k = new THREE.Scene();
    k.add(
      new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
          depthTest: false,
          vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
          fragmentShader: 'void main(){gl_FragColor=vec4(vec3(-3000.),1.);}',
        }),
      ),
    );
    R.render(k, cam);
    R.setRenderTarget(null);
    R.setClearColor(c, a);
  };
  wipe();
  const o = new THREE.Group(),
    vs =
      'varying vec2 u;varying vec3 n,w,o;void main(){u=uv;o=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(RAD, 180, 110),
    new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: vs,
      fragmentShader: `precision highp sampler3D;uniform sampler2D t,k;uniform sampler3D nz;uniform vec3 s;uniform float c,T;uniform vec4 im[${NI}];uniform float is[${NI}];varying vec2 u;varying vec3 n,w,o;
 void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w),O=normalize(o);vec4 q=texture2D(t,u);vec2 px=vec2(.0009,.0018);float land=smoothstep(${Z.lv.toFixed(3)},${(Z.lv + 0.012).toFixed(3)},q.r);
 float bx=texture2D(t,u+vec2(px.x,0.)).r-q.r,by=texture2D(t,u+vec2(0.,px.y)).r-q.r;vec3 Tn=normalize(cross(vec3(0.,1.,0.),N)),B=cross(N,Tn);vec3 Nb=normalize(N-(Tn*bx+B*by)*12.*land);
 float l=dot(Nb,s),l0=dot(N,s),day=smoothstep(-.08,.3,l0);
 float n1=texture(nz,O*9.).r,n2=texture(nz,O*27.).r,n3=texture(nz,O*71.).r;
 vec3 z=texture2D(k,u).rgb;float hot=min(1.6,exp((z.r-T)/9.)),emb=min(1.,exp((z.g-T)/48.)),soot=min(1.,exp((z.b-T)/110.));
 float up=q.r+${(0.485 - Z.lv).toFixed(3)}*.6;vec3 sea=mix(${v(Z.sea[0])},${v(Z.sea[1])},smoothstep(${(Z.lv - 0.125).toFixed(3)},${Z.lv.toFixed(3)},q.r)),glow=vec3(0.);${Z.lava ? 'glow=sea*(.35+.8*smoothstep(.35,.7,n2))*(1.-land)+vec3(1.6,.34,.03)*smoothstep(.035,.0,abs(texture(nz,O*4.).r*.6+n1*.4-.5))*smoothstep(.45,.6,n3)*land;sea*=.12;' : ''}
 vec3 ld=mix(${v(Z.wet)},${v(Z.dry)},smoothstep(.34,.56,q.a+(q.r-.5)*.7));ld*=.82;ld=mix(ld,${v(Z.rock)},smoothstep(.62,.72,up));ld=mix(ld,vec3(.75,.82,.88),smoothstep(${Z.ice.toFixed(2)},${(Z.ice + 0.12).toFixed(2)},abs(u.y-.5)*2.+q.a*.2));
 ${Z.gas ? `{float w=texture(nz,O*vec3(1.2,3.,1.2)).r-.5,w2=texture(nz,O*vec3(3.,9.,3.)+w).r-.5,b=O.y*9.+w*1.5+w2*.8,c1=.5+.5*sin(b*2.1),c2=.5+.5*sin(b*5.3+1.);ld=mix(vec3(.34,.21,.12),vec3(.74,.62,.46),c1);ld=mix(ld,vec3(.52,.30,.18),c2*.45);ld=mix(ld,vec3(.85,.80,.70),smoothstep(.72,1.,c1)*.6);ld*=.62+.3*(n2-.5);}` : ''}
 vec3 a=mix(sea,ld,land);a=mix(a,vec3(.018,.015,.014),soot*.86*(.55+.45*n2)*mix(.35,1.,land));
 vec2 cu=u+vec2(c,0.);float cl=texture2D(t,cu).g*${Z.cl.toFixed(2)},sh=texture2D(t,cu+vec2(-.0022,.0016)).g*${Z.cl.toFixed(2)};cl=min(cl,1.);
 // ondas de choque: barren las nubes e iluminan alrededor
 vec3 li=vec3(0.),ad=vec3(0.);for(int i=0;i<${NI};i++){float g=T-im[i].w;if(g>14.||g<0.)continue;float S=is[i],ds=length(O-im[i].xyz)*${RAD}.,fr=S*(1.-exp(-g*.75))*3.4;
  cl*=1.-smoothstep(fr*1.02,fr*.72,ds)*exp(-g*.16)*.95;float rg=exp(-pow((ds-fr)/(.10*S+.07*fr),2.))*exp(-g*1.15);cl+=rg*.35;li+=vec3(1.,.56,.26)*exp(-ds/(S*2.4))*exp(-g*1.25)*2.5;ad+=vec3(1.,.72,.5)*rg*1.1+vec3(1.,.78,.5)*exp(-ds*ds/(S*S*1.1))*exp(-g*2.6)*3.4;}
 a*=1.-.5*sh*(1.-cl);vec3 col=a*max(0.,l)*2.+glow;col+=pow(max(0.,dot(N,normalize(s+V))),60.)*(1.-land)*(1.-cl)*vec3(.6,.5,.38)*day*${Z.lava ? 0 : 1}.;
 col+=a*li*1.4;
 // brasas y frentes de fuego
 float vein=smoothstep(.40,.62,n3*.55+n2*.45),core=smoothstep(.62,.30,n2*.6+n3*.4);col+=(vec3(3.4,.95,.16)*hot*hot*(.25+1.5*core)+vec3(1.25,.26,.04)*emb*emb*core*(.7+.3*sin(T*2.+n1*40.))*1.5)*mix(.25,1.,land);
 float n4=texture(nz,O*163.).r;col+=vec3(1.7,.92,.38)*${pop && !Z.gas ? 1 : 0}.*q.b*land*(1.-soot)*smoothstep(.10,-.10,l0)*(smoothstep(.54,.84,n4)*1.9+smoothstep(.5,.7,n3)*.35+.03);
 vec3 cc=vec3(.92,.94,1.)*(max(0.,l0)*1.05+.003)+li*.55+vec3(1.,.36,.08)*min(1.,hot+emb*.35)*.35;col=mix(col,cc,min(1.,cl)*.86);
 // humo que deriva desde lo quemado
 float sm=soot*smoothstep(.42,.70,texture(nz,O*6.+vec3(T*.004,0.,T*.002)).r*.6+texture(nz,O*17.-vec3(T*.006,0.,0.)).r*.4);col=mix(col,vec3(.10,.082,.072)*(max(0.,l0)*1.5+.008)+li*.22+vec3(.5,.12,.02)*emb*.22,sm*.72);
 col+=ad;
 float f=pow(clamp(1.-dot(N,V),0.,1.),3.);col=mix(col,${v(Z.air.map(x => x * 0.78))}*.95*day,f*.75*day);col+=vec3(.95,.34,.10)*exp(-pow((l0-.02)*11.,2.))*.07;gl_FragColor=vec4(col,1.);}`,
    }),
  );
  const at = new THREE.Mesh(
    new THREE.SphereGeometry(RAD * 1.035, 128, 80),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      uniforms: U,
      vertexShader: vs,
      fragmentShader: `uniform vec3 s;varying vec3 n,w;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float d=max(0.,-dot(N,V));float e=pow(smoothstep(0.,.27,d),2.6);float l=smoothstep(-.25,.45,dot(N,s));gl_FragColor=vec4((mix(vec3(1.,.34,.12),${v(Z.air)},smoothstep(.05,.5,l))*l*${type === 'yermo' ? '.35' : '1.5'}+vec3(.30,.09,.03)*.2)*e,1.);}`,
    }),
  );
  o.add(m, at);
  const q = [],
    tv = new THREE.Vector3();
  let ii = 0;
  const stamp = (d, s, T) => q.push([d, s, T]);
  return {
    obj: o,
    mesh: m,
    reset() {
      q.length = 0;
      for (const i of im) i.w = -99;
      m.rotation.set(0.5, 1.1, 0.1);
      wipe();
    },
    local: p => m.worldToLocal(tv.copy(p)).normalize().clone(),
    stamp,
    hit(p, s, T) {
      const d = this.local(p);
      im[ii].set(d.x, d.y, d.z, T);
      is[ii] = s;
      ii = (ii + 1) % NI;
      stamp(d, s, T);
      return d;
    },
    step(dt, T) {
      m.rotation.y += dt * 0.0022;
      U.c.value = T * 0.00015;
      U.T.value = T;
      if (q.length) {
        const l = q.splice(0, 8);
        for (let i = 0; i < 8; i++) {
          const e = l[i];
          if (e) {
            st.d.value[i].set(e[0].x, e[0].y, e[0].z, e[1]);
            st.m.value[i] = e[2];
          } else st.d.value[i].w = 0;
        }
        const ac = R.autoClear;
        R.autoClear = false;
        R.setRenderTarget(scar);
        R.render(sc, cam);
        R.setRenderTarget(null);
        R.autoClear = ac;
      }
    },
  };
}

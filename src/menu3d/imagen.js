// Salida de imagen barata: escena → rayos a un cuarto de resolución → resplandor en cascada → mezcla final en una sola pasada.
import * as THREE from 'three';
export function makeOut(R, scene, cam, U, { ms = 4, taps = 32, suave = false } = {}) {
  const H = { type: THREE.HalfFloatType, depthBuffer: false },
    rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: ms }),
    L = Array.from({ length: 6 }, () => new THREE.WebGLRenderTarget(4, 4, H)),
    rr = new THREE.WebGLRenderTarget(4, 4, H),
    rr2 = new THREE.WebGLRenderTarget(4, 4, H);
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)),
    sc = new THREE.Scene(),
    oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  q.frustumCulled = false;
  sc.add(q);
  const vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    M = (f, u, o = {}) =>
      new THREE.ShaderMaterial({
        vertexShader: vs,
        fragmentShader: f,
        uniforms: u,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        ...o,
      }),
    px = () => ({ value: new THREE.Vector2() }),
    tx = () => ({ value: null });
  const OK = 'vec3 ok(vec3 c){return any(isnan(c))||any(isinf(c))?vec3(0.):min(c,vec3(60.));}';
  const down = M(
    `uniform sampler2D t;uniform vec2 p;uniform float b;varying vec2 u;${OK}void main(){vec3 c=ok(texture2D(t,u).rgb)*4.;c+=ok(texture2D(t,u+p).rgb)+ok(texture2D(t,u-p).rgb)+ok(texture2D(t,u+vec2(p.x,-p.y)).rgb)+ok(texture2D(t,u+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(c/8.,1.);}`,
    { t: tx(), p: px(), b: { value: 0 } },
  );
  const up = M(
    'uniform sampler2D t;uniform vec2 p;uniform float k;varying vec2 u;void main(){vec3 c=(texture2D(t,u+vec2(p.x,0.)).rgb+texture2D(t,u-vec2(p.x,0.)).rgb+texture2D(t,u+vec2(0.,p.y)).rgb+texture2D(t,u-vec2(0.,p.y)).rgb)*2.+texture2D(t,u+p).rgb+texture2D(t,u-p).rgb+texture2D(t,u+vec2(p.x,-p.y)).rgb+texture2D(t,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(c/12.*k,1.);}',
    { t: tx(), p: px(), k: { value: 1 } },
    { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true },
  );
  const cut = M(
    'uniform sampler2D t;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb;float l=dot(c,vec3(.3,.59,.11));gl_FragColor=vec4(c*smoothstep(.85,1.5,l),1.);}',
    { t: tx() },
  );
  const rays = M(
    `uniform sampler2D t;uniform vec2 s;varying vec2 u;void main(){vec2 d=(s-u)*.97/${taps}.;vec2 bq=mod(floor(gl_FragCoord.xy),4.);float j=fract((bq.x*4.+bq.y*9.+mod(bq.x*bq.y,3.)*5.)/16.+.03);vec2 p=u+d*j;vec3 c=vec3(0.);float w=1.;for(int i=0;i<${taps};i++){vec3 q=min(texture2D(t,clamp(p,.001,.999)).rgb,vec3(4.));c+=q*smoothstep(.28,1.8,dot(q,vec3(.25,.35,.4)))*w*step(q.r,q.b*1.6+.2);w*=${Math.pow(0.965, 44 / taps).toFixed(4)};p+=d;}gl_FragColor=vec4(c/${taps}.,1.);}`,
    { t: tx(), s: U.s },
  );
  const fin = M(
    `uniform sampler2D t,b,r;uniform float k,g,T,wh,af;varying vec2 u;${OK}void main(){vec2 rp=5.2/vec2(textureSize(t,0));vec2 c=u-.5;float v=dot(c,c);vec2 o=c*v*.006;vec3 q=${
      suave
        ? `texture2D(t,u).rgb;{vec2 e=1./vec2(textureSize(t,0));vec3 L=vec3(.3,.59,.11);
#define S(x,y) min(texture2D(t,u+e*vec2(x,y)).rgb,vec3(4.))
vec3 a=S(-.5,-1.),b1=S(1.,-.5),d=S(.5,1.),f=S(-1.,.5);float m=dot(min(q,vec3(4.)),L),la=dot(a,L),lb=dot(b1,L),ld=dot(d,L),lf=dot(f,L);float mn=min(m,min(min(la,lb),min(ld,lf))),mx=max(m,max(max(la,lb),max(ld,lf)));float r1=(mx-mn)/(mx+.04);if(r1>.12){vec2 g1=vec2((la+lf)-(lb+ld),(la+lb)-(ld+lf));vec2 dr=vec2(-g1.y,g1.x);dr/=max(max(abs(dr.x),abs(dr.y)),1e-4);vec3 h=(S(dr.x*.9,dr.y*.9)+S(-dr.x*.9,-dr.y*.9))*.5,h2=(S(dr.x*2.2,dr.y*2.2)+S(-dr.x*2.2,-dr.y*2.2))*.5;q=mix(q,mix(h,h2,.15),smoothstep(.15,.5,r1)*af);}}`
        : 'vec3(texture2D(t,u-o).r,texture2D(t,u).g,texture2D(t,u+o).b);'
    }q=ok(q)+texture2D(b,u).rgb*g+(texture2D(r,u+rp).rgb+texture2D(r,u-rp).rgb+texture2D(r,u+rp*vec2(1.,-1.)).rgb+texture2D(r,u+rp*vec2(-1.,1.)).rgb)*.25*k*vec3(.86,.95,1.05);gl_FragColor=vec4(q,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 q=gl_FragColor.rgb;q*=1.-smoothstep(.14,.66,v)*.60;q=mix(q,q*q*(3.-2.*q),.30);q+=(fract(sin(dot(gl_FragCoord.xy+fract(T)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.026;gl_FragColor=vec4(mix(q,vec3(.93,.96,1.),wh),1.);}`,
    { t: tx(), b: tx(), r: tx(), k: U.k, g: { value: 0.3 }, T: U.T, wh: U.wh, af: { value: 0.62 } },
    { toneMapped: true },
  );
  const go = (m, to, clear = true) => {
    q.material = m;
    R.setRenderTarget(to);
    const a = R.autoClear;
    R.autoClear = clear;
    R.render(sc, oc);
    R.autoClear = a;
  };
  // ciudad fija: color y distancia guardados; el foco de la nave se suma encima
  const cap = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  cap.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  let F = null;
  const fondo = new THREE.ShaderMaterial({
    vertexShader: vs,
    depthTest: true,
    depthFunc: THREE.AlwaysDepth,
    depthWrite: true,
    toneMapped: false,
    uniforms: {
      t: tx(),
      z: tx(),
      iv: { value: new THREE.Matrix4() },
      sp: { value: new THREE.Vector3() },
      sd: { value: new THREE.Vector3() },
      si: { value: 0 },
    },
    fragmentShader:
      'uniform sampler2D t;uniform highp sampler2D z;uniform mat4 iv;uniform vec3 sp,sd;uniform float si;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb;float d=texture2D(z,u).r;vec4 w=iv*vec4(vec3(u,d)*2.-1.,1.);vec3 v=normalize(w.xyz/w.w-sp);float k=d<1.?smoothstep(.9915,.9965,dot(v,sd))*si:0.;gl_FragColor=vec4(c+(c*2.6+.012)*vec3(1.,.94,.82)*k,1.);gl_FragDepth=d;}',
  });
  return {
    rt,
    fin,
    cap,
    fija(o) {
      F = o;
      fin.uniforms.af.value = o ? 0.2 : 0.62;
    },
    captura() {
      cap.setSize(Math.round(rt.width * 1.5), Math.round(rt.height * 1.5));
      R.setRenderTarget(cap);
      R.clear();
      R.render(scene, cam);
      R.setRenderTarget(null);
    },
    size(w, h) {
      rt.setSize(w, h);
      L.forEach((l, i) => l.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
      for (const x of [rr, rr2]) x.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    },
    render() {
      if (F) {
        const v = F.q.map(o => o.visible);
        F.q.forEach(o => (o.visible = false));
        const f = fondo.uniforms;
        f.t.value = cap.texture;
        f.z.value = cap.depthTexture;
        f.iv.value.multiplyMatrices(F.cam.projectionMatrix, F.cam.matrixWorldInverse).invert();
        f.sp.value.copy(F.spot.position);
        f.sd.value.copy(F.spot.target.position).sub(F.spot.position).normalize();
        f.si.value = F.spot.intensity / 9;
        go(fondo, rt);
        R.autoClear = false;
        R.setRenderTarget(rt);
        R.render(scene, cam);
        R.autoClear = true;
        F.q.forEach((o, i) => (o.visible = v[i]));
      } else {
        R.setRenderTarget(rt);
        R.render(scene, cam);
      }
      const D = (a, b) => {
        down.uniforms.t.value = a.texture;
        down.uniforms.p.value.set(1 / a.width, 1 / a.height);
        go(down, b);
      };
      D(rt, L[0]);
      D(L[0], rr2);
      rays.uniforms.t.value = rr2.texture;
      go(rays, rr);
      cut.uniforms.t.value = rr2.texture;
      go(cut, L[1]);
      for (let i = 1; i < 5; i++) D(L[i], L[i + 1]);
      for (let i = 5; i > 1; i--) {
        up.uniforms.t.value = L[i].texture;
        up.uniforms.p.value.set(1 / L[i].width, 1 / L[i].height);
        go(up, L[i - 1], false);
      }
      fin.uniforms.t.value = rt.texture;
      fin.uniforms.b.value = L[1].texture;
      down.uniforms.t.value = rr.texture;
      down.uniforms.p.value.set(1.5 / rr.width, 1.5 / rr.height);
      go(down, rr2);
      fin.uniforms.r.value = rr2.texture;
      go(fin, null);
    },
  };
}

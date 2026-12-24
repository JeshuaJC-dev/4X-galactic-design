// Fondo generado: cielo, planeta y texturas del casco. No usa ninguna imagen.
import * as THREE from 'three';
export const SUN = new THREE.Vector3(-0.62, 0.62, 0.48).normalize();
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
export const SKY = `vec3 d=dir(u);float a=fb(d*2.4+fb(d*3.4,6)*1.9,8),b=fb(d*2.4+vec3(7.)+a,7),band=exp(-pow((d.y*.85+d.x*.42+.12)*2.6,2.));
 float du=smoothstep(.42,.75,fb(d*5.+b,7));vec3 c=vec3(.0030,.0055,.0105);c+=vec3(.020,.050,.085)*pow(a,2.2)*(.35+band*1.9);c+=vec3(.075,.030,.105)*pow(b,3.4)*band*2.4;c+=vec3(.11,.055,.025)*pow(max(0.,b*a*2.2-.42),2.)*band*3.;c*=(1.-.75*du*band)*.5;gl_FragColor=vec4(c,1.);`;
export function makeSky(R, neb) {
  const g = new THREE.Group();
  neb ??= bake(R, 2048, 1024, SKY, THREE.HalfFloatType);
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

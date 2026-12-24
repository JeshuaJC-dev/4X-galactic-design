// Averigua qué piezas llegan a verse desde todas las posiciones de la cámara y lo guarda en visibles.json.
// Uso, con el servidor local en marcha y tras cambiar la colocación de piezas: node src/menu3d/visibles.cjs && bash src/menu3d/construir.sh && python build.py
const { chromium } = require('../../tests/node_modules/playwright-core'),
  fs = require('fs'),
  path = require('path');
(async () => {
  const b = await chromium.launch({
      channel: 'msedge',
      headless: false,
      args: ['--use-angle=d3d11', '--force_high_performance_gpu', '--ignore-gpu-blocklist', '--window-position=-2400,0'],
    }),
    p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await p.goto('http://localhost:8123/?todo&menu=alta');
  await p.waitForFunction('window.M3&&M3.ok');
  const r = await p.evaluate(async () => {
    M3.stop = 1;
    const { THREE: T, R, scene, cam, SU, np } = M3,
      g = scene.children.find(o => o.type === 'Group' && o.children.length > 10),
      W = 1600,
      H = 900,
      rt = new T.WebGLRenderTarget(W, H),
      px = new Uint8Array(W * H * 4),
      N = new Uint32Array(np),
      E = new Uint32Array(np);
    const vs = `attribute vec4 iS,iP;uniform float T,gm;varying float v;uniform float fr[${SU.fr.value.length}],fz[${SU.fr.value.length}];uniform vec2 fo[${SU.fr.value.length}];flat varying int id;uniform highp isampler2D ids;
 void main(){vec3 p=position;if(iP.y>=0.)p.y-=gm*1.15;vec4 w=instanceMatrix*vec4(p,1.);if(iP.x>-.5){int i=int(iP.x+.5);float c=cos(fr[i]),s=sin(fr[i]);w.xyz=vec3(vec2(c*w.x-s*w.y,s*w.x+c*w.y)+fo[i],w.z);}id=texelFetch(ids,ivec2(gl_InstanceID%256,gl_InstanceID/256),0).r;gl_Position=projectionMatrix*viewMatrix*w;}`;
    const U = { ...SU, gm: { value: 0 } };
    for (const m of g.children) {
      const l = m.userData.ids,
        h = Math.ceil(l.length / 256),
        d = new Int32Array(256 * h);
      l.forEach((x, i) => (d[i] = x + 1));
      const t = new T.DataTexture(d, 256, h, T.RedIntegerFormat, T.IntType);
      t.internalFormat = 'R32I';
      t.needsUpdate = true;
      m.material = new T.ShaderMaterial({
        vertexShader: vs,
        uniforms: { ...U, ids: { value: t } },
        fragmentShader: 'flat varying int id;void main(){gl_FragColor=vec4(float(id&255),float(id>>8&255),float(id>>16),255.)/255.;}',
        toneMapped: false,
        blending: T.NoBlending,
      });
    }
    const no = new T.MeshBasicMaterial({ color: 0, toneMapped: false, blending: T.NoBlending });
    for (const o of scene.children) if (o !== g) o.visible = false;
    M3.moon.visible = true;
    const moon = M3.moon.material;
    M3.moon.material = no;
    R.shadowMap.autoUpdate = false;
    scene.background = null;
    R.setClearColor(0, 1);
    const foto = A => {
        R.setRenderTarget(rt);
        R.clear();
        R.render(scene, cam);
        R.readRenderTargetPixels(rt, 0, 0, W, H, px);
        for (let i = 0; i < px.length; i += 4) {
          const k = px[i] | (px[i + 1] << 8) | (px[i + 2] << 16);
          if (k && k <= np) A[k - 1]++;
        }
      },
      giro = a => {
        for (let k = 0; k < SU.fr.value.length; k++) SU.fr.value[k] = a * (k % 2 ? 1 : -1);
      };
    const pon = (x, y, up, asp, i = 1) => {
      const C = M3.CP,
        L = M3.LK;
      cam.aspect = asp;
      cam.setViewOffset(1600, 900, -160, 0, 1600, 900);
      cam.updateProjectionMatrix();
      cam.position.set(C.x + x * 10, C.y - y * 6.6 - (1 - i) * 12, C.z + (1 - i) * 9);
      cam.up.set(Math.sin(up), Math.cos(up), 0);
      cam.lookAt(L.x + x * 3, L.y - (1 - i) * 10, L.z);
      cam.updateMatrixWorld();
    };
    let n = 0;
    for (let a = 0; a < 8; a++)
      for (const [x, y] of [
        [0, 0],
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        for (const asp of [1.5, 2.4, 3.6]) {
          giro(((a + (n % 3) * 0.33) * Math.PI) / 4);
          U.gm.value = n % 3 === 2 ? 1 : 0;
          pon(x, y, x * 0.02, asp);
          foto(N);
          n++;
        }
    for (let i = 0; i <= 1; i += 0.1)
      for (const asp of [1.5, 2.4, 3.6])
        for (const q of [0, 1]) {
          U.gm.value = q;
          pon(0, 0, 0, asp, i);
          foto(N);
        }
    // entrada: el mismo recorrido que hace la cámara
    for (const m of [0, 1, 2, 3]) {
      M3.sale();
      M3.UT && 0;
      M3.entra();
      for (let i = 0; i < 56; i++) {
        M3.step(0.1);
        giro(((m * 2 + i * 0.13) * Math.PI) / 4);
        U.gm.value = i % 4 === 3 ? 1 : 0;
        M3.ver(1);
        foto(E);
      }
    }
    const o = new Uint8Array(Math.ceil(np / 4));
    let c = [0, 0, 0];
    for (let i = 0; i < np; i++) {
      const v = N[i] > 5 ? 2 : E[i] > 40 ? 1 : 0;
      c[v]++;
      o[i >> 2] |= v << ((i & 3) * 2);
    }
    let s = '';
    for (const x of o) s += String.fromCharCode(x);
    return { n: np, v: btoa(s), c };
  });
  console.log('nunca se ven', r.c[0], '· solo al entrar', r.c[1], '· en el menú', r.c[2]);
  delete r.c;
  fs.writeFileSync(path.join(__dirname, 'visibles.json'), JSON.stringify(r));
  await b.close();
})();

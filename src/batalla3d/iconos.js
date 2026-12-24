// Fotografía las naves con los materiales del visor: iconos del mapa (vista cenital) y catálogo. Se compila y usa con iconos.cjs, no va en el juego.
import * as THREE from 'three';
import { hullMaps } from './espacio.js';
import { noise3D } from './efectos.js';
import { models, makeMats, SPM } from './naves.js';
window.FOTO = async function (sp, cls, { w = 256, h = 256, top = true, color = '#ffffff', o = 1, pad = 1.06 } = {}) {
  const cv = document.createElement('canvas'),
    R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setSize(w, h, false);
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.setClearColor(0, 0);
  const MO = await models(SPM[sp] ? [sp] : []),
    M = MO[sp + '_' + cls],
    sc = new THREE.Scene(),
    c = new THREE.Color(color),
    mat = makeMats({ [o]: { c, acc: c.clone().multiplyScalar(0.45) } }, hullMaps(R, 0), noise3D(32)),
    g = new THREE.Group(),
    b = new THREE.Box3();
  for (const [mt, q] of M.g) {
    const n = q.attributes.position.count,
      z = q.clone();
    z.setAttribute(
      'fx',
      new THREE.BufferAttribute(
        new Float32Array(n * 4).map((_, i) => (i % 4 === 2 ? 1 : 0)),
        4,
      ),
    );
    b.union(q.boundingBox);
    g.add(new THREE.Mesh(z, mat(mt, o, sp)));
  }
  const ct = b.getCenter(new THREE.Vector3()),
    s = b.getSize(new THREE.Vector3());
  g.position.copy(ct).negate();
  sc.add(g);
  const e = new THREE.Scene();
  e.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(50, 24, 16),
      new THREE.MeshBasicMaterial({ color: top ? '#3a4452' : '#101826', side: THREE.BackSide }),
    ),
  );
  const bl = (c, k, s, x, y, z) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(s, 20, 14),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }),
    );
    m.position.set(x, y, z);
    e.add(m);
  };
  bl('#fff0d8', 22, 6, -24, 26, 18);
  bl('#6f9fd0', 1.4, 18, 30, -14, -24);
  const pm = new THREE.PMREMGenerator(R);
  sc.environment = pm.fromScene(e, 0.03).texture;
  sc.environmentIntensity = top ? 1 : 0.8;
  const l = new THREE.DirectionalLight('#ffeedd', top ? 3 : 4);
  l.position.set(-0.5, 0.8, 0.6);
  sc.add(l, new THREE.HemisphereLight('#a0b4d0', '#403020', top ? 1 : 0.5));
  let cam;
  if (top) {
    const k = (Math.max(s.x / w, s.z / h) * pad) / 2;
    cam = new THREE.OrthographicCamera(-w * k, w * k, h * k, -h * k, 0.1, 100);
    cam.position.set(0, 50, 0);
    cam.up.set(0, 0, -1);
  } else {
    cam = new THREE.PerspectiveCamera(24, w / h, 0.1, 400);
    const r = Math.max(s.x * 0.62, ((s.z * 0.62 * w) / h) * 0.6, ((s.y * w) / h) * 0.5);
    cam.position
      .set(0.5, 0.42, 0.78)
      .normalize()
      .multiplyScalar((r / Math.tan((12 * Math.PI) / 180) / (w / h)) * 1.12);
  }
  cam.lookAt(0, 0, 0);
  R.render(sc, cam);
  const u = cv.toDataURL('image/png');
  R.dispose();
  R.forceContextLoss();
  return u;
};

// Abre un paquete de modelos hecho con empacar.cjs: geometrías por material (g), motores (e) y armas (w) de cada modelo.
import * as THREE from 'three';
const vec = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export async function desempacar(z) {
  const D = new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),
    hl = new DataView(D.buffer).getUint32(0, true),
    H = JSON.parse(new TextDecoder().decode(D.subarray(4, 4 + hl)));
  let o = 4 + hl;
  const rd = (n, by, bits) => {
    const r = new Int32Array(n);
    let l = 0;
    const m = bits === 32 ? -1 : (1 << bits) - 1;
    for (let i = 0; i < n; i++) {
      let z = 0;
      for (let k = 0; k < by; k++) z |= D[o + k * n + i] << (8 * k);
      l = (l + ((z >>> 1) ^ -(z & 1))) & m;
      r[i] = l;
    }
    o += n * by;
    return r;
  };
  const M = {};
  for (const n in H.m) {
    const m = H.m[n],
      [lo, k, ul, uk] = m.b;
    M[n] = {
      g: m.p.map(([mt, nv, ni]) => {
        const p = new Float32Array(nv * 3),
          q = new Int8Array(nv * 4),
          u = new Float32Array(nv * 2),
          c = new Uint8Array(nv * 3);
        for (let a = 0; a < 3; a++) {
          const r = rd(nv, 2, 16);
          for (let i = 0; i < nv; i++) p[i * 3 + a] = lo + (r[i] / 65535) * k;
        }
        for (let a = 0; a < 3; a++) {
          const r = rd(nv, 1, 8);
          for (let i = 0; i < nv; i++) q[i * 4 + a] = r[i] - 127;
        }
        for (let a = 0; a < 2; a++) {
          const r = rd(nv, 2, 16);
          for (let i = 0; i < nv; i++) u[i * 2 + a] = ul + (r[i] / 65535) * uk;
        }
        {
          const r = rd(nv, 1, 8);
          for (let i = 0; i < nv; i++) c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = r[i];
        }
        const ix = rd(ni, 3, 32),
          g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(p, 3));
        g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(q, 4), 3, 0, true));
        g.setAttribute('uv', new THREE.BufferAttribute(u, 2));
        g.setAttribute('color', new THREE.BufferAttribute(c, 3, true));
        g.setIndex(new THREE.BufferAttribute(nv < 65536 ? Uint16Array.from(ix) : Uint32Array.from(ix), 1));
        g.computeBoundingBox();
        return [mt, g];
      }),
      e: [],
      w: [],
    };
  }
  for (const [n, x, y, z, s] of H.k) {
    const a = n.match(/^([eg])_(\w+)_\d+$/),
      t = a && M[a[2]];
    if (t) (a[1] === 'e' ? t.e : t.w).push({ p: vec(x, y, z), r: s });
  }
  return M;
}

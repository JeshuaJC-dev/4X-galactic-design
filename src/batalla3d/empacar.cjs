// Convierte naves.glb en naves.bin: posiciones de 16 bits, diferencias entre vértices y gzip. Uso: node empacar.cjs entrada.glb salida.bin, o entrada.glb salida.js clave para una especie
const fs = require('fs'),
  zlib = require('zlib'),
  b = fs.readFileSync(process.argv[2]),
  jl = b.readUInt32LE(12),
  J = JSON.parse(b.subarray(20, 20 + jl)),
  B = b.subarray(28 + jl);
const get = i => {
  const a = J.accessors[i],
    v = J.bufferViews[a.bufferView],
    n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type],
    [r, s, k] = {
      5126: ['readFloatLE', 4, 1],
      5123: ['readUInt16LE', 2, a.normalized ? 65535 : 1],
      5125: ['readUInt32LE', 4, 1],
      5121: ['readUInt8', 1, a.normalized ? 255 : 1],
    }[a.componentType],
    st = v.byteStride || n * s,
    o = (v.byteOffset || 0) + (a.byteOffset || 0),
    q = Array.from({ length: n }, () => new Float64Array(a.count));
  for (let e = 0; e < a.count; e++) for (let c = 0; c < n; c++) q[c][e] = B[r](o + e * st + c * s) / k;
  return q;
};
const H = { m: {}, k: [] },
  out = [];
const planes = (a, n) => {
  const p = Array.from({ length: n }, () => Buffer.alloc(a.length));
  for (let i = 0; i < a.length; i++) for (let j = 0; j < n; j++) p[j][i] = (a[i] >>> (8 * j)) & 255;
  out.push(...p);
};
const delta = (a, bits) => {
  const m = bits === 32 ? -1 : (1 << bits) - 1,
    r = new Uint32Array(a.length);
  let l = 0;
  for (let i = 0; i < a.length; i++) {
    let d = (a[i] - l) & m;
    if (bits < 32 && d > m >> 1) d -= m + 1;
    r[i] = (((d << 1) ^ (d >> 31)) >>> 0) & (bits === 32 ? -1 : (1 << bits) - 1);
    l = a[i];
  }
  return r;
};
const quant = (c, lo, k, mx) => Uint32Array.from(c, x => Math.max(0, Math.min(mx, Math.round(((x - lo) / k) * mx))));
for (const n of J.nodes) {
  if (n.mesh == null) {
    H.k.push([n.name, ...(n.translation || [0, 0, 0]).map(x => +x.toFixed(3)), +(n.scale ? n.scale[0] : 1).toFixed(3)]);
    continue;
  }
  const P = J.meshes[n.mesh].primitives.map(p => ({
    m: J.materials[p.material].name,
    p: get(p.attributes.POSITION),
    n: get(p.attributes.NORMAL),
    u: get(p.attributes.TEXCOORD_0),
    c: get(p.attributes.COLOR_0)[0],
    i: get(p.indices)[0],
  }));
  let lo = 1e9,
    hi = -1e9,
    ul = 1e9,
    uh = -1e9;
  for (const p of P) {
    for (const c of p.p)
      for (const x of c) {
        lo = Math.min(lo, x);
        hi = Math.max(hi, x);
      }
    for (const c of p.u)
      for (const x of c) {
        ul = Math.min(ul, x);
        uh = Math.max(uh, x);
      }
  }
  H.m[n.name] = { b: [lo, hi - lo, ul, uh - ul], p: P.map(p => [p.m, p.c.length, p.i.length]) };
  for (const p of P) {
    for (const c of p.p) planes(delta(quant(c, lo, hi - lo, 65535), 16), 2);
    for (const c of p.n) planes(delta(quant(c, -1, 2, 254), 8), 1);
    for (const c of p.u) planes(delta(quant(c, ul, uh - ul, 65535), 16), 2);
    planes(delta(quant(p.c, 0, 1, 255), 8), 1);
    planes(delta(Uint32Array.from(p.i), 32), 3);
  }
}
const h = Buffer.from(JSON.stringify(H)),
  l = Buffer.alloc(4);
l.writeUInt32LE(h.length);
const z = zlib.gzipSync(Buffer.concat([l, h, ...out]), { level: 9 });
fs.writeFileSync(
  process.argv[3],
  process.argv[4] ? `(window.BAT3D_N=window.BAT3D_N||{}).${process.argv[4]}="${z.toString('base64')}";\n` : z,
);
console.log(process.argv[3], (z.length / 1e6).toFixed(2), 'MB');

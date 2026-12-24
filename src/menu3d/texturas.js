// Texturas generadas: la piel de la máquina (relieve, hueco y luces) y el alfabeto de símbolos.
import * as THREE from 'three';
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export async function piel(S = 2048, an = 8, rel = () => {}) {
  const r = rng(4711),
    mk = () => {
      const c = document.createElement('canvas');
      c.width = c.height = S;
      return [c, c.getContext('2d', { willReadFrequently: true })];
    },
    [h, H] = mk(),
    [w, L] = mk(),
    g = v => `rgb(${v | 0},${v | 0},${v | 0})`;
  H.fillStyle = g(60);
  H.fillRect(0, 0, S, S);
  L.fillStyle = '#000';
  L.fillRect(0, 0, S, S);
  const box = (x, y, a, b, d, z) => {
    if (d > 0 && Math.max(a, b) > 26) {
      const f = 0.22 + r() * 0.56,
        z2 = z + (r() - 0.5) * (d > 5 ? 70 : 44);
      if (a > b * (0.7 + r() * 0.6)) {
        box(x, y, a * f, b, d - 1, z2);
        box(x + a * f, y, a * (1 - f), b, d - 1, z + (r() - 0.5) * 40);
      } else {
        box(x, y, a, b * f, d - 1, z2);
        box(x, y + b * f, a, b * (1 - f), d - 1, z + (r() - 0.5) * 40);
      }
      return;
    }
    const v = Math.max(20, Math.min(235, z)),
      q = r();
    H.fillStyle = g(v);
    H.fillRect(x + 1.5, y + 1.5, a - 3, b - 3);
    if (a < 9 || b < 9) return;
    if (q < 0.2) {
      const n = (3 + r() * 7) | 0;
      H.fillStyle = g(v - 46);
      for (let i = 0; i < n; i++)
        a > b
          ? H.fillRect(x + (a * (i + 0.25)) / n, y + b * 0.18, (a / n) * 0.5, b * 0.64)
          : H.fillRect(x + a * 0.18, y + (b * (i + 0.25)) / n, a * 0.64, (b / n) * 0.5);
    } else if (q < 0.36) {
      H.fillStyle = g(v + 30);
      H.fillRect(x + a * 0.2, y + b * 0.2, a * 0.6, b * 0.6);
      H.fillStyle = g(v - 24);
      H.fillRect(x + a * 0.32, y + b * 0.32, a * 0.36, b * 0.36);
    } else if (q < 0.46) {
      H.fillStyle = g(v + 44);
      for (let i = 0; i < 3; i++)
        a > b ? H.fillRect(x + 3, y + b * (0.2 + i * 0.26), a - 6, b * 0.1) : H.fillRect(x + a * (0.2 + i * 0.26), y + 3, a * 0.1, b - 6);
    } else if (q < 0.54) {
      const R = Math.min(a, b) * 0.34;
      H.fillStyle = g(v + 36);
      H.beginPath();
      H.arc(x + a / 2, y + b / 2, R, 0, 7);
      H.fill();
      H.fillStyle = g(v - 30);
      H.beginPath();
      H.arc(x + a / 2, y + b / 2, R * 0.6, 0, 7);
      H.fill();
    }
    if (r() < 0.1) {
      const n = (2 + r() * 9) | 0,
        c = 100 + r() * 155;
      L.fillStyle = g(c);
      for (let i = 0; i < n; i++)
        if (r() < 0.6)
          a > b
            ? L.fillRect(x + 4 + (i * (a - 8)) / n, y + b * 0.45, 2.4, 2.4)
            : L.fillRect(x + a * 0.45, y + 4 + (i * (b - 8)) / n, 2.4, 2.4);
    }
  };
  box(0, 0, S, S, 11, 118);
  await rel();
  const bl = mk();
  bl[1].filter = 'blur(9px)';
  bl[1].drawImage(h, 0, 0);
  const A = H.getImageData(0, 0, S, S).data,
    B = bl[1].getImageData(0, 0, S, S).data,
    W = L.getImageData(0, 0, S, S).data,
    D = new Uint8Array(S * S * 4),
    m = S - 1;
  await rel();
  for (let y = 0, i = 0; y < S; y++) {
    if (!(y & 255)) await rel();
    const u = ((y - 1) & m) * S,
      d = ((y + 1) & m) * S,
      c = y * S;
    for (let x = 0; x < S; x++, i += 4) {
      const l = (x - 1) & m,
        e = (x + 1) & m;
      D[i] = Math.max(0, Math.min(255, 128 + (A[(c + l) * 4] - A[(c + e) * 4]) * 1.5));
      D[i + 1] = Math.max(0, Math.min(255, 128 + (A[(u + x) * 4] - A[(d + x) * 4]) * 1.5));
      D[i + 2] = Math.max(0, Math.min(255, 150 + (A[i] - B[i]) * 1.9 + (A[i] - 118) * 0.3));
      D[i + 3] = W[i];
    }
  }
  const t = new THREE.DataTexture(D, S, S);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = an;
  t.needsUpdate = true;
  return t;
}
// 64 símbolos propios, simétricos, hechos con un juego corto de trazos: núcleo, coronas, brazos y marcas
export function simbolos() {
  const N = 8,
    K = 256,
    mk = () => {
      const c = document.createElement('canvas');
      c.width = c.height = N * K;
      return [c, c.getContext('2d')];
    },
    [a, A] = mk(),
    r = rng(90210),
    pick = l => l[(r() * l.length) | 0];
  A.fillStyle = '#000';
  A.fillRect(0, 0, N * K, N * K);
  A.strokeStyle = A.fillStyle = '#fff';
  A.lineCap = 'square';
  A.lineJoin = 'miter';
  for (let i = 0; i < 64; i++) {
    A.save();
    A.translate(((i % N) + 0.5) * K, (((i / N) | 0) + 0.5) * K);
    const T = 13,
      t = 5,
      ln = (...p) => {
        A.beginPath();
        A.moveTo(p[0], p[1]);
        for (let j = 2; j < p.length; j += 2) A.lineTo(p[j], p[j + 1]);
        A.stroke();
      },
      mir = f => {
        f();
        A.save();
        A.scale(-1, 1);
        f();
        A.restore();
      },
      arc = (R, a0, a1, w) => {
        A.lineWidth = w;
        A.beginPath();
        A.arc(0, 0, R, a0, a1);
        A.stroke();
      },
      dot = (x, y, s) => {
        A.beginPath();
        A.moveTo(x, y - s);
        A.lineTo(x + s, y);
        A.lineTo(x, y + s);
        A.lineTo(x - s, y);
        A.fill();
      };
    A.lineWidth = T;
    const n = i % 6;
    if (n === 0) {
      A.strokeRect(-26, -26, 52, 52);
      dot(0, 0, 11);
    } else if (n === 1) {
      arc(30, 0, 7, T);
      dot(0, 0, 12);
    } else if (n === 2) {
      ln(0, -44, 38, 0, 0, 44, -38, 0, 0, -44);
      A.lineWidth = t;
      ln(-14, 0, 14, 0);
    } else if (n === 3) {
      ln(0, -58, 0, 58);
      dot(0, 0, 24);
    } else if (n === 4) {
      arc(34, 0.6, 2.54, T);
      arc(34, 3.74, 5.68, T);
      dot(0, 0, 13);
    } else {
      ln(-34, -22, 0, 22, 34, -22);
      dot(0, -26, 11);
    }
    A.lineWidth = T;
    const u = pick([0, 1, 2, 3, 4]);
    if (u === 0) mir(() => ln(0, -84, 58, -84, 58, -46));
    else if (u === 1) {
      arc(72, 3.9, 5.52, T);
      dot(0, -96, 8);
    } else if (u === 2)
      mir(() => {
        ln(18, -64, 52, -98);
        dot(66, -58, 8);
      });
    else if (u === 3) {
      ln(-62, -78, 62, -78);
      A.lineWidth = t;
      ln(-40, -96, 40, -96);
    } else mir(() => ln(0, -98, 46, -60, 82, -60));
    A.lineWidth = T;
    const b = pick([0, 1, 2, 3, 4]);
    if (b === 0) mir(() => ln(0, 84, 40, 84, 78, 46));
    else if (b === 1) {
      arc(72, 0.76, 2.38, T);
      A.lineWidth = t;
      arc(92, 1.1, 2.04, t);
    } else if (b === 2)
      mir(() => {
        ln(24, 62, 24, 100);
        dot(58, 76, 9);
      });
    else if (b === 3) {
      ln(-70, 70, 70, 70);
      dot(0, 94, 9);
    } else mir(() => ln(66, 56, 66, 92, 14, 92));
    const s = pick([0, 1, 2, 3]);
    A.lineWidth = T;
    if (s === 0) mir(() => ln(88, -30, 88, 30));
    else if (s === 1)
      mir(() => {
        dot(76, 0, 11);
        A.lineWidth = t;
        ln(98, -26, 98, 26);
      });
    else if (s === 2)
      mir(() => {
        ln(58, 0, 98, 0);
        A.lineWidth = t;
        ln(98, -18, 98, 18);
      });
    A.restore();
  }
  const [c, C] = mk();
  C.filter = 'blur(15px)';
  C.drawImage(a, 0, 0);
  const p = A.getImageData(0, 0, N * K, N * K),
    q = C.getImageData(0, 0, N * K, N * K).data;
  for (let i = 0; i < p.data.length; i += 4) {
    p.data[i + 1] = q[i];
    p.data[i + 2] = 0;
  }
  A.putImageData(p, 0, 0);
  const x = new THREE.CanvasTexture(a);
  x.anisotropy = 8;
  x.generateMipmaps = true;
  x.minFilter = THREE.LinearMipmapLinearFilter;
  return x;
}

/* ---------- caras de los líderes: el retrato de siempre, deformado en vivo ----------
 FACE.draw(cv,raza,ánimo,op) pinta el retrato en un lienzo 2D con su gesto. Todo sale de la imagen de la especie: un sombreador mueve cejas, párpados
 y boca alrededor de los puntos de FMARK y tiñe la luz. Sin WebGL se ve la imagen original con el tinte del ánimo.
 FMARK (en % del lado de la imagen, en el orden de RACES): e ojos [x,y,medio ancho,medio alto]×2, b cejas [interior x,y,exterior x,y]×2, m comisuras [x,y,x,y]; q boca que no se abre */
const FMARK = [
  { e: [38.5, 33, 3.6, 1.4, 51, 32.4, 3.8, 1.4], b: [43.5, 30, 35, 30.2, 46.3, 29.8, 55.5, 29.5], m: [39.3, 46.8, 50.6, 46.6] },
  { e: [49, 34, 3.6, 1.9, 64, 34.3, 2.8, 1.7], b: [54, 32, 44, 28.5, 60.5, 32, 66.5, 29.5], m: [50.3, 47.8, 62.7, 47.3] },
  { e: [32.5, 43, 3, 4.2, 52.5, 42, 6, 4.8], b: [37, 39, 30, 36.5, 46, 41, 60, 36], m: [37, 58.4, 49, 58.4] },
  { e: [51, 33, 3.9, 1.9, 65.5, 34, 2.8, 1.6], b: [56, 30, 46, 29.5, 63, 31, 69, 29.5], m: [53, 47.7, 62.8, 48.2] },
  { e: [36, 37.3, 3.2, 1.6, 49, 37.3, 3.7, 1.7], b: [40, 34.5, 32.5, 33.5, 44, 34.5, 54.5, 33], m: [37.8, 52.3, 48, 52.3] },
  { e: [41.5, 37.7, 3.4, 1.4, 58.5, 37.7, 3.4, 1.4], b: [46.5, 35.5, 36, 34.5, 53.5, 35.5, 64, 34.5], m: [43.5, 55.6, 56.5, 55.6] },
  { e: [50, 33, 3.4, 1.3, 62, 33.2, 3, 1.2], b: [55, 30.8, 45.5, 30.2, 59, 30.8, 66, 30.5], m: [51, 46.5, 60.5, 46.5] },
  { e: [49.5, 35, 3.9, 2.3, 66.5, 35.5, 2.8, 2.1], b: [55.5, 32.5, 44, 29.5, 63.5, 33, 70, 30.5], m: [52.5, 50.6, 64.3, 50.8] },
  { e: [41.5, 42.8, 3.7, 1.6, 58.5, 42.8, 3.7, 1.6], b: [47, 42, 36, 38.5, 53, 42, 64, 38.5], m: [44, 57, 56, 57], q: 1 },
  { e: [40.5, 43, 4.2, 2.2, 59.3, 43, 4.2, 2.2], b: [46.5, 41, 34, 38.5, 53.5, 41, 66, 38.5], m: [44, 60.8, 56.2, 60.8] },
  { e: [37.3, 37, 3.3, 1.3, 51, 36.6, 3.6, 1.3], b: [42.5, 33.8, 33, 33.5, 46.5, 33.5, 56.5, 33], m: [38.3, 53.7, 50, 53.7] },
  { e: [47.5, 42.5, 3.8, 2, 64.5, 42.8, 3, 1.8], b: [52.5, 39.5, 43, 38.5, 60.5, 39.5, 68, 39], m: [49.3, 57.5, 62, 58] },
];
/* gestos: bi/bo mueven la ceja por dentro y por fuera (+ baja), mx/my las comisuras (− sube), lid los párpados (1 normal, menos entorna, más abre),
   hd cabeza [x,y,giro], luz [r,g,b,fuerza], sat, lum y ojo (brillo de la mirada) */
const FPOSE = {
  sereno: { bi: 0, bo: 0, mx: 0, my: 0, lid: 1, hd: [0, 0, 0], luz: [0.45, 0.75, 1, 0.12], sat: 1, lum: 1, ojo: 0 },
  feliz: {
    bi: -0.55,
    bo: -0.75,
    mx: 0.55,
    my: -1.5,
    lid: 0.86,
    hd: [0, -0.2, 0.012],
    luz: [1, 0.8, 0.45, 0.42],
    sat: 1.12,
    lum: 1.12,
    ojo: 0.1,
  },
  frio: { bi: 0.35, bo: -0.25, mx: -0.2, my: 0.55, lid: 0.66, hd: [0, -0.4, -0.01], luz: [0.35, 0.6, 1, 0.5], sat: 0.62, lum: 0.9, ojo: 0 },
  furia: { bi: 1.75, bo: -0.6, mx: 0.25, my: 1.15, lid: 0.8, hd: [0, 0.7, 0], luz: [1, 0.2, 0.1, 0.85], sat: 1.1, lum: 0.95, ojo: 0.8 },
  altivo: {
    bi: 0.3,
    bo: -1.3,
    mx: 0.35,
    my: -0.75,
    lid: 0.6,
    hd: [0, -1.1, -0.03],
    luz: [0.85, 0.5, 1, 0.4],
    sat: 1.02,
    lum: 1.02,
    ojo: 0.25,
  },
  hundido: {
    bi: -1.5,
    bo: 0.85,
    mx: -0.35,
    my: 1.35,
    lid: 0.6,
    hd: [0, 1.7, 0.035],
    luz: [0.4, 0.5, 0.65, 0.3],
    sat: 0.5,
    lum: 0.84,
    ojo: 0,
  },
};
const FACE = (() => {
  let gl = null,
    cv = null,
    pr = null,
    U = {},
    bad = false;
  const TX = {},
    ST = {},
    CA = {};
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec4 E0,E1,B0,B1,M,L;uniform vec4 P;uniform vec3 H,Q;uniform float lid,op,ojo,tm,rui;
 vec2 bump(vec2 p,vec2 c,vec2 d,float r){vec2 q=p-c;return d*exp(-dot(q,q)/(r*r));}
 vec2 eye(vec2 p,vec4 e,float k){vec2 c=vec2(e.x,e.y+e.w*.35);float R=e.w*2.5,dy=p.y-c.y,n=abs(dy)/R,w=1.-smoothstep(.75,1.45,abs(p.x-c.x)/e.z);
  if(n<1.&&w>0.)p.y=c.y+sign(dy)*R*pow(max(n,.0001),mix(1.,k,w));return p;}
 void main(){vec2 p=v;
  // la cabeza se mueve entera y los hombros apenas
  float hw=1.-smoothstep(.5,.86,p.y);vec2 c=vec2(.5,.62),q=p-c;float s=sin(H.z*hw),k=cos(H.z*hw);p=c+vec2(q.x*k+q.y*s,q.y*k-q.x*s)-H.xy*hw;
  p-=bump(p,B0.xy,vec2(0.,P.x),.036)+bump(p,B0.zw,vec2(0.,P.y),.044)+bump(p,B1.xy,vec2(0.,P.x),.036)+bump(p,B1.zw,vec2(0.,P.y),.044);
  p-=bump(p,M.xy,vec2(-P.z,P.w),.034)+bump(p,M.zw,vec2(P.z,P.w),.034);
  p=eye(eye(p,E0,lid),E1,lid);
  // boca: el labio de abajo y la barbilla bajan, y el hueco queda oscuro
  float u=(p.x-M.x)/(M.z-M.x),ins=0.;
  if(op>.001&&u>.02&&u<.98){float g=op*pow(sin(3.14159*u),.8),dy=p.y-mix(M.y,M.w,u);
   if(dy>0.){if(dy<g){ins=smoothstep(0.,.0035,dy)*smoothstep(0.,.0035,g-dy);p.y-=dy;}else p.y-=g*(1.-smoothstep(0.,.13,dy-g));}}
  vec3 o=texture2D(t,clamp(p,.002,.998)).rgb;
  o=mix(o,o*vec3(.16,.09,.1),ins);
  float l=dot(o,vec3(.3,.59,.11));o=mix(vec3(l),o,Q.x)*Q.y;
  // brillo de lo que ya brilla: ojos, vetas de lava y cristales
  float mx=max(o.r,max(o.g,o.b)),mn=min(o.r,min(o.g,o.b)),bri=smoothstep(.45,.95,mx)*smoothstep(.35,.8,(mx-mn)/(mx+.01));
  vec2 a=(p-E0.xy)/E0.zw,b=(p-E1.xy)/E1.zw;float ey=exp(-dot(a,a)*.8)+exp(-dot(b,b)*.8);
  o+=o*bri*(.25+.2*sin(tm*1.7))*Q.z;o+=mix(o,L.rgb,.45)*ey*ojo*(.5+.12*sin(tm*3.1))*smoothstep(.12,.5,mx);
  // luz del ánimo, que entra por un lado y por abajo
  float side=smoothstep(.45,1.,v.x*.75+v.y*.45);o+=L.rgb*L.a*(l*side*1.3+.05*side);o=mix(o,o*(L.rgb*.8+.45),L.a*.45);
  if(rui>0.){float y=floor(v.y*170.),n=fract(sin(y*12.9898+floor(tm*14.)*78.233)*43758.5453);o*=1.-rui*.16*step(.86,n);o+=rui*.05*(fract(sin(dot(v*400.,vec2(12.9,78.2))+tm)*4375.5)-.5);}
  gl_FragColor=vec4(o,1.);}`;
  function boot() {
    if (gl || bad) return !!gl;
    try {
      cv = document.createElement('canvas');
      cv.width = cv.height = 512;
      gl = cv.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true });
      if (!gl) throw 0;
      cv.addEventListener('webglcontextlost', () => {
        gl = null;
        bad = true;
      });
      const sh = (k, s) => {
        const x = gl.createShader(k);
        gl.shaderSource(x, s);
        gl.compileShader(x);
        if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
        return x;
      };
      pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw 0;
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(pr, 'a');
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      for (const n of ['E0', 'E1', 'B0', 'B1', 'M', 'L', 'P', 'H', 'Q', 'lid', 'op', 'ojo', 'tm', 'rui'])
        U[n] = gl.getUniformLocation(pr, n);
    } catch (e) {
      gl = null;
      bad = true;
    }
    return !!gl;
  }
  const img = r => IMG[RACEART[r]],
    ready = r => {
      const i = img(r);
      return !!(i && i.complete && i.naturalWidth);
    };
  function tex(r) {
    if (TX[r]) return TX[r];
    const x = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img(r));
    for (const [k, v] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    return (TX[r] = x);
  }
  const flat = p => [p.bi, p.bo, p.mx, p.my, p.lid, ...p.hd, ...p.luz, p.sat, p.lum, p.ojo];
  // z son los valores de flat(); a = {t segundos, op boca 0–1, bl parpadeo 0–1, vivo}
  function paint(r, z, a, n) {
    const m = FMARK[r] || FMARK[0],
      h = x => x / 100;
    if (cv.width !== n) {
      cv.width = cv.height = n;
    }
    gl.viewport(0, 0, n, n);
    gl.bindTexture(gl.TEXTURE_2D, tex(r));
    const t = a.t || 0,
      v = a.vivo ? 1 : 0,
      V = (u, l) => gl['uniform' + l.length + 'f'](U[u], ...l);
    V('E0', m.e.slice(0, 4).map(h));
    V('E1', m.e.slice(4).map(h));
    V('B0', m.b.slice(0, 4).map(h));
    V('B1', m.b.slice(4).map(h));
    V('M', m.m.map(h));
    V(
      'P',
      z.slice(0, 4).map((x, i) => h(x * (m.q && i > 1 ? 0 : 1))),
    );
    V('H', [h(z[5] + v * Math.sin(t * 0.53) * 0.28), h(z[6] + v * Math.sin(t * 1.1) * 0.2), z[7] + v * Math.sin(t * 0.37) * 0.007]);
    V('L', z.slice(8, 12));
    V('Q', [z[12], z[13], m.q ? 1 + 2.2 * (a.op || 0) : 1]);
    gl.uniform1f(U.lid, z[4] * (1 - 0.9 * (a.bl || 0)));
    gl.uniform1f(U.op, m.q ? 0 : 0.019 * (a.op || 0));
    gl.uniform1f(U.ojo, z[14] + (m.q ? 0.7 * (a.op || 0) : 0));
    gl.uniform1f(U.tm, t);
    gl.uniform1f(U.rui, a.rui || 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return cv;
  }
  return {
    boot,
    ready,
    // retrato fijo con gesto para listas (se guarda por especie y ánimo)
    still(r, mood) {
      if (!hasArt(RACEART[r]) || mood === 'sereno' || !ready(r) || !boot()) return null;
      const k = r + mood;
      if (!CA[k]) {
        try {
          CA[k] = paint(r, flat(FPOSE[mood]), {}, 192).toDataURL('image/webp', 0.86);
        } catch (e) {
          return null;
        }
      }
      return CA[k];
    },
    // un fotograma en vivo: cada lienzo recuerda su gesto (por clave k) y pasa de uno a otro poco a poco
    draw(c, k, r, mood, a) {
      const g = c.getContext('2d'),
        n = c.width;
      if (!ready(r)) return false;
      if (!boot()) {
        g.drawImage(img(r), 0, 0, n, n);
        g.globalCompositeOperation = 'soft-light';
        const L = FPOSE[mood].luz;
        g.fillStyle = `rgba(${L.slice(0, 3).map(x => Math.round(x * 255))},${L[3] * 0.8})`;
        g.fillRect(0, 0, n, n);
        g.globalCompositeOperation = 'source-over';
        return true;
      }
      const go = flat(FPOSE[mood]),
        s = (ST[k] = ST[k] && ST[k].r === r ? ST[k] : { r, z: go.slice(), t: a.t, bl: a.t + 2 });
      const dt = Math.min(0.1, Math.max(0, a.t - s.t));
      s.t = a.t;
      const f = a.vivo ? 1 - Math.exp(-dt * 5) : 1;
      s.z = s.z.map((x, i) => x + (go[i] - x) * f);
      let bl = 0;
      if (a.vivo) {
        if (a.t > s.bl + 0.2) s.bl = a.t + 1.8 + Math.random() * 3.6;
        bl = a.t > s.bl ? Math.sin(Math.PI * Math.min(1, (a.t - s.bl) / 0.2)) : 0;
      }
      g.drawImage(paint(r, s.z, Object.assign({ bl, rui: mood === 'hundido' ? 1 : 0.15 }, a), n), 0, 0);
      return true;
    },
    forget(k) {
      delete ST[k];
    },
  };
})();

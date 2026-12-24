// ---------- motor de neón: líneas con núcleo brillante y halo, dibujadas con WebGL2 y compuestas sobre el mapa ----------
// modo 0 continua, 1 discontinua (e1 trazo, e2 hueco), 2 con pulsos que avanzan (e1 separación, e2 velocidad en px/s)
const NEON = (() => {
  let gl = null,
    cvN = null,
    ok = null,
    pr = null,
    vao = null,
    ib = null,
    n = 0,
    data = new Float32Array(14 * 4096);
  const U = {},
    t0 = performance.now(),
    hc = new Map();
  const VS = `#version 300 es
layout(location=0) in vec2 cr;layout(location=1) in vec4 pp;layout(location=2) in vec4 cl;layout(location=3) in vec4 pm;layout(location=4) in vec2 ex;
uniform vec2 res;out vec2 vp;flat out vec4 vpp;flat out vec4 vc;flat out vec4 vpm;flat out vec2 vex;
void main(){vec2 a=pp.xy,b=pp.zw,d=b-a;float L=length(d);vec2 u=L>1e-4?d/L:vec2(1.,0.),nn=vec2(-u.y,u.x);float e=pm.x*.5+pm.y*2.2+1.5;
vec2 p=(cr.x<0.?a-u*e:b+u*e)+nn*cr.y*e;vp=p;vpp=pp;vc=cl;vpm=pm;vex=ex;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);}`;
  const FS = `#version 300 es
precision highp float;in vec2 vp;flat in vec4 vpp;flat in vec4 vc;flat in vec4 vpm;flat in vec2 vex;uniform float ut;uniform float dp;out vec4 o;
void main(){vec2 a=vpp.xy,d=vpp.zw-a;float L=max(length(d),1e-4);vec2 u=d/L,q=vp-a;float t=clamp(dot(q,u),0.,L),dist=length(q-u*t);
float w=vpm.x*.5,g=vpm.y,core=clamp((w-dist)*dp+.5,0.,1.),hl=g>0.?exp(-dist*dist/(g*g)):0.,m=1.,s=vpm.z+t;
if(vpm.w==1.)m=step(mod(s,vex.x+vex.y),vex.x);
vec3 c=mix(vc.rgb,vec3(1.),core*.35);float al=core+hl*.55;
if(vpm.w==2.){float ph=fract((s-ut*vex.y)/vex.x),pk=smoothstep(0.,.03,ph)*(1.-smoothstep(.03,.12,ph));c=mix(c,vec3(1.),pk*.7);al+=pk*(core*.8+hl*.6);}
al*=m*vc.a;o=vec4(c*al,al);}`;
  function init() {
    try {
      cvN = document.createElement('canvas');
      gl = cvN.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
      if (!gl) return false;
      const di = gl.getExtension('WEBGL_debug_renderer_info');
      if (di && /SwiftShader|llvmpipe|softpipe|Basic Render/i.test(gl.getParameter(di.UNMASKED_RENDERER_WEBGL)))
        return false; /* sin tarjeta gráfica pesa más que todo el mapa: rutas en 2D */
      const sh = (t, s) => {
        const x = gl.createShader(t);
        gl.shaderSource(x, s);
        gl.compileShader(x);
        if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
        return x;
      };
      pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      for (const k of ['res', 'ut', 'dp']) U[k] = gl.getUniformLocation(pr, k);
      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const cb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, cb);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      ib = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, ib);
      for (const [l, k, of] of [
        [1, 4, 0],
        [2, 4, 16],
        [3, 4, 32],
        [4, 2, 48],
      ]) {
        gl.enableVertexAttribArray(l);
        gl.vertexAttribPointer(l, k, gl.FLOAT, false, 56, of);
        gl.vertexAttribDivisor(l, 1);
      }
      gl.bindVertexArray(null);
      cvN.addEventListener('webglcontextlost', e => {
        e.preventDefault();
        ok = false;
      });
      return true;
    } catch (e) {
      console.warn('Neón desactivado:', e.message || e);
      return false;
    }
  }
  const rgb = h => {
    let v = hc.get(h);
    if (!v) {
      v = [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
      hc.set(h, v);
    }
    return v;
  };
  function line(x1, y1, x2, y2, c, a, w, g, md, e1, e2, s0) {
    if (Math.max(x1, x2) < -30 || Math.min(x1, x2) > cw + 30 || Math.max(y1, y2) < -30 || Math.min(y1, y2) > ch + 30) return;
    if ((n + 1) * 14 > data.length) {
      const d = new Float32Array(data.length * 2);
      d.set(data);
      data = d;
    }
    const k = n * 14,
      C = rgb(c);
    data[k] = x1;
    data[k + 1] = y1;
    data[k + 2] = x2;
    data[k + 3] = y2;
    data[k + 4] = C[0];
    data[k + 5] = C[1];
    data[k + 6] = C[2];
    data[k + 7] = a;
    data[k + 8] = w;
    data[k + 9] = g || 0;
    data[k + 10] = s0 || 0;
    data[k + 11] = md || 0;
    data[k + 12] = e1 || 0;
    data[k + 13] = e2 || 0;
    n++;
  }
  // elipse (círculo si rx==ry) como polilínea con el recorrido acumulado para los trazos
  function ring(x, y, rx, ry, c, a, w, g, md, e1, e2) {
    if (x + rx < -30 || x - rx > cw + 30 || y + ry < -30 || y - ry > ch + 30) return;
    const N = Math.max(24, Math.min(220, Math.round(rx * 0.35)));
    let px = x + rx,
      py = y,
      s = 0;
    for (let i = 1; i <= N; i++) {
      const an = (i / N) * Math.PI * 2,
        qx = x + Math.cos(an) * rx,
        qy = y + Math.sin(an) * ry;
      line(px, py, qx, qy, c, a, w, g, md, e1, e2, s);
      s += Math.hypot(qx - px, qy - py);
      px = qx;
      py = qy;
    }
  }
  function flush(c2) {
    if (!n || !ok) return void (n = 0);
    const W_ = Math.round(cw * dpr),
      H_ = Math.round(ch * dpr);
    if (cvN.width !== W_ || cvN.height !== H_) {
      cvN.width = W_;
      cvN.height = H_;
    }
    gl.viewport(0, 0, W_, H_);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(pr);
    gl.uniform2f(U.res, cw, ch);
    gl.uniform1f(U.ut, (performance.now() - t0) / 1000);
    gl.uniform1f(U.dp, dpr);
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.MAX);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, ib);
    gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n * 14), gl.STREAM_DRAW);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    gl.bindVertexArray(null);
    n = 0;
    c2.save();
    c2.setTransform(1, 0, 0, 1, 0, 0);
    c2.globalCompositeOperation = 'lighter';
    c2.drawImage(cvN, 0, 0);
    c2.restore();
  }
  return {
    on() {
      if (UOPT.fx !== 'alta') return false;
      if (ok === null) ok = init();
      return ok;
    },
    begin() {
      n = 0;
    },
    line,
    ring,
    flush,
  };
})();

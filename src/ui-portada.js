/* ---------- portada en 3D: monta menu3d.js detrás del menú principal, lo pausa bajo las ventanas y lo destruye al empezar a jugar ---------- */
// Mientras carga se ve la foto (assets/portada-ruina.webp); si el equipo no puede con el 3D, o con los efectos en «Bajos», la foto se queda.
let P3 = null,
  p3Load = null,
  p3No = false,
  p3Fly = null;
const p3Can = () =>
  !p3No &&
  UOPT.fx === 'alta' &&
  !mobile() &&
  typeof WebGL2RenderingContext !== 'undefined' &&
  !(navigator.connection && navigator.connection.saveData);
function p3Script() {
  return (
    p3Load ||
    (p3Load = new Promise((ok, no) => {
      if (window.MENU3D) return ok();
      const s = document.createElement('script');
      s.src = 'menu3d.js?v=' + PATCHES[0].v;
      s.onload = () => (window.MENU3D ? ok() : no(Error('portada')));
      s.onerror = () => {
        s.remove();
        no(Error('red'));
      };
      document.head.append(s);
    }).catch(e => {
      p3Load = null;
      throw e;
    }))
  );
}
function p3Radio(t) {
  const b = $('#tradio');
  b.classList.toggle('on', t != null);
  if (t != null) $('#tradioq').textContent = t;
}
function p3Stop() {
  if (!P3) return;
  const p = P3;
  P3 = null;
  if (p.v) p.v.stop();
  if (p.c) p.c.remove();
  p3Radio(null);
  $('#tart').classList.add('foto');
}
async function p3Start() {
  const me = (P3 = { v: null, c: null, ok: false });
  $('#tart').classList.remove('foto');
  try {
    await p3Script();
  } catch (e) {
    if (P3 === me) {
      p3Stop();
      p3No = true;
    }
    return;
  }
  if (P3 !== me) return;
  const c = (me.c = document.createElement('canvas'));
  $('#tart').append(c);
  me.v = window.MENU3D.start({
    c,
    tr,
    radio: p3Radio,
    foto() {
      p3No = true;
      if (P3 === me) p3Stop();
    },
  });
  const ok = await me.v.listo;
  if (P3 !== me) return;
  if (!ok) {
    p3No = true;
    p3Stop();
    return;
  }
  me.ok = true;
  c.classList.add('on');
  p3Sync();
}
// en el menú, en marcha; bajo otra ventana (también al crear la partida), en pausa; jugando, fuera de memoria
function p3Sync() {
  const t = !$('#titlec').hidden,
    over = !!document.querySelector('.ov:not([hidden]):not(#titlec)');
  if (!p3Can() || (!t && $('#racec').hidden)) {
    p3Stop();
    if (t) $('#tart').classList.add('foto');
    return;
  }
  if (!P3) {
    if (t) p3Start();
    return;
  }
  if (P3.ok) P3.v.pausa(!t || over);
}
// vuelo hacia el interior de la ruina antes de crear la partida; un clic o una tecla lo salta
function p3Enter(cb) {
  if (p3Fly) return;
  if (!P3 || !P3.ok || UOPT.anim === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches) return cb();
  const T = $('#titlec'),
    v = P3.v,
    skip = e => {
      if (e.repeat) return;
      e.preventDefault();
      e.stopPropagation();
      end();
    };
  let tm = 0;
  const end = () => {
    if (!p3Fly) return;
    p3Fly = null;
    clearTimeout(tm);
    removeEventListener('pointerdown', skip, true);
    removeEventListener('keydown', skip, true);
    T.classList.remove('fly');
    v.sale();
    cb();
  };
  p3Fly = end;
  T.classList.add('fly');
  addEventListener('pointerdown', skip, true);
  addEventListener('keydown', skip, true);
  tm = setTimeout(end, 5000);
  v.entra(end);
}
{
  const o = new MutationObserver(p3Sync);
  document.querySelectorAll('.ov').forEach(x => o.observe(x, { attributes: true, attributeFilter: ['hidden'] }));
}

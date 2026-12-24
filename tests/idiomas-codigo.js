// Busca en el código textos fijos (cadenas y plantillas, sin HTML) que siguen en español al jugar en inglés, también los que casi nunca salen en pantalla.
// Uso: node tests/idiomas-codigo.js   (solo lista: trae falsos positivos, como trozos de frase, nombres de archivo y concordancias que no se dan)
const { src, orden } = require('./comun');
const i18 = src('i18n.js');
const T = new Function('document', 'localStorage', 'UOPT', i18.split('function startI18n')[0] + ';return {tr,TRD,TRP}')(
  { documentElement: {}, getElementById: () => null, querySelector: () => null },
  { getItem: k => (k === 'imperios-vacio-opciones' ? '{"lang":"en"}' : null), setItem() {} },
  { lang: 'en' },
);
function lits(s) {
  const out = [];
  let i = 0;
  const N = s.length;
  function tpl() {
    let t = '',
      n = 0;
    i++;
    while (i < N) {
      const c = s[i];
      if (c === '\\') {
        t += s[i + 1] === 'n' ? ' ' : s[i + 1];
        i += 2;
        continue;
      }
      if (c === '`') {
        i++;
        break;
      }
      if (c === '$' && s[i + 1] === '{') {
        i += 2;
        const i0 = i;
        code('}');
        const e = s.slice(i0, i - 1).trim();
        let m,
          o = [];
        if ((m = e.match(/vb\([^']*'([^']*)',\s*'([^']*)'/))) o = [m[1], m[2]];
        else if ((m = e.match(/^[^`]*\?\s*'([^']*)'\s*:\s*'([^']*)'\s*\)?$/))) o = [m[1], m[2]];
        else if (/^ag\(|'a'\s*:\s*'o'|'o'\s*:\s*'a'/.test(e)) o = ['o', 'a', 'os'];
        else if (/\?.*'s'\s*:\s*''|\?.*''\s*:\s*'s'/.test(e)) o = ['', 's'];
        t += o.length
          ? '\u0004' + o.join('\u0005') + '\u0006'
          : /^(tr\()?(p|q|s|x|P\([^)]*\)|pl|S)\.name|fmt|empA|EmpA/.test(e) || 1
            ? '\u0001' + n++ + '\u0002'
            : '';
        continue;
      }
      t += c;
      i++;
    }
    out.push(t);
  }
  let last = '';
  function code(end) {
    let d = 0;
    while (i < N) {
      const c = s[i];
      if (c === '/' && s[i + 1] === '/') {
        while (i < N && s[i] !== '\n') i++;
        continue;
      }
      if (c === '/' && s[i + 1] === '*') {
        i = s.indexOf('*/', i) + 2;
        continue;
      }
      if (c === '/' && /[(,=:\[!&|?{};\n]/.test(last)) {
        let k = i + 1,
          cl = false;
        for (; k < N; k++) {
          if (s[k] === '\\') {
            k++;
            continue;
          }
          if (s[k] === '[') cl = true;
          else if (s[k] === ']') cl = false;
          else if (s[k] === '/' && !cl) break;
          else if (s[k] === '\n') break;
        }
        i = k + 1;
        last = '/';
        continue;
      }
      if (c === "'" || c === '"') {
        let t = '';
        i++;
        while (i < N && s[i] !== c) {
          if (s[i] === '\\') {
            t += s[i + 1] === 'n' ? ' ' : s[i + 1];
            i += 2;
          } else t += s[i++];
        }
        i++;
        out.push(t);
        last = c;
        continue;
      }
      if (c === '`') {
        tpl();
        last = '`';
        continue;
      }
      if (end && c === '{') d++;
      if (end && c === '}') {
        if (!d) {
          i++;
          return;
        }
        d--;
      }
      if (!/\s/.test(c)) last = c;
      i++;
    }
  }
  code();
  return out;
}
const ES =
  /[áéíóúñ¿¡]|(^|[^\wáéíóúñ])(de|del|los|las|una|un|con|para|sin|por|tus?|sus?|naves?|planetas?|el|la|en|al|turnos?|nivel|más|coste|imperio|flota|guerra|paz|que|no|se|ya|tu)(?=$|[^\wáéíóúñ])/i;
const exp = l => {
  let L = [l];
  for (let g = 0; g < 6; g++)
    L = L.flatMap(x => {
      const m = x.match(/\u0004([^\u0004\u0006]*)\u0006/);
      return m ? m[1].split('\u0005').map(o => x.replace(m[0], o)) : [x];
    }).slice(0, 24);
  return L;
};
const seen = new Map();
for (const f of orden.filter(f => !/i18n|parches/.test(f)))
  for (const l of lits(src(f))) {
    for (const l2 of exp(l))
      for (let t of l2.replace(/<[a-z\/][^>]*>/gi, '\u0003').split('\u0003')) {
        t = t.replace(/\s+/g, ' ').trim();
        if (t.length < 3 || !ES.test(t.replace(/\u0001\d+\u0002/g, ' ')) || /[{};=]|\w\(|^[.#\[]/.test(t.replace(/\{\d\}/g, ''))) continue;
        const a = t.replace(/\u0001\d+\u0002/g, '7'),
          b = t.replace(/\u0001\d+\u0002/g, 'Qq');
        let ok = false;
        for (const x of [a, b]) {
          const y = T.tr(x);
          if (
            y !== x &&
            !/[áéíóúñ¿¡]|(^| )(del?|los|las|una|con|para|sin|por|que|se|tus?|el|la|en|turnos)(?= |$)/i.test(y.replace(/Qq/g, ''))
          )
            ok = true;
        }
        if (!ok && !seen.has(t)) seen.set(t, f);
      }
  }
const L = [...seen].map(([t, f]) => f + '\t' + t.replace(/\u0001(\d+)\u0002/g, '{$1}'));
console.log(L.join('\n'));
console.log(L.length, 'por revisar');

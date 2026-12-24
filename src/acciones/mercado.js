// acciones de los botones (data-a): mercado, préstamos y compañías
const ACTS_MERCADO = {
  mkadir(d) {
    const ma = ensureMktAuto(G.f[0]);
    if (ma[d.k]) {
      ma[d.k].dir = d.val || '';
      ma[d.k].st = '';
      playSfx('click');
    }
  },
  buycry() {
    if (buyCry(0, 10)) playSfx('click');
  },
  buymkt() {
    if (buyMarket()) playSfx('col');
  },
  mktbuy(d) {
    const n = +d.n;
    if (mktBuy(d.k, n, d.k === 'ore' ? mktPid : null)) {
      playSfx('build');
      log(`Mercado galáctico: compras ${n} de ${d.k === 'cry' ? 'cristal' : 'mineral'}.`, 'g');
    }
  },
  mktsell(d) {
    const n = +d.n,
      g = mktSell(d.k, n, d.k === 'ore' ? mktPid : null);
    if (g) {
      playSfx('click');
      log(`Mercado galáctico: vendes ${n} de ${d.k === 'cry' ? 'cristal' : 'mineral'} por +${g} cr.`, 'g');
    }
  },
  ...sameAct('prgo prsize prask prlend prtake prpay prstop', d => {
    if (loanDo(d)) playSfx('click');
  }),
  ...sameAct('cotab cosel cobuy cosell cofav cocut codoor cogo coask conatq conat', d => {
    if (corpDo(d)) playSfx(d.a === 'cobuy' ? 'build' : 'click');
  }),
};

// acciones de los botones (data-a): precursores, situaciones y megaproyectos en marcha
const ACTS_SUCESOS = {
  presend() {
    if (preSend()) playSfx('click');
  },
  prefire(d) {
    if (preFire(+d.id)) playSfx('alert');
  },
  ...sameAct('sitaim sitmid sitreb sitloan sitcon sitgo', d => {
    if (sitDo(d)) playSfx('click');
  }),
  ...sameAct('megdo megact', d => {
    if (megDo(d)) playSfx('click');
  }),
};

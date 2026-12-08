// Clavier d'appel d'urgence (Figma « appeler les secours », leçon 7, frame 268:24991) :
// le 112 est déjà tapé, le gros bouton vert lance l'appel.
const I = 'assets/img/';

const KEYS = [
  ['1', ''], ['2', 'ABC'], ['3', 'DEF'],
  ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
  ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
  ['*', ''], ['0', '+'], ['#', ''],
];

export default {
  name: 'l7-urgence',
  bars: 'dark',
  navBg: '#f8f5f2',
  render() {
    const keys = KEYS.map(([k, abc], i) => `
      <span class="l7u-key" style="left:${68 + (i % 3) * 100}px;top:${212 + Math.floor(i / 3) * 100}px">
        <b>${k}</b>${abc ? `<i>${abc}</i>` : ''}
      </span>`).join('');
    return `<div class="scr scr-l7-urgence">
      <p class="l7u-title">Appel d'urgence</p>
      <p class="l7u-num">112</p>
      <img class="l7u-del" src="${I}l7-ico-effacer.svg" width="28" height="28" alt="">
      ${keys}
      <span class="l7u-call"><img src="${I}l7-ico-appeler.svg" width="36" height="36" alt=""></span>
    </div>`;
  },
};

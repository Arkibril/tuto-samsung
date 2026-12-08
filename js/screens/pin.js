// Saisie du code PIN (Figma 268:14789, 268:15131, 268:14390 = 0 chiffre ; 268:15658, 268:15268 = 1 ;
// 268:15398 = 2 ; 268:15528 = 3 ; 268:14926 = 4).
// p.dots (0 à 4) : nombre de chiffres déjà tapés. À 0, la consigne s'affiche sous le titre ;
// dès le 1er chiffre, elle laisse la place aux ronds remplis, centrés.
// Chaque touche occupe une zone de 100 × 82 (rond de 70 × 70 décalé de 15, 6), comme le composant
// Figma « Touche du code – appui » (382:17727) ; le moteur ajoute .pressed pendant l'appui.
const I = 'assets/img/';

const COLS = [55, 156, 257];
const ROWS = [325, 412, 495, 579];
const KEYS = [
  ['1', ''], ['2', 'ABC'], ['3', 'DEF'],
  ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
  ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
  ['del'], ['0', ''], ['ok'],
];

function key([k, letters], i) {
  const pos = `left:${COLS[i % 3]}px;top:${ROWS[Math.floor(i / 3)]}px`;
  if (k === 'del') {
    return `<div class="pin-key pin-del" data-key="del" style="${pos}" aria-label="Effacer">
      <div class="pin-c"><span class="pin-del-ico"></span></div>
    </div>`;
  }
  if (k === 'ok') {
    return `<div class="pin-key pin-ok" data-key="ok" style="${pos}" aria-label="OK">
      <div class="pin-c"><span class="pin-ok-txt">OK</span></div>
    </div>`;
  }
  return `<div class="pin-key${letters ? '' : ' solo'}" data-key="${k}" style="${pos}">
      <div class="pin-c">
        <span class="pin-num">${k}</span>${letters ? `<span class="pin-abc">${letters}</span>` : ''}
      </div>
    </div>`;
}

export default {
  name: 'pin',
  bars: 'light',
  navBg: '#4a423d',
  render(p = {}) {
    const dots = Math.max(0, Math.min(4, Number(p.dots) || 0));
    return `<div class="scr scr-pin">
      <img class="pin-padlock" src="${I}lock-padlock.svg" alt="">
      <p class="pin-title">Entrer le code PIN</p>
      ${dots === 0
        ? '<p class="pin-hint">Votre code PIN contient au moins 4 chiffres.</p>'
        : `<div class="pin-dots" data-dots="${dots}">${'<i></i>'.repeat(dots)}</div>`}
      ${KEYS.map(key).join('')}
      <div class="pin-sos">Appel d'urgence</div>
      <img class="pin-finger" src="${I}pin-empreinte.svg" alt="">
    </div>`;
  },
};

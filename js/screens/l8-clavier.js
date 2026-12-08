// Leçon 8 – appli Téléphone, onglet « Clavier » (Figma ui 268:27186 ; vide : 268:25535 / 268:27315).
// p.typed = numéro déjà tapé, chiffres seuls (ex. '0612') : affiché par paires (« 06 12 ») comme dans
// Figma ; vide = pas de numéro ni de touche « effacer ».
// Chaque touche porte data-key (0–9) : le moteur lui donne l'effet appuyé. Son cadre = « Zone touche » Figma.
import { onglets, outils } from './l8-tel.js';

const I = 'assets/img/';

// [touche, lettres] ligne par ligne ; colonnes x 37 / 154 / 270, lignes y 322 / 402 / 482 / 562 (104 × 76)
const TOUCHES = [
  [['1', ''], ['2', 'ABC'], ['3', 'DEF']],
  [['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO']],
  [['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']],
  [['*', ''], ['0', '+'], ['#', '']],
];
const COL = [37, 154, 270];

/** '0612345' → '06 12 34 5' */
export const enPaires = (s) => (s.match(/.{1,2}/g) || []).join(' ');

export default {
  name: 'l8-clavier',
  bars: 'dark',
  navBg: null,
  render(p = {}) {
    const typed = String(p.typed || '').replace(/\D/g, '');
    const keys = TOUCHES.map((row, r) => row.map(([k, sub], c) => `
      <div class="kp-key"${/\d/.test(k) ? ` data-key="${k}"` : ''} style="left:${COL[c]}px;top:${322 + r * 80}px">
        <p class="kp-num">${k}</p>${sub ? `<p class="kp-sub">${sub}</p>` : ''}
      </div>`).join('')).join('');
    return `<div class="scr scr-l8 scr-l8-clavier">
      ${outils([323.5, 64.5], [339.13, 82.54, 8], 61, [383, 55])}
      ${typed ? `<p class="kp-numero">${enPaires(typed)}</p>
      <img class="kp-effacer" src="${I}l8-effacer.svg" alt="">` : ''}
      ${keys}
      <img class="kp-appeler" src="${I}l8-btn-appeler.svg" alt="">
      <img class="kp-combine" src="${I}l8-combine.svg" alt="">
      ${onglets('clavier')}
    </div>`;
  },
};

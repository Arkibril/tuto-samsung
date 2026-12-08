// Menu marche / arrêt (Figma « menu marche-arrêt », leçon 7, frames 3, 4, 6 et 10) :
// le volet des réglages rapides, assombri, avec 4 gros boutons ronds.
import reglages from './l6-reglages.js';

const I = 'assets/img/';

// [icône, couleur du rond, x, y du rond (96 px), libellé, centre du libellé]
const BTNS = [
  ['power', '#eaeaea', 78, 200, 'Éteindre', 126],
  ['restart', '#eaeaea', 238, 200, 'Redémarrer', 286],
  ['urgence', '#e8b4a6', 78, 360, "Appel d'urgence", 126.5],
  ['medical', '#eaeaea', 238, 360, 'Informations<br>médicales', 286.5],
];

/** Volet des réglages assombri (fond commun au menu et à la confirmation). */
export function dimmed(extra) {
  return reglages.render({ torch: false, level: 96 }).replace(/<\/div>\s*$/, `<div class="l7-dim"></div>${extra}</div>`);
}

export default {
  name: 'l7-menu',
  bars: 'dark',
  navBg: null,
  render() {
    return dimmed(BTNS.map(([ico, bg, x, y, label, cx]) => `
      <span class="l7-btn" style="left:${x}px;top:${y}px;background:${bg}"><img src="${I}l7-ico-${ico}.svg" width="48" height="48" alt=""></span>
      <span class="l7-label" style="left:${cx - 100}px;top:${y + 106}px">${label}</span>`).join(''));
  },
};

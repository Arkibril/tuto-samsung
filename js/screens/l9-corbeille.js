// Leçon 9 : la Corbeille de la Galerie (Figma 268:30935). En haut, le titre et le texte des 30 jours ;
// dessous, les photos supprimées avec les jours qui restent (« 30 jours » pour la dernière supprimée).
// p.g = 15 ou 16 : ordre des photos de l'écran Figma de l'étape (Figma les mélange d'un écran à l'autre).
import { PHOTOS } from './l4-galerie.js';

const I = 'assets/img/';
const COLS = [0, 104, 207, 311];
const TOPS = [212, 316, 420, 524, 628, 732];
const GRIDS = {
  15: ['acdd', 'baec', 'bacd', 'dbae', 'cbac', 'ddba'],
  16: ['aecb', 'acdd', 'baec', 'bacd', 'dbae', 'cbac'],
};

export default {
  name: 'l9-corbeille',
  bars: 'dark',
  navBg: '#f8f5f2',
  render(p = {}) {
    const cases = (GRIDS[p.g] || GRIDS[15]).flatMap((row, r) => [...row].map((k, c) =>
      `<div class="l9-cb-photo" style="left:${COLS[c]}px;top:${TOPS[r]}px;background-image:url(${I}${PHOTOS[k]})">
        <p class="l9-cb-jours">${r === 0 && c === 0 ? 30 : 15} jours</p></div>`)).join('');
    return `<div class="scr scr-l9-corbeille">
      <img class="l9-cb-retour" src="${I}l9-c-retour.svg" alt="">
      <p class="l9-cb-titre">Corbeille</p>
      <p class="l9-cb-sous">1 image  19 vidéos</p>
      <p class="l9-cb-select">Sélectionner</p>
      <img class="l9-cb-plus" src="${I}l4-g-plus.svg" alt="">
      <p class="l9-cb-info">Cette corbeille montre les éléments supprimés de la Galerie. Ils seront supprimés définitivement après 30 jours.</p>
      ${cases}
    </div>`;
  },
};

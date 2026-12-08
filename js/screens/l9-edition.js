// Leçon 9 : l'écran pour modifier une photo (Figma 268:29033). Fond noir, « Annuler » / « Enregistrer » en haut,
// la photo au milieu, 4 outils en bas. Dans Figma, la barre d'état est cachée sous le fond noir (voir l9.css).
import { PHOTOS } from './l4-galerie.js';

const I = 'assets/img/';
// [x de l'icône (26 × 26, y 700), image, nom, milieu du nom (y 736)]
const OUTILS = [[43, 'recadrer', 'Recadrer', 58], [143, 'filtres', 'Filtres', 157], [243, 'lumiere', 'Lumière', 257.5], [343, 'dessiner', 'Dessiner', 357.5]];

export default {
  name: 'l9-edition',
  bars: 'light',
  navBg: '#111111',
  render() {
    return `<div class="scr scr-l9-edit">
      <p class="l9-ed-annuler">Annuler</p>
      <p class="l9-ed-enregistrer">Enregistrer</p>
      <div class="l9-ed-photo" style="background-image:url(${I}${PHOTOS.e})"></div>
      ${OUTILS.map(([x, id, nom, cx]) => `<img class="l9-ed-outil" src="${I}l9-e-${id}.svg" alt="" style="left:${x}px">
      <p class="l9-mid l9-ed-nom" style="left:${cx - 80}px">${nom}</p>`).join('')}
      <i class="l9-ed-sep"></i>
    </div>`;
  },
};

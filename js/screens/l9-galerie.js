// Leçon 9 : la grille de la Galerie de la leçon 4 (l4-galerie). Paramètres :
//   p.g    = 12, 13 ou 14 : ordre des photos de l'écran Figma de l'étape (Figma les mélange d'un écran à l'autre ;
//            à l'étape 12, la photo supprimée n'est plus dans « Aujourd'hui ») ;
//   p.menu = la fenêtre du Menu ouverte, avec ses 8 ronds (Figma 268:30626).
import galerie from './l4-galerie.js';

const I = 'assets/img/';
const GRIDS = {
  12: ['baec', 'ba', 'cddb', 'aecb', 'acdd', 'baec', 'bacd'],
  13: ['dbae', 'cb', 'acdd', 'baec', 'bacd', 'dbae', 'cbac'],
  14: ['ddba', 'ec', 'bacd', 'dbae', 'cbac', 'ddba', 'ecba'],
};
// [x du rond (52 × 52), y du rond, icône, nom, milieu du nom (Figma)] — noms à y + 58
const MENU = [
  [33, 656, 'videos', 'Vidéos', 61], [131, 656, 'favoris', 'Favoris', 158], [229, 656, 'recents', 'Récents', 257], [327, 656, 'types', 'Types de prise', 357],
  [33, 752, 'prive', 'Album privé', 61.5], [131, 752, 'corbeille', 'Corbeille', 159.5], [229, 752, 'parametres', 'Paramètres', 257], [327, 752, 'studio', 'Studio', 354.5],
];

const menu = () => `<div class="l9-gm-sombre"></div>
  <div class="l9-gm-fond"></div>
  ${MENU.map(([x, y, id, nom, cx]) => `<i class="l9-gm-rond" style="left:${x}px;top:${y}px"></i>
  <img class="l9-gm-ico" src="${I}l9-m-${id}.svg" alt="" style="left:${x + 14}px;top:${y + 14}px">
  <p class="l9-mid l9-gm-nom" style="left:${cx - 80}px;top:${y + 58}px">${nom}</p>`).join('')}`;

export default {
  ...galerie,
  name: 'l9-galerie',
  render(p = {}) {
    const h = galerie.render({ grid: GRIDS[p.g] });
    if (!p.menu) return h;
    const end = h.lastIndexOf('</div>');
    return `${h.slice(0, end)}${menu()}${h.slice(end)}`;
  },
};

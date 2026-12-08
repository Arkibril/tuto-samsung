// Écran d'accueil en mode édition, Galerie soulevée (Figma 268:17382) :
// voile noir 32 % sur le fond, points blancs des emplacements libres, Galerie et son nom masqués,
// indicateur de pages « = ⌂ • + ». L'appli soulevée [data-part=galerie] n'apparaît que quand le doigt
// la soulève (classe .lifted ajoutée par le moteur) : au repos, c'est la main du tutoriel qui la porte.
import home from './home.js';

const I = 'assets/img/';
const DOTS = [[54, 117], [152, 117], [251, 117], [350, 117], [54, 202], [152, 202], [251, 202], [350, 202], [152, 647]];

export default {
  ...home,
  name: 'l4-home-edit',
  render(p) {
    let h = home.render(p)
      .replace('class="scr scr-home"', 'class="scr scr-home l4-edit"')
      .replace('class="hm-app" data-app="galerie"', 'class="hm-app l4-hide" data-app="galerie"')
      .replace(/<p class="hm-label"([^>]*)>Galerie<\/p>/, '<p class="hm-label l4-hide"$1>Galerie</p>');
    const wall = h.indexOf('>', h.indexOf('class="hm-wall"')) + 1;
    const under = `<div class="l4-edit-voile"></div>${DOTS.map(([x, y]) => `<i class="l4-edit-dot" style="left:${x}px;top:${y}px"></i>`).join('')}`;
    h = h.slice(0, wall) + under + h.slice(wall);
    const end = h.lastIndexOf('</div>');
    const over = `<img class="l4-edit-pages" src="${I}l4-pages-edition.svg" alt="">
      <div class="l4-lift" data-part="galerie"><img src="${I}app-galerie.png" alt=""></div>`;
    return `${h.slice(0, end)}${over}${h.slice(end)}`;
  },
};

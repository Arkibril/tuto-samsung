// Écran d'accueil + menu de l'appui long sur Galerie (Figma 339:15371, « Menu appui long (Samsung) » 339:15421).
import home from './home.js';

const I = 'assets/img/';
const ACTIONS = [['select', 'Sélect.', 24], ['supprimer', 'Supprimer', 124], ['desinst', 'Désinst.', 224]];

const MENU = `<div class="l4-menu" data-key="l4-menu">
  <div class="l4-menu-panel">
    <p class="l4-menu-title">Galerie</p>
    <img class="l4-menu-info" src="${I}l4-m-infos.svg" alt="">
    <div class="l4-menu-actions">
      ${ACTIONS.map(([k, label, x]) => `<div class="l4-menu-act" style="left:${x - 24}px">
        <img src="${I}l4-m-${k}.svg" alt="">
        <p>${label}</p>
      </div>`).join('')}
    </div>
  </div>
  <img class="l4-menu-pointe" src="${I}l4-m-pointe.svg" alt="">
</div>`;

export default {
  ...home,
  name: 'l4-home-menu',
  render(p) {
    const h = home.render(p);
    const i = h.lastIndexOf('</div>');
    return `${h.slice(0, i)}${MENU}${h.slice(i)}`;
  },
};

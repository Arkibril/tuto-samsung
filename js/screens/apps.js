// Toutes les applications (Figma ui 282:27481, identique : 268:18805).
// Grille 4 × 5 par ordre alphabétique (icônes 56 px, pas de 95 × 110), barre de recherche en bas.
const I = 'assets/img/';

const COLS = [63.5, 158.5, 253.5, 348.5]; // centres des colonnes
const ROWS = [140, 250, 360, 470, 580];   // haut des icônes

const APPS = [
  ['agenda', 'Agenda', null],
  ['appareil-photo', 'Appareil photo', 'dock-camera.png'],
  ['calculatrice', 'Calculatrice', 'apps-calculatrice.png'],
  ['chrome', 'Chrome', 'app-chrome.png'],
  ['contacts', 'Contacts', 'apps-contacts.png'],
  ['galerie', 'Galerie', 'app-galerie.png'],
  ['gmail', 'Gmail', 'app-gmail.png'],
  ['horloge', 'Horloge', 'apps-horloge.svg'],
  ['maps', 'Maps', 'app-maps.png'],
  ['messages', 'Messages', 'icon-messages.png'],
  ['meteo', 'Météo', 'apps-meteo.png'],
  ['musique', 'Musique', 'apps-musique.png'],
  ['notes', 'Notes', 'apps-notes.png'],
  ['parametres', 'Paramètres', 'apps-parametres.png'],
  ['playstore', 'Play Store', 'app-playstore.png'],
  ['radio', 'Radio', 'apps-radio.png'],
  ['telephone', 'Téléphone', 'apps-telephone.svg'],
  ['whatsapp', 'WhatsApp', 'apps-whatsapp.png'],
  ['youtube', 'YouTube', 'app-youtube.png'],
  ['lampe', 'Lampe', 'apps-lampe.png'],
];

function agendaIcon() {
  return `<span class="ap-agenda">
      <img class="ag-bg" src="${I}apps-agenda-bg.svg" alt="">
      <img class="ag-int" src="${I}apps-agenda-intersect.svg" alt="">
      <img class="ag-date" src="${I}apps-agenda-date.svg" alt="">
      <span class="ag-mon">Mon</span>
      <span class="ag-day">9</span>
    </span>`;
}

export default {
  name: 'apps',
  bars: 'light',
  navBg: null,
  render() {
    const cells = APPS.map(([id, label, src], i) => {
      const cx = COLS[i % 4];
      const top = ROWS[Math.floor(i / 4)];
      const icon = src ? `<img src="${I}${src}" alt="">` : agendaIcon();
      // libellé : Figma top + 62 ; +1 px pour retomber sur le rendu Figma avec la police de secours
      return `<div class="ap-icon" data-app="${id}" style="left:${cx - 28}px;top:${top}px">${icon}</div>
      <p class="ap-label" style="left:${cx - 40}px;top:${top + 63}px">${label}</p>`;
    }).join('');

    return `<div class="scr scr-apps">
      <img class="ap-wall" src="${I}wallpaper-cercles.svg" alt="">
      ${cells}
      <div class="ap-search">
        <img class="ap-loupe" src="${I}apps-loupe.svg" alt="">
        <p class="ap-search-txt">Rechercher des applications</p>
      </div>
    </div>`;
  },
};

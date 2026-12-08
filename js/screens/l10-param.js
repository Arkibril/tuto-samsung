// Paramètres (Figma ui 268:32016 ; identique en leçon 11 : 329:14671).
// Pas de barre de recherche (masquée dans la maquette hi-fi, seule la loupe est visible).
// Liste des réglages : rond de couleur 44 px + icône 24 px, titre 18 px et sous-titre 13 px, une ligne tous les 76 px.
const I = 'assets/img/';

// [couleur du rond, icône, titre, sous-titre]
const ROWS = [
  ['bleu', 'connexions', 'Connexions', 'Wi-Fi, Bluetooth, mode avion'],
  ['vert', 'appareils', 'Appareils connectés', 'Écouteurs, montre'],
  ['violet', 'sons', 'Sons et vibrations', 'Sonnerie, volume'],
  ['rouge', 'notif', 'Notifications', 'Messages reçus'],
  ['jaune', 'ecran', 'Écran', 'Mode sombre, luminosité'],
  ['vert2', 'batterie', 'Batterie', 'Charge restante'],
  ['vert', 'access', 'Accessibilité', 'Lecture à voix haute'],
  ['bleu', 'comptes', 'Comptes', 'Google'],
];

/** Une ligne de réglage dont le rond commence en `top` (partagée avec l'écran Connexions). */
export function settingRow([color, icon, label, sub], top) {
  return `<img class="l10-rond" src="${I}l10-ic-${color}.svg" style="top:${top}px" alt="">
      <img class="l10-ico" src="${I}l10-ic-${icon}.svg" style="top:${top + 10}px" alt="">
      <p class="l10-t l10-row-t" style="top:${top - 2}px">${label}</p>
      ${sub ? `<p class="l10-t l10-row-s" style="top:${top + 24}px">${sub}</p>` : ''}`;
}

export default {
  name: 'l10-param',
  bars: 'dark',
  navBg: '#f8f5f2',
  render() {
    return `<div class="scr scr-l10 scr-l10-param">
      <p class="l10-t l10-param-title">Paramètres</p>
      <img class="l10-param-loupe" src="${I}contacts-loupe.svg" alt="">
      ${ROWS.map((r, i) => settingRow(r, 200 + 76 * i)).join('')}
    </div>`;
  },
};

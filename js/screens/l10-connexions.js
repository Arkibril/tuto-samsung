// Paramètres > Connexions (Figma ui 268:32150) : Wi-Fi et Bluetooth désactivés, interrupteurs éteints.
import { settingRow } from './l10-param.js';

const I = 'assets/img/';

// [couleur du rond, icône, titre, sous-titre, interrupteur ?]
const ROWS = [
  ['bleu', 'connexions', 'Wi-Fi', 'Désactivé', true],
  ['bleu', 'bluetooth', 'Bluetooth', 'Désactivé', true],
  ['orange', 'avion', 'Mode avion', '', true],
  ['vert', 'donnees', 'Utilisation des données', '', false],
];

export default {
  name: 'l10-connexions',
  bars: 'dark',
  navBg: '#f8f5f2',
  render() {
    const rows = ROWS.map((r, i) => {
      const top = 136 + 80 * i;
      const sw = r[4]
        ? `<div class="l10-switch" style="left:330px;top:${top + 7}px"></div>
      <img class="l10-knob" src="${I}l10-knob.svg" style="left:333px;top:${top + 10}px" alt="">`
        : '';
      return settingRow(r, top) + sw;
    }).join('');
    return `<div class="scr scr-l10 scr-l10-connexions">
      <img class="l10-retour" src="${I}contact-retour.svg" alt="">
      <p class="l10-t l10-title">Connexions</p>
      ${rows}
    </div>`;
  },
};

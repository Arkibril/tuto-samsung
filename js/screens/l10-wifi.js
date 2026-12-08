// Paramètres > Connexions > Wi-Fi.
// Figma : éteint 268:32226 ; allumé 268:32320 ; connecté 268:33063 / 268:33954 ;
// fenêtre du mot de passe 268:33285 (sans clavier) ; avec clavier 268:32542, 268:33583, 355:16268 (Maj allumée),
// 355:16570, 355:16872, 355:17174 / 355:17476 (clavier des chiffres), 268:32841.
// Paramètres :
//   p.on        Wi-Fi allumé (interrupteur bleu + liste des box)
//   p.connected « Connecté » sous Livebox-4F2A
//   p.dialog    fenêtre « mot de passe » ouverte (fond assombri)
//   p.kb        clavier affiché : 'abc' (minuscules), 'ABC' (Maj allumée), '123' (chiffres et signes)
//   p.typed     texte déjà tapé ; p.checked : case « Afficher le mot de passe » cochée
// Chaque touche porte data-key (lettre, chiffre ou nom du signe) : le moteur lui ajoute .pressed pendant l'appui.
const I = 'assets/img/';

const NETWORKS = ['Livebox-4F2A', 'SFR_Box_77', 'Freebox-Martin', 'Bbox-12345', 'Voisin_WiFi'];

// Clavier : [libellé, data-key]
const L = (s) => [...s].map((c) => [c, c]);
const KEYS = {
  abc: [L('azertyuiop'), L('qsdfghjklm'), L('wxcvbn')],
  '123': [
    L('1234567890'),
    [['@', 'at'], ['#', 'hash'], ['€', 'euro'], ['_', 'underscore'], ['&amp;', 'amp'], ['-', 'minus'], ['+', 'plus'], ['(', 'lpar'], [')', 'rpar'], ['/', 'slash']],
    [['*', 'star'], ['"', 'quote'], ['\'', 'apos'], [':', 'colon'], [';', 'semicolon'], ['!', 'excl']],
  ],
};

function keyboard(kb) {
  const upper = kb === 'ABC';
  const rows = KEYS[kb === '123' ? '123' : 'abc'];
  const key = ([label, k], left, top) => `<div class="l10-key" data-key="${k}" style="left:${left}px;top:${top}px">${upper ? label.toUpperCase() : label}</div>`;
  return `<div class="l10-kb"></div>
      ${rows[0].map((c, i) => key(c, 6 + 40 * i, 610)).join('')}
      ${rows[1].map((c, i) => key(c, 6 + 40 * i, 662)).join('')}
      <div class="l10-key l10-key-sp l10-key-maj${upper ? ' on' : ''}" data-key="${kb === '123' ? 'sym' : 'maj'}">${kb === '123' ? '=\\&lt;' : 'Maj'}</div>
      ${rows[2].map((c, i) => key(c, 66 + 40 * i, 714)).join('')}
      <div class="l10-key l10-key-sp l10-key-del" data-key="del"><img src="${I}l10-effacer.svg" alt=""></div>
      <div class="l10-key l10-key-sp l10-key-num" data-key="num">${kb === '123' ? 'ABC' : '?123'}</div>
      <div class="l10-key l10-key-space" data-key="space"></div>
      <div class="l10-key l10-key-ok" data-key="ok">OK</div>`;
}

function dialog(p) {
  const T = p.kb ? 316 : 250; // la fenêtre remonte de 66 px quand le clavier apparaît
  const typed = p.typed || '';
  const shown = p.checked ? typed : '•'.repeat(typed.length);
  return `<div class="l10-fondnav"></div>
    <div class="l10-assomb"></div>
    <div class="l10-dlg" style="top:${T}px">
      <p class="l10-t l10-dlg-title">Livebox-4F2A</p>
      <p class="l10-t l10-dlg-label">Mot de passe</p>
      <div class="l10-dlg-field">
        <span class="l10-dlg-typed">${shown}</span>${p.kb ? '<span class="l10-dlg-cursor"></span>' : ''}
      </div>
      <div class="l10-check${p.checked ? ' on' : ''}">${p.checked ? '<svg class="l10-coche" width="14.5" height="10.5" viewBox="-1.25 -1.25 14.5 10.5"><path d="M0 4L4 8L12 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</div>
      <p class="l10-t l10-dlg-show">Afficher le mot de passe</p>
      <p class="l10-t l10-dlg-cancel">Annuler</p>
      <div class="l10-dlg-btn"><span>Se connecter</span></div>
    </div>
    ${p.kb ? keyboard(p.kb) : ''}`;
}

export default {
  name: 'l10-wifi',
  bars: 'dark',
  // Fenêtre ouverte : l'écran dessine lui-même le fond de la barre du bas, assombri comme dans Figma
  navBg: (p) => (p.dialog ? null : '#f8f5f2'),
  render(p = {}) {
    const on = !!p.on;
    const list = on
      ? `<p class="l10-t l10-wifi-dispo">Réseaux disponibles</p>
      ${NETWORKS.map((n, i) => `<img class="l10-signal" src="${I}l10-signal.svg" style="top:${258 + 76 * i}px" alt="">
      <p class="l10-t l10-row-t l10-net" style="top:${248 + 76 * i}px">${n}</p>
      ${i === 0 && p.connected
        ? `<p class="l10-t l10-row-s l10-net l10-connecte" style="top:274px">Connecté</p>`
        : `<p class="l10-t l10-row-s l10-net" style="top:${274 + 76 * i}px">Sécurisé</p>`}
      <img class="l10-cadenas" src="${I}l10-cadenas.svg" style="top:${260 + 76 * i}px" alt="">`).join('')}`
      : '<p class="l10-t l10-wifi-off">Allumez le Wi-Fi pour voir les réseaux disponibles.</p>';
    return `<div class="scr scr-l10 scr-l10-wifi">
      <img class="l10-retour" src="${I}contact-retour.svg" alt="">
      <p class="l10-t l10-title">Wi-Fi</p>
      <div class="l10-wifi-main"></div>
      <p class="l10-t l10-wifi-state">${on ? 'Activé' : 'Désactivé'}</p>
      <div class="l10-switch${on ? ' on' : ''}" style="left:320px;top:131px"></div>
      <img class="l10-knob" src="${I}l10-knob.svg" style="left:${on ? 345 : 323}px;top:134px" alt="">
      ${list}
      ${p.dialog ? dialog(p) : ''}
    </div>`;
  },
};

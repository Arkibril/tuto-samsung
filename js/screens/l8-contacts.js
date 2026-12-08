// Leçon 8 – onglet « Contacts » de l'appli Téléphone (Figma ui 268:26757 ; défilée : 406:18149).
// Même liste que l'écran partagé « contacts » (leçon 5 : p.scrolled, data-part="scroll"),
// avec en plus la barre d'onglets Clavier / Récents / Contacts en bas (y 780), par-dessus la liste.
import contacts from './contacts.js';

const I = 'assets/img/';

const ONGLETS = `
      <div class="lc-onglets"></div>
      <div class="lc-onglet-actif"></div>
      <img class="lc-ico" src="${I}l8-ico-clavier.svg" alt="" style="left:58px">
      <p class="lc-txt" style="left:50px">Clavier</p>
      <img class="lc-ico" src="${I}l8-ico-recents.svg" alt="" style="left:194px">
      <p class="lc-txt" style="left:182.5px">Récents</p>
      <img class="lc-ico" src="${I}l8-ico-contacts.svg" alt="" style="left:330px">
      <p class="lc-txt on" style="left:315.5px">Contacts</p>
    `;

export default {
  ...contacts,
  name: 'l8-contacts',
  render(p = {}) {
    const html = contacts.render(p).replace('class="scr scr-contacts"', 'class="scr scr-contacts scr-l8-contacts"');
    const end = html.lastIndexOf('</div>');
    return `${html.slice(0, end)}${ONGLETS}${html.slice(end)}`;
  },
};

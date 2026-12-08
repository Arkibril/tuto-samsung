// Applications ouvertes (vue « récents »).
//  p.app = 'contacts' (défaut) : Figma ui 268:18640 « 7 · Fermer une application » :
//          carte Contacts au centre, Galerie à gauche et Messages à droite en retrait.
//  p.app = 'messages' : Figma ui 268:19242 « 8 · Revenir à l'accueil après avoir fermé » :
//          Contacts est fermée, la carte Messages est passée au centre, Galerie reste à gauche.
// La carte centrale (icône + miniature) porte data-part="card" : le moteur la déplace au doigt.
const I = 'assets/img/';

function contactsCard() {
  const rows = [0, 1, 2, 3, 4, 5].map((i) => `
        <img class="rc-photo" src="${I}recents-photo.svg" alt="" style="top:${60 + i * 56}px">
        <span class="rc-name" style="top:${70 + i * 56}px"></span>`).join('');
  return `<div class="rc-card is-contacts" data-part="card" data-app="contacts">
      <div class="rc-thumb">
        <p class="rc-title">Contacts</p>${rows}
      </div>
      <img class="rc-icon" src="${I}apps-contacts.png" alt="">
    </div>`;
}

function messagesCard() {
  // Bulles de la miniature Messages (x, y, l, h, couleur) relatives à la carte
  const bubbles = [
    [16, 60, 170, 40, 'in'], [74, 112, 170, 40, 'out'], [16, 164, 150, 40, 'in'],
    [74, 216, 170, 40, 'out'], [16, 268, 190, 56, 'in'],
  ].map(([x, y, w, h, k]) =>
    `<span class="rc-bubble ${k}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></span>`).join('');
  return `<div class="rc-card is-messages" data-part="card" data-app="messages">
      <div class="rc-thumb">${bubbles}<span class="rc-field"></span></div>
      <img class="rc-icon" src="${I}icon-messages.png" alt="">
    </div>`;
}

export default {
  name: 'recents',
  bars: 'dark',
  navBg: '#f1f1f3',
  render(p = {}) {
    const messages = p.app === 'messages';
    return `<div class="scr scr-recents">
      <div class="rc-side rc-galerie${messages ? ' tall' : ''}"></div>
      ${messages ? '' : '<div class="rc-side rc-messages"></div>'}
      ${messages ? messagesCard() : contactsCard()}

      <img class="rc-more" src="${I}recents-plus.svg" alt="">
      <div class="rc-closeall">Tout fermer</div>

      <img class="rc-sugg" src="${I}recents-telephone.svg" alt="" style="left:33px">
      <img class="rc-sugg" src="${I}dock-messages.png" alt="" style="left:128px">
      <img class="rc-sugg" src="${I}app-chrome.png" alt="" style="left:222px">
      <img class="rc-sugg" src="${I}dock-camera.png" alt="" style="left:317px">
    </div>`;
  },
};

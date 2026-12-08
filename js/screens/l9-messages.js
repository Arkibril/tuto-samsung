// Leçon 9 : la conversation avec Marie Dupont dans Messages. Paramètres :
//   (défaut)   = la photo est jointe au message, pas encore envoyée (Figma 344:16167) ;
//   p.sent     = la photo est partie : à droite, avec « 12:15 · Envoyé » dessous (268:29737).
// Dans Figma, la barre d'état est cachée sous le fond de Messages (voir l9.css).
import { PHOTOS } from './l4-galerie.js';

const I = 'assets/img/';

export default {
  name: 'l9-messages',
  bars: 'dark',
  navBg: '#f8f5f2',
  render(p = {}) {
    const photo = p.sent
      ? `<div class="l9-msg-envoyee" style="background-image:url(${I}${PHOTOS.e})"></div>
      <p class="l9-msg-heure">12:15 · Envoyé</p>`
      : `<div class="l9-msg-jointe" style="background-image:url(${I}${PHOTOS.b})"></div>
      <p class="l9-msg-jointe-txt">Photo jointe</p>`;
    return `<div class="scr scr-l9-msg">
      <img class="l9-msg-retour" src="${I}l9-msg-retour.svg" alt="">
      <div class="l9-msg-avatar">M</div>
      <p class="l9-msg-nom">Marie Dupont</p>
      <i class="l9-msg-sep"></i>
      <div class="l9-msg-recu"></div>
      <p class="l9-msg-recu-txt">Tu as de belles photos ?</p>
      ${photo}
      <div class="l9-msg-champ"></div>
      <p class="l9-msg-placeholder">Message</p>
      <div class="l9-msg-envoyer"><img src="${I}l9-msg-envoyer.svg" alt=""></div>
    </div>`;
  },
};

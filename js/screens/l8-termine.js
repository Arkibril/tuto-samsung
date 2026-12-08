// Leçon 8 – l'appel est terminé (Figma ui 268:27028) : « Appel terminé » en rouge, « Afficher contact »,
// boutons Rappeler / Message / Vidéo.
const I = 'assets/img/';

export default {
  name: 'l8-termine',
  bars: 'dark',
  navBg: null,
  render() {
    return `<div class="scr scr-l8 scr-l8-termine">
      <p class="ap-etat rouge">Appel terminé</p>
      <p class="ap-nom">Marie Dupont</p>
      <p class="ap-numero">Mobile  06 12 34 56 78</p>
      <img class="tm-tete" src="${I}l8-contact-tete.svg" alt="">
      <div class="tm-corps"></div>
      <p class="tm-afficher">Afficher contact</p>
      <img class="tm-btn" src="${I}l8-btn-rappeler.svg" alt="" style="left:59px">
      <img class="tm-combine" src="${I}l8-combine.svg" alt="">
      <img class="tm-btn" src="${I}l8-btn-message.svg" alt="" style="left:176px">
      <div class="tm-bulle"></div>
      <img class="tm-btn" src="${I}l8-btn-video.svg" alt="" style="left:292px">
      <div class="tm-camera"></div>
      <div class="tm-objectif"></div>
    </div>`;
  },
};

// Contacts – la fiche de Marie Dupont (Figma 268:18268) : flèche retour de l'appli,
// photo, nom, boutons Appeler / Message / Vidéo, numéros mobile et fixe.
const I = 'assets/img/';

export default {
  name: 'contact',
  bars: 'dark',
  navBg: '#f8f5f2',
  render() {
    return `<div class="scr scr-contact">
      <img class="cf-back" data-part="back" src="${I}contact-retour.svg" alt="">

      <div class="cf-photo"><img src="${I}contact-photo.svg" alt=""><span>M</span></div>
      <p class="cf-name">Marie Dupont</p>

      <div class="cf-action" style="left:78px">
        <img class="cf-btn" src="${I}contact-btn-appeler.svg" alt="">
        <img class="cf-ico" src="${I}contact-appeler.svg" alt="">
        <p class="cf-label" style="left:4px">Appeler</p>
      </div>
      <div class="cf-action" style="left:178px">
        <img class="cf-btn" src="${I}contact-btn-gris.svg" alt="">
        <img class="cf-ico" src="${I}contact-message.svg" alt="">
        <p class="cf-label" style="left:-1px">Message</p>
      </div>
      <div class="cf-action" style="left:278px">
        <img class="cf-btn" src="${I}contact-btn-gris.svg" alt="">
        <img class="cf-ico" src="${I}contact-video.svg" alt="">
        <p class="cf-label" style="left:10px">Vidéo</p>
      </div>

      <div class="cf-card">
        <p class="cf-kind" style="top:20px">Mobile</p>
        <p class="cf-num" style="top:40px">06 12 34 56 78</p>
        <p class="cf-kind" style="top:86px">Fixe</p>
        <p class="cf-num" style="top:106px">01 23 45 67 89</p>
      </div>
    </div>`;
  },
};

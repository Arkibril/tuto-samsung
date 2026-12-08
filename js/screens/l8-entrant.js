// Leçon 8 – appel entrant de Marie Dupont (Figma ui 268:26476 = 268:26002 = 268:26057).
// Les ronds Répondre / Refuser portent data-part="repondre" / "refuser" : on les fait glisser vers le haut.
const I = 'assets/img/';

export default {
  name: 'l8-entrant',
  bars: 'dark',
  navBg: '#f1f1f3',
  render() {
    return `<div class="scr scr-l8 scr-l8-entrant">
      <p class="in-titre">Appel entrant</p>
      <div class="in-photo"><img src="${I}l8-photo.svg" alt=""><span>M</span></div>
      <p class="in-nom">Marie Dupont</p>
      <p class="in-numero">Mobile · 06 12 34 56 78</p>
      <div class="in-rond" data-part="repondre" style="left:60px">
        <img class="in-btn" src="${I}l8-btn-repondre.svg" alt="">
        <img class="in-combine" src="${I}l8-combine.svg" alt="">
      </div>
      <p class="in-label" style="left:65.5px">Répondre</p>
      <div class="in-rond" data-part="refuser" style="left:272px">
        <img class="in-btn" src="${I}l8-btn-refuser.svg" alt="">
        <img class="in-combine" src="${I}l8-combine.svg" alt="">
      </div>
      <p class="in-label" style="left:284.5px">Refuser</p>
    </div>`;
  },
};

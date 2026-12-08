// Appli Messages ouverte sur la conversation avec Marie
// (Figma « Appli Messages – conversation avec Marie », leçon 6, frames 3a et 3b).
const I = 'assets/img/';

export default {
  name: 'l6-messages',
  bars: 'dark',
  navBg: null,
  render() {
    return `<div class="scr scr-l6-messages">
      <span class="l6m-back">‹</span>
      <img class="l6m-photo" src="${I}l6-photo-marie.svg" width="44" height="44" alt="">
      <span class="l6m-initial">M</span>
      <p class="l6m-name">Marie</p>
      <p class="l6m-num">06 12 34 56 78</p>
      <p class="l6m-day">Aujourd'hui</p>
      <div class="l6m-bubble">Coucou ! On passe dimanche ?</div>
      <p class="l6m-time">9:12</p>
      <div class="l6m-input">Écrire un message</div>
    </div>`;
  },
};

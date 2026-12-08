// Paramètres > Écran (Figma : clair 329:14860, sombre 329:15341).
// p.dark : mode sombre choisi (fond noir, cartes foncées, rond bleu sous « Sombre », barres à icônes blanches).
const I = 'assets/img/';

// Rayons du petit soleil (Figma, 2,5 px)
const RAYS = [[48.75, 513.75], [45.82, 520.82], [38.75, 523.75], [31.68, 520.82], [28.75, 513.75], [31.68, 506.68], [38.75, 503.75], [45.82, 506.68]];

export default {
  name: 'l11-ecran',
  bars: (p) => (p.dark ? 'light' : 'dark'),
  navBg: (p) => (p.dark ? '#010101' : '#f8f5f2'),
  render(p = {}) {
    const d = p.dark ? '-sombre' : '';
    const radio = (left, chosen) => (chosen
      ? `<img class="l11-radio" src="${I}l11-radio-choisi.svg" style="left:${left}px" alt="">
      <img class="l11-point" src="${I}l11-point-radio.svg" style="left:${left + 5}px" alt="">`
      : `<img class="l11-radio" src="${I}l11-radio${d}.svg" style="left:${left}px" alt="">`);
    const sw = (top) => `<div class="l11-switch" style="top:${top}px"></div>
      <img class="l11-bouton" src="${I}l11-bouton.svg" style="top:${top + 3}px" alt="">`;
    return `<div class="scr scr-l11-ecran${p.dark ? ' dark' : ''}">
      <img class="l11-retour" src="${I}${p.dark ? 'l11-retour-sombre' : 'contact-retour'}.svg" alt="">
      <p class="l11-t l11-title">Écran</p>

      <div class="l11-carte" style="top:100px;height:336px"></div>
      <img class="l11-apercu" src="${I}l11-apercu-clair.svg" style="left:65px" alt="">
      <img class="l11-apercu" src="${I}l11-apercu-sombre.svg" style="left:256px" alt="">
      <p class="l11-t l11-choix" style="left:92px">Clair</p>
      <p class="l11-t l11-choix" style="left:270px">Sombre</p>
      ${radio(99, !p.dark)}
      ${radio(290, !!p.dark)}
      <div class="l11-sep" style="top:378px"></div>
      <p class="l11-t l11-row" style="top:394px">Programme du mode Sombre</p>

      <div class="l11-carte" style="top:450px;height:156px"></div>
      <p class="l11-t l11-row" style="top:466px">Luminosité</p>
      <img class="l11-soleil" src="${I}l11-soleil${d}.svg" alt="">
      ${RAYS.map(([x, y]) => `<img class="l11-rayon" src="${I}l11-rayon${d}.svg" style="left:${x}px;top:${y}px" alt="">`).join('')}
      <div class="l11-piste"></div>
      <div class="l11-niveau"></div>
      <img class="l11-curseur" src="${I}l11-curseur-rond${d}.svg" alt="">
      <div class="l11-sep" style="top:544px"></div>
      <p class="l11-t l11-row" style="top:563px">Luminosité adaptative</p>
      ${sw(561)}

      <div class="l11-carte" style="top:620px;height:222px"></div>
      <p class="l11-t l11-row" style="top:636px">Fluidité des mouvements</p>
      <p class="l11-t l11-val" style="top:660px">Adaptative</p>
      <div class="l11-sep" style="top:690px"></div>
      <p class="l11-t l11-row" style="top:706px">Confort visuel</p>
      <p class="l11-t l11-sub" style="top:730px">Couleurs plus chaudes le soir</p>
      <div class="l11-sepv"></div>
      ${sw(713)}
      <div class="l11-sep" style="top:760px"></div>
      <p class="l11-t l11-row" style="top:776px">Mode d'écran</p>
      <p class="l11-t l11-val" style="top:800px">Vif</p>
    </div>`;
  },
};

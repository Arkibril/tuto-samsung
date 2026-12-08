// Fin de leçon « Bravo ! ». Figma : leçon 2 = 268:15035 (ui de 268:15001),
// leçon 5 = 268:18907 (ui de 268:18873). Paramètres : p.lesson = 2 ou 5, ou p.text = phrase de la leçon ;
// p.nextLabel = autre libellé du 2e bouton, centré et sans flèche (fin de la dernière leçon : « Terminer »).
const I = 'assets/img/';

const DONE = {
  2: "Vous savez maintenant allumer l'écran et déverrouiller votre téléphone.",
  5: 'Vous savez maintenant utiliser les 3 boutons du bas et retrouver vos applications.',
};

export default {
  name: 'fin',
  bars: 'dark',
  navBg: null,
  render(p = {}) {
    const text = p.text || DONE[p.lesson] || DONE[2];
    return `<div class="scr scr-fin">
      <div class="fin-bandeau"></div>
      <div class="fin-content">
        <img class="fin-illus" src="${I}fin-pouce-leve.jpg" alt="">
        <p class="fin-title">Bravo !</p>
        <p class="fin-body">${text}</p>
        <p class="fin-body fin-strong">Vous pouvez recommencer quand vous voulez.</p>
      </div>
      <button type="button" class="fin-btn fin-restart" data-btn="recommencer">
        <img class="fin-restart-ico" src="${I}fin-recommencer.svg" alt="">
        <span class="fin-restart-txt">Recommencer la leçon</span>
      </button>
      <button type="button" class="fin-btn fin-next" data-btn="suivante">
        ${p.nextLabel
          ? `<span class="fin-next-txt fin-next-solo">${p.nextLabel}</span>`
          : `<span class="fin-next-txt">Leçon suivante</span>
        <img class="fin-next-arrow" src="${I}fleche-droite.svg" alt="">`}
      </button>
    </div>`;
  },
};

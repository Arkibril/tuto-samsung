// Volet des notifications (Figma « Volet – Notifications », leçon 6, section 268:19418).
//  p.list = 'all'      : les 4 cartes (la 1re, Marie, porte data-part="notif" : on l'efface au doigt) ;
//           'cleared'  : Marie est effacée, les 3 autres cartes remontent d'un cran ;
//           'clearing' : « Effacer » touché, les 3 cartes partent vers la droite ;
//           'none'     : plus aucune carte.
// Heure en direct (comme l'écran verrouillé) ; date courte « lun. 16 nov. » calculée à l'affichage.
const I = 'assets/img/';

const CARDS = [
  ['msg', 'Marie', '9:12', 'Coucou ! On passe dimanche ?'],
  ['phone', 'Appel manqué', '8:47', 'Docteur Martin'],
  ['cal', 'Agenda', '8:00', 'Rendez-vous médecin à 14 h'],
  ['photo', 'Photos', '7:30', "Vos souvenirs d'il y a 1 an"],
];

function card([ico, title, time, msg], i, part) {
  return `<div class="l6-card"${part ? ' data-part="notif"' : ''} style="top:${132 + i * 86}px">
      <span class="l6-card-ico"><img src="${I}l6-ico-${ico}.svg" width="24" height="24" alt=""></span>
      <span class="l6-card-txt">
        <span class="l6-card-head"><b>${title}</b><i>${time}</i></span>
        <span class="l6-card-msg">${msg}</span>
      </span>
      <img class="l6-card-more" src="${I}l6-deplier.svg" width="24" height="24" alt="">
    </div>`;
}

/** En-tête commun aux deux volets : grande heure + date courte. */
export function voletHead() {
  const date = new Date().toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  return `<div class="l6-head"><span class="l6-clock" data-bind="clock">9:30</span><span class="l6-date">${date}</span></div>`;
}

export default {
  name: 'l6-volet',
  bars: 'dark',
  navBg: null,
  render(p = {}) {
    const list = p.list || 'all';
    const cards = list === 'all'
      ? CARDS.map((c, i) => card(c, i, i === 0)).join('')
      : list === 'none' ? '' : CARDS.slice(1).map((c, i) => card(c, i, false)).join('');
    return `<div class="scr scr-l6-volet">
      ${voletHead()}
      <div class="l6-cards is-${list}">${cards}</div>
      <div class="l6-pill" style="left:14px;width:248px">Paramètres des notifications</div>
      <div class="l6-pill" style="left:274px;width:124px">Effacer</div>
    </div>`;
  },
};

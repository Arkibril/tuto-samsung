// Leçon 9 : la photo en grand de la leçon 4 (l4-photo), avec ce qui change dans la leçon 9. Paramètres :
//   p.t         = les 6 miniatures (lettres de PHOTOS), comme dans chaque écran Figma ;
//   p.liked     = cœur rouge et plein (Figma 268:28784 « Favori (rempli) ») ;
//   p.sheet     = 'partager' : fenêtre Partager (268:29452) ; 'supprimer' : fenêtre « Déplacer vers la Corbeille » (268:29987) ;
//   p.corbeille = la photo ouverte depuis la Corbeille (268:31560) : pas d'outils en haut à droite,
//                 barre « Restaurer / Supprimer » en bas ; p.toast = message « L'image a été restaurée. » (268:31742).
import photo from './l4-photo.js';

const I = 'assets/img/';

// Texte centré sur un point (les textes Figma sont en largeur automatique : on garde leur milieu)
const mid = (cx, y, text, cls = '') => `<p class="l9-mid ${cls}" style="left:${cx - 80}px;top:${y}px">${text}</p>`;

// [rond x, nom, milieu du nom] — Figma : ronds de 60 à y 606, pastille de l'appli en bas à droite
const PROCHES = [[30, 'Marie', 61], [127, 'Jean', 157.5], [224, 'Sophie', 255.5], [321, 'Dr Martin', 353]];
// [x, image, nom, milieu du nom] — icônes de 56 à y 722
const APPLIS = [[32, 'l9-p-quickshare.svg', 'Quick Share', 62.5], [129, 'apps-whatsapp.png', 'WhatsApp', 159], [226, 'icon-messages.png', 'Messages', 255.5], [323, 'app-gmail.png', 'Gmail', 351.5]];

const PARTAGER = `<div class="l9-sombre"></div>
  <div class="l9-ps-fond"></div>
  <p class="l9-ps-titre">1 image</p>
  <p class="l9-ps-taille">815 Ko</p>
  <p class="l9-ps-options">Options  ›</p>
  <div class="l9-ps-apercu" style="left:164px"></div>
  <div class="l9-ps-apercu" style="left:266px;opacity:.5"></div>
  <i class="l9-ps-coche-fond"></i><img class="l9-ps-coche" src="${I}l9-p-coche.svg" alt="">
  <i class="l9-ps-rond"></i>
  <i class="l9-ps-sep" style="top:594px"></i><i class="l9-ps-sep" style="top:708px"></i>
  ${PROCHES.map(([x, nom, cx]) => `<div class="l9-ps-proche" style="left:${x}px">${nom[0]}</div>
  ${mid(cx, 674, nom, 'l9-ps-nom')}<i class="l9-ps-pastille" style="left:${x + 42}px"></i>`).join('')}
  ${APPLIS.map(([x, src, nom, cx]) => `<img class="l9-ps-appli" src="${I}${src}" alt="" style="left:${x}px">${mid(cx, 786, nom, 'l9-ps-nom')}`).join('')}`;

const SUPPRIMER = `<div class="l9-sombre"></div>
  <div class="l9-del-fond"></div>
  <p class="l9-del-question">Déplacer cet élément vers la Corbeille ?</p>
  <p class="l9-del-annuler">Annuler</p>
  <i class="l9-del-sep"></i>
  <p class="l9-del-ok">Déplacer vers la Corbeille</p>`;

const CORBEILLE = `<div class="l9-cb-barre"></div>
  <img class="l9-cb-ico" src="${I}l9-r-restaurer.svg" alt="" style="left:144px">${mid(158, 822, 'Restaurer', 'l9-cb-txt')}
  <img class="l9-cb-ico" src="${I}l9-r-supprimer.svg" alt="" style="left:244px">${mid(258, 822, 'Supprimer', 'l9-cb-txt')}`;

const TOAST = `<div class="l9-toast"></div>${mid(211, 729, 'L\'image a été restaurée.', 'l9-toast-txt')}`;

export default {
  ...photo,
  name: 'l9-photo',
  render(p = {}) {
    let h = photo.render({ thumbs: p.t })
      .replace('class="scr scr-l4-photo"', `class="scr scr-l4-photo scr-l9-photo${p.corbeille ? ' l9-corb' : ''}"`);
    if (p.liked) h = h.replace('l4-v-favori.svg', 'l9-v-favori-plein.svg');
    const over = (p.corbeille ? CORBEILLE : '') + (p.toast ? TOAST : '') + (p.sheet === 'partager' ? PARTAGER : p.sheet === 'supprimer' ? SUPPRIMER : '');
    const end = h.lastIndexOf('</div>');
    return `${h.slice(0, end)}${over}${h.slice(end)}`;
  },
  mount() {},
};

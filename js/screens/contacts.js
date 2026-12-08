// Contacts – la liste (leçon 5).
// Figma : 268:19102 = haut de la liste ({}), 406:17875 = après défilement, Marie Dupont en haut
// ({ scrolled: true }), 268:18391 = retour depuis la fiche de Marie : haut de la liste avec
// seulement 5 contacts ({ short: true }).
// La zone qui défile commence sous le titre (y 170) et s'arrête au fond de la barre du bas
// (y 869). Le moteur translate [data-part="scroll"] pendant le glissé : le décalage « scrolled »
// est posé avec `top` pour ne pas entrer en conflit avec son `transform`.
const I = 'assets/img/';

// Hauteur d'une ligne (pas entre deux photos dans Figma) et décalage de l'état « scrolled ».
const ROW = 78;
export const SCROLL_OFFSET = 2 * ROW; // 156 px : Marie passe de y 341 à y 185

// [initiale, x de l'initiale dans la pastille (Figma), nom, nom en Medium (comme Figma), identifiant]
const CONTACTS = [
  ['D', 16, 'Dr Martin', true, 'dr-martin'],
  ['J', 18, 'Jean (mon fils)', false, 'jean'],
  ['M', 18.5, 'Marie Dupont', false, 'marie'],
  ['P', 18, 'Pharmacie', false, 'pharmacie'],
  ['S', 18.5, 'Sophie', false, 'sophie'],
  ['T', 18, 'Thomas (voisin)', false, 'thomas'],
  ['V', 17.5, 'Valérie', false, 'valerie'],
  ['Y', 17.5, 'Yves', false, 'yves'],
];

export default {
  name: 'contacts',
  bars: 'dark',
  navBg: '#f8f5f2',
  render(p = {}) {
    const list = p.short ? CONTACTS.slice(0, 5) : CONTACTS;
    const top = p.scrolled ? -SCROLL_OFFSET : 0;
    const rows = list.map(([letter, lx, name, medium, id], i) => `
          <div class="ct-row" data-contact="${id}" style="top:${i * ROW}px">
            <div class="ct-avatar"><img src="${I}contacts-photo.svg" alt=""><span style="left:${lx}px">${letter}</span></div>
            <p class="ct-name${medium ? ' medium' : ''}">${name}</p>
            <p class="ct-type">Mobile</p>
          </div>`).join('');
    return `<div class="scr scr-contacts">
      <div class="ct-search">
        <img class="ct-loupe" src="${I}contacts-loupe.svg" alt="">
        <p class="ct-search-txt">Rechercher des contacts</p>
      </div>
      <p class="ct-title">Contacts</p>
      <div class="ct-viewport">
        <div class="ct-list" data-part="scroll" style="top:${top}px; height:${list.length * ROW}px">${rows}
        </div>
      </div>
    </div>`;
  },
};

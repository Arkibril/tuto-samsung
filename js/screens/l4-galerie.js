// Galerie : grille des photos (Figma ui 268:16794 ; défilée de 208 px : 358:16624).
// p.scrolled = grille défilée (« 15 nov. » en haut). p.grid = autre ordre des photos, une chaîne par rangée
// (de haut en bas, mêmes hauteurs que ROWS) : Figma les mélange d'un écran à l'autre (leçon 9). Le bloc [data-part=grid] suit le doigt (leçon 4, étapes 3 et 3b) ;
// le décalage de l'état défilé est porté par l'enfant .l4g-inner, pour que le glisser parte de la bonne position.
const I = 'assets/img/';
export const PHOTOS = { a: 'l4-photo-a.jpg', b: 'l4-photo-b.jpg', c: 'l4-photo-c.jpg', d: 'l4-photo-d.jpg', e: 'l4-photo-e.jpg' };
const COLS = [0, 104, 207, 311];
// [haut de la rangée, photos de gauche à droite]
const ROWS = [[142, 'abcb'], [246, 'cd'], [404, 'deab'], [508, 'cbcd'], [612, 'deab'], [716, 'cbcd'], [820, 'deab'], [924, 'badc'], [1028, 'ecec']];
const TABS = [
  ['photos', 'Photos', 33, 26],
  ['albums', 'Albums', 111, 103],
  ['collections', 'Collections', 189, 171],
  ['menu', 'Menu', 267, 264],
];

export default {
  name: 'l4-galerie',
  bars: 'dark',
  navBg: '#f8f5f2',
  render(p = {}) {
    const rows = p.grid ? p.grid.map((row, i) => [ROWS[i][0], row]) : ROWS;
    const photos = rows.flatMap(([y, row]) => [...row].map((k, i) =>
      `<div class="l4g-photo" style="left:${COLS[i]}px;top:${y}px;background-image:url(${I}${PHOTOS[k]})"></div>`)).join('');
    const tabs = TABS.map(([id, label, ix, lx], i) => `
        <img class="l4g-tab-ico" src="${I}l4-g-${id}.svg" alt="" style="left:${ix}px">
        <p class="l4g-tab-txt${i === 0 ? ' on' : ''}" style="left:${lx}px">${label}</p>`).join('');
    return `<div class="scr scr-l4-galerie">
      <div class="l4g-scroll" data-part="grid">
        <div class="l4g-inner" style="top:${p.scrolled ? -208 : 0}px">
          <img class="l4g-top" src="${I}l4-g-nuage.svg" alt="" style="left:274px">
          <img class="l4g-top" src="${I}l4-g-loupe.svg" alt="" style="left:320px">
          <img class="l4g-top" src="${I}l4-g-plus.svg" alt="" style="left:366px">
          <p class="l4g-date" style="top:108px">Aujourd’hui</p>
          <p class="l4g-date" style="top:370px">15 nov.</p>
          ${photos}
        </div>
      </div>
      <div class="l4g-sb"></div>
      <div class="l4g-tabs">
        <div class="l4g-tab-on"></div>${tabs}
      </div>
    </div>`;
  },
};

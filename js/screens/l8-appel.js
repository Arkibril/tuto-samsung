// Leçon 8 – appel en cours avec Marie Dupont.
//  p.state = 'appel' : ça sonne, « Appel… » (Figma ui 268:26385) ;
//  sinon : la personne a décroché, chronomètre « 00:12 » (268:25795 = 268:25916).
//  p.hp = true : haut-parleur activé, rond bleu et libellé en gras (268:26903).
const I = 'assets/img/';

// [x du bouton, y du bouton, image, libellé] ; icône 28 px à +21, libellé centré, 77 px sous le bouton
const BOUTONS = [
  [61, 495, 'ajouter', 'Ajouter un appel'],
  [171, 495, 'muet', 'Muet'],
  [281, 495, 'video', 'Appel vidéo'],
  [61, 611, 'hp', 'Haut-parleur'],
  [171, 611, 'clavier', 'Clavier'],
  [281, 611, 'attente', 'Attente'],
];

export default {
  name: 'l8-appel',
  bars: 'dark',
  navBg: null,
  render(p = {}) {
    const btns = BOUTONS.map(([x, y, ico, label]) => {
      const on = ico === 'hp' && p.hp;
      return `
      <img class="ap-btn" src="${I}${on ? 'l8-btn-hp-on' : 'l8-btn-gris'}.svg" alt="" style="left:${x}px;top:${y}px">
      <img class="ap-ico" src="${I}l8-${on ? 'hp-on' : ico}.svg" alt="" style="left:${x + 21}px;top:${y + 21}px">
      <p class="ap-label${on ? ' on' : ''}" style="left:${x - 25}px;top:${y + 77}px">${label}</p>`;
    }).join('');
    return `<div class="scr scr-l8 scr-l8-appel">
      <p class="ap-etat">${p.state === 'appel' ? 'Appel…' : '00:12'}</p>
      <p class="ap-nom">Marie Dupont</p>
      <p class="ap-numero">Mobile  06 12 34 56 78</p>
      ${btns}
      <img class="ap-raccrocher" src="${I}l8-btn-raccrocher.svg" alt="">
      <img class="ap-combine" src="${I}l8-combine.svg" alt="">
    </div>`;
  },
};

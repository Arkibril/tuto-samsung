// Galerie : une photo en grand (Figma ui 268:17767). Paramètres :
//   p.photo = 'e' (défaut, la grande photo violette) ou 'a' (la photo suivante, « Photo 2 ») ;
//   p.zoom  = photo agrandie × 1,8 après le double toucher (339:15106 : 742 × 684 en −165, 88) ;
//   p.crop  = photo recadrée au centre (étape 7, remplissage CROP ½ × ½ de Figma) ;
//   p.thumbs = les 6 miniatures, de gauche à droite (lettres de PHOTOS, défaut 'eabcbc') : Figma les mélange
//              d'un écran à l'autre (leçon 9).
// La photo porte [data-part=zoom] : le pincement à deux doigts l'agrandit.
import { PHOTOS } from './l4-galerie.js';

const I = 'assets/img/';
const THUMB_X = [24, 86, 148, 210, 272, 334];
const ACTIONS = [['favori', 63.6], ['modifier', 128.8], ['infos', 194], ['partager', 259.2], ['supprimer', 324.4]];

export default {
  name: 'l4-photo',
  bars: 'dark',
  navBg: '#ffffff',
  render(p = {}) {
    const src = PHOTOS[p.photo || 'e'];
    const cls = `l4v-photo${p.zoom ? ' zoom' : ''}${p.crop ? ' crop' : ''}`;
    return `<div class="scr scr-l4-photo">
      <div class="${cls}" data-part="zoom" style="background-image:url(${I}${src})"></div>
      <img class="l4v-back-bg" src="${I}l4-v-retour-fond.svg" alt="">
      <img class="l4v-back" src="${I}l4-v-retour.svg" alt="">
      <div class="l4v-tools"></div>
      <img class="l4v-tool" src="${I}l4-v-remaster.svg" alt="" style="left:278px">
      <img class="l4v-tool" src="${I}l4-v-oeil.svg" alt="" style="left:324px">
      <img class="l4v-more" src="${I}l4-v-plus.svg" alt="">
      ${[...(p.thumbs || 'eabcbc')].map((k, i) => `<div class="l4v-thumb" style="left:${THUMB_X[i]}px;background-image:url(${I}${PHOTOS[k]})"></div>`).join('')}
      <div class="l4v-actions"></div>
      ${ACTIONS.map(([k, x]) => `<img class="l4v-act" data-key="${k}" src="${I}l4-v-${k}.svg" alt="" style="left:${x}px">`).join('')}
    </div>`;
  },
  mount(el, p = {}) {
    // Double toucher (Smart Animate dans Figma) : la photo grandit jusqu'à sa taille agrandie
    if (p.zoom) el.querySelector('.l4v-photo').animate([{ scale: 1 / 1.8 }, { scale: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
  },
};

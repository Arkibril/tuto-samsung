// Volet des réglages rapides (Figma « Volet – Réglages rapides », leçons 6 et 7).
//  p.torch = true : le rond de la lampe est bleu (lampe allumée).
//  p.level = largeur de la barre de lumière (96 au départ, 200 une fois réglée).
// La barre de lumière porte data-part="knob" : pendant le glisser, sa largeur suit --d (voir l6.css).
import { voletHead } from './l6-volet.js';

const I = 'assets/img/';
const BLUE = '#3e82f7';
const GREY = '#e6e5ea';

// Boutons rapides : [icône, allumé ?, x, y] (ronds de 62 px)
const QUICK = [
  ['rotate', true, 36, 244], ['plane', false, 128, 244], ['torch', false, 220, 244], ['data', true, 312, 244],
  ['cast', false, 36, 318], ['battery', true, 128, 318], ['loc', true, 220, 318], ['devices', true, 312, 318],
];

function quick([ico, on, x, y], torch) {
  const isTorch = ico === 'torch';
  const lit = isTorch ? torch : on;
  const src = isTorch && torch ? 'l6-ico-torch-on' : `l6-ico-${ico}`;
  return `<span class="l6-q${isTorch ? ' l6-q-torch' : ''}" style="left:${x}px;top:${y}px;background:${lit ? BLUE : GREY}">
      <img src="${I}${src}.svg" width="32" height="32" alt=""></span>`;
}

function pill(x, y, ico, size, round, title, sub) {
  return `<div class="l6-pill2" style="left:${x}px;top:${y}px">
      <span class="l6-pill2-c" style="background:${round}"><img src="${I}${ico}.svg" width="${size}" height="${size}" alt=""></span>
      <span class="l6-pill2-t"><b>${title}</b>${sub ? `<i>${sub}</i>` : ''}</span>
    </div>`;
}

export default {
  name: 'l6-reglages',
  bars: 'dark',
  navBg: null,
  render(p = {}) {
    const torch = !!p.torch;
    const level = Number(p.level) || 96;
    return `<div class="scr scr-l6-reglages">
      ${voletHead()}
      <img class="l6-top" src="${I}l6-modifier.svg" width="28" height="28" alt="" style="left:268px">
      <img class="l6-top" src="${I}l6-marche-arret.svg" width="28" height="28" alt="" style="left:314px">
      <img class="l6-top" src="${I}l6-parametres.svg" width="28" height="28" alt="" style="left:360px">

      ${pill(14, 134, 'l6-ico-wifi', 28, BLUE, 'Wi-Fi', 'Maison')}
      ${pill(213, 134, 'l6-ico-bt', 28, BLUE, 'Bluetooth', 'Montre')}

      <div class="l6-quick"></div>
      ${QUICK.map((q) => quick(q, torch)).join('')}
      <span class="l6-grab"></span>

      <div class="l6-bar" style="top:416px">
        <div class="l6-bar-fill l6-bri" data-part="knob" style="--w:${level}px"></div>
        <img src="${I}l6-ico-sun.svg" width="28" height="28" alt="" style="left:22px;top:22px">
      </div>
      <span class="l6-sq" style="top:416px;background:${BLUE}"><img src="${I}l6-ico-moon.svg" width="32" height="32" alt=""></span>

      <div class="l6-bar" style="top:500px">
        <div class="l6-bar-fill" style="width:150px"></div>
        <img src="${I}l6-ico-note.svg" width="28" height="28" alt="" style="left:22px;top:22px">
      </div>
      <span class="l6-sq l6-sq-line" style="top:500px"><img src="${I}l6-ico-mute.svg" width="32" height="32" alt=""></span>

      <div class="l6-music">
        <img src="${I}l6-ico-play.svg" width="26" height="26" alt="" style="left:28px;top:27px">
        <span class="l6-music-t">Écouter le dernier morceau</span>
        <img src="${I}l6-ico-output.svg" width="28" height="28" alt="" style="left:332px;top:26px">
      </div>

      ${pill(14, 678, 'l6-ico-cast2', 26, GREY, 'Smart View', "Répliquer l'écran")}
      ${pill(213, 678, 'l6-ico-modes', 26, GREY, 'Modes', '')}
    </div>`;
  },
};

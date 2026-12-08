// Dessin secret (Figma 268:14491) : cadenas, consigne, 9 points, « Urgence ».
// Le tracé (exemple orange et doigt) est dessiné par le moteur.
// Centres des points : x = 106 / 206 / 306, y = 400 / 500 / 600 (numérotés 1 à 9 de gauche à droite, de haut en bas).
const I = 'assets/img/';

export const PATTERN_DOTS = [400, 500, 600].flatMap((y) => [106, 206, 306].map((x) => [x, y]));

export default {
  name: 'pattern',
  bars: 'light',
  navBg: '#4a423d',
  render() {
    const dots = PATTERN_DOTS.map(([x, y], i) =>
      `<div class="pat-dot" data-dot="${i + 1}" style="left:${x - 28}px;top:${y - 28}px"><i></i></div>`).join('');
    return `<div class="scr scr-pattern">
      <img class="pat-padlock" src="${I}lock-padlock.svg" alt="">
      <p class="pat-title">Dessinez votre schéma</p>
      ${dots}
      <p class="pat-sos">Urgence</p>
    </div>`;
  },
};

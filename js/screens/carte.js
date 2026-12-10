// Carte du parcours (façon « monde » de jeu) : les 10 leçons sur un chemin, numérotées.
// Une leçon est ouverte si c'est la 1re ou si la précédente est terminée ; sinon elle porte un cadenas.
// Paramètres : p.done = ids des leçons terminées (2…11), p.just = id terminé à l'instant (animation d'ouverture).
import { LESSONS } from '../progress.js';

// Centre de chaque plateforme (412 × 917), de la leçon 1 (en bas) à la 10 (en haut), en zigzag.
export const POS = [[92, 770], [318, 704], [100, 638], [312, 572], [94, 506], [320, 440], [98, 374], [314, 308], [94, 242], [318, 176]];
const GOAL = [104, 150];

/** Chemin en S entre deux points, qui part et arrive à l'horizontale. */
function road(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const mx = (ax + bx) / 2;
    d += ` C${mx} ${ay} ${mx} ${by} ${bx} ${by}`;
  }
  return d;
}

const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="22" rx="16" ry="5" fill="#5a4f4a" opacity=".18"/>
  <rect x="-3" y="6" width="6" height="16" rx="2" fill="#5a4f4a"/>
  <circle cx="-7" cy="2" r="11" fill="#a6492f"/><circle cx="7" cy="0" r="12" fill="#a6492f"/>
  <circle cx="0" cy="-9" r="12" fill="#fd744e"/><circle cx="-3" cy="-13" r="5" fill="#fd744e" opacity=".8"/>
</g>`;

const bush = (x, y) => `<g transform="translate(${x} ${y})">
  <circle cx="-6" cy="0" r="7" fill="#fd744e"/><circle cx="5" cy="-1" r="8" fill="#fec7b8"/><circle cx="0" cy="-5" r="6" fill="#fec7b8"/>
</g>`;

const lantern = (x, y) => `<g transform="translate(${x} ${y})">
  <circle cx="0" cy="-8" r="22" fill="url(#cr-glow)" class="cr-flicker"/>
  <rect x="-1.5" y="-4" width="3" height="16" fill="#190803"/>
  <rect x="-5" y="-14" width="10" height="11" rx="2" fill="#fd744e" stroke="#5a4f4a" stroke-width="1.5"/>
  <path d="M-6 -14 L0 -19 L6 -14 Z" fill="#5a4f4a"/>
</g>`;

const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="18" rx="30" ry="6" fill="#190803" opacity=".5"/>
  <rect x="-20" y="-6" width="40" height="24" fill="#fff1ec" stroke="#c9c2bb"/>
  <rect x="-20" y="-6" width="40" height="5" fill="#fae8e4"/>
  <path d="M-25 -4 L0 -26 L25 -4 Z" fill="#a6492f"/><path d="M-25 -4 L0 -26 L0 -4 Z" fill="#4f1e10"/>
  <rect x="-13" y="2" width="9" height="8" rx="1" fill="#fd744e"/><rect x="4" y="2" width="9" height="16" rx="1" fill="#5a4f4a"/>
  <circle cx="-8.5" cy="6" r="14" fill="url(#cr-glow)" opacity=".6"/>
</g>`;

/** Arrivée : coupe sur un socle ; elle s'allume quand tout est fini. */
const goal = (lit) => `<g transform="translate(${GOAL[0]} ${GOAL[1]})" class="${lit ? 'cr-goal-lit' : ''}">
  <circle cx="0" cy="-6" r="34" fill="url(#cr-glow)" opacity="${lit ? 1 : 0.35}"/>
  <ellipse cx="0" cy="14" rx="26" ry="9" fill="#a69c95"/><ellipse cx="0" cy="10" rx="26" ry="9" fill="#c9c2bb"/>
  <rect x="-4" y="-4" width="8" height="12" fill="${lit ? '#a6492f' : '#a69c95'}"/>
  <path d="M-14 -24 H14 V-16 C14 -6 6 -2 0 -2 C-6 -2 -14 -6 -14 -16 Z" fill="${lit ? '#fd744e' : '#c9c2bb'}"/>
  <path d="M-14 -20 C-22 -20 -22 -10 -12 -9 M14 -20 C22 -20 22 -10 12 -9" fill="none" stroke="${lit ? '#fd744e' : '#c9c2bb'}" stroke-width="3"/>
  <path d="M0 -20 L2.4 -15.5 L7 -15 L3.5 -12 L4.4 -7.5 L0 -9.8 L-4.4 -7.5 L-3.5 -12 L-7 -15 L-2.4 -15.5 Z" fill="${lit ? '#fff1ec' : '#f8f5f2'}"/>
</g>`;

function world(done) {
  const all = done.length === LESSONS.length;
  return `<svg class="cr-world" width="412" height="917" viewBox="0 0 412 917" aria-hidden="true">
  <defs>
    <linearGradient id="cr-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8f5f2"/><stop offset="1" stop-color="#f8f5f2"/>
    </linearGradient>
    <linearGradient id="cr-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8f5f2"/><stop offset="1" stop-color="#fae8e4"/>
    </linearGradient>
    <radialGradient id="cr-glow"><stop offset="0" stop-color="#fd744e" stop-opacity=".35"/><stop offset="1" stop-color="#fd744e" stop-opacity="0"/></radialGradient>
    <radialGradient id="cr-patch"><stop offset="0" stop-color="#fec7b8" stop-opacity=".45"/><stop offset="1" stop-color="#fec7b8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="412" height="917" fill="url(#cr-sky)"/>
  <path d="M0 150 C40 128 90 132 140 146 C190 160 230 128 290 132 C340 136 380 150 412 142 V917 H0 Z" fill="url(#cr-ground)"/>
  <path d="M0 150 C40 128 90 132 140 146 C190 160 230 128 290 132 C340 136 380 150 412 142" fill="none" stroke="#fec7b8" stroke-width="3"/>
  ${[[70, 300, 110], [330, 380, 120], [120, 560, 130], [300, 690, 120], [80, 820, 120], [340, 220, 100]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cr-patch)"/>`).join('')}
  <path class="cr-river" d="M-10 594 L150 594 C185 594 190 565 206 545 C222 525 235 527 262 527 L422 527" fill="none" stroke="#a69c95" stroke-width="34"/>
  <path d="M-10 594 L150 594 C185 594 190 565 206 545 C222 525 235 527 262 527 L422 527" fill="none" stroke="#c9c2bb" stroke-width="26"/>
  <path d="${road([...POS, GOAL])}" fill="none" stroke="#a6492f" stroke-width="34" stroke-linecap="round" opacity=".12" transform="translate(0 4)"/>
  <path d="${road([...POS, GOAL])}" fill="none" stroke="#fd744e" stroke-width="32" stroke-linecap="round"/>
  <path d="${road([...POS, GOAL])}" fill="none" stroke="#fec7b8" stroke-width="26" stroke-linecap="round"/>
  <path d="${road([...POS, GOAL])}" fill="none" stroke="#fff1ec" stroke-width="14" stroke-dasharray="9 7" stroke-linecap="round" opacity=".7"/>
  <g transform="translate(204 541) rotate(30)">
    <rect x="-36" y="-17" width="72" height="34" rx="3" fill="#4f1e10"/>
    ${[-30, -20, -10, 0, 10, 20, 30].map((x) => `<rect x="${x - 4}" y="-16" width="8" height="32" fill="#a6492f" stroke="#4f1e10" stroke-width="1"/>`).join('')}
    <rect x="-38" y="-21" width="76" height="5" rx="2" fill="#5a4f4a"/><rect x="-38" y="16" width="76" height="5" rx="2" fill="#5a4f4a"/>
  </g>
  ${goal(all)}
  ${house(392, 154, 0.7)}${house(352, 826)}
  ${tree(262, 838, 0.9)}${tree(24, 772)}${tree(26, 494, 0.9)}${tree(24, 360)}${tree(26, 226, 0.85)}${tree(390, 690)}${tree(392, 425, 0.9)}${tree(390, 296)}${tree(388, 572, 0.8)}
  ${bush(206, 638)}${bush(206, 374)}${bush(24, 646)}${bush(392, 352)}
  ${lantern(206, 712)}${lantern(206, 448)}${lantern(206, 316)}
</svg>`;
}

const LOCK = '<path d="M-4.5 -1 V-4 A4.5 4.5 0 0 1 4.5 -4 V-1" fill="none" stroke="#fff" stroke-width="2.2"/><rect x="-6.5" y="-1.5" width="13" height="9.5" rx="2" fill="#fff"/>';
const CHECK = '<path d="M-5 0.5 L-1.5 4 L5.5 -3.5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>';

function node(l, i, done, just, k) {
  const [x, y] = POS[i];
  // k = nombre de leçons finies dans l'ordre : une seule leçon ouverte, toutes les suivantes fermées (même finies hors ordre)
  const state = i < k ? 'done' : i === k ? 'now' : 'locked';
  const fresh = just && state === 'now' && LESSONS[i - 1]?.id === just; // vient de s'ouvrir
  const stamp = just === l.id; // vient d'être terminée
  const badge = state === 'done'
    ? `<g class="cr-badge${stamp ? ' cr-pop' : ''}" transform="translate(124 12)"><circle r="12" fill="#190803" stroke="#fff" stroke-width="2"/>${CHECK}</g>`
    : state === 'locked' || fresh
      ? `<g class="cr-badge${fresh ? ' cr-unlock' : ''}" transform="translate(124 12)"><circle r="12" fill="#5a4f4a" stroke="#fff" stroke-width="2"/>${LOCK}</g>`
      : '';
  return `<div class="cr-lvl cr-${state}${fresh ? ' cr-fresh' : ''}" style="left:${x - 88}px;top:${y - 30}px"
    data-level="${l.n}" data-start="${l.start}"${state === 'locked' ? ` data-locked="1" data-prev="${LESSONS[k].n}" data-prev-title="${LESSONS[k].title}"` : ''}
    aria-label="Leçon ${l.n} : ${l.title}${state === 'locked' ? ' (fermée)' : state === 'done' ? ' (terminée)' : ''}">
    ${state === 'now' ? '<span class="cr-here">Touchez ici</span>' : ''}
    <svg class="cr-plat" width="176" height="72" viewBox="0 0 176 72">
      ${state === 'now' ? '<ellipse class="cr-glowring" cx="88" cy="34" rx="58" ry="38" fill="url(#cr-glow)"/>' : ''}
      <ellipse class="cr-side" cx="88" cy="39" rx="40" ry="26"/>
      <ellipse class="cr-top" cx="88" cy="31" rx="40" ry="26"/>
      <ellipse class="cr-inner" cx="88" cy="31" rx="29" ry="18"/>
      ${state === 'now' ? '<ellipse class="cr-ring" cx="88" cy="31" rx="44" ry="29"/>' : ''}
      <text class="cr-num" x="88" y="32">${l.n}</text>
      ${badge}
    </svg>
    <p class="cr-name">${l.title}</p>
  </div>`;
}

export default {
  name: 'carte',
  bars: 'dark',
  navBg: '#f8f5f2',
  render(p = {}) {
    const done = p.done || [];
    let n = LESSONS.findIndex((l) => !done.includes(l.id));
    if (n < 0) n = LESSONS.length;
    return `<div class="scr scr-carte">
      ${world(done)}
      <div class="cr-head">
        <p class="cr-title">Votre parcours</p>
        <div class="cr-prog">
          <div class="cr-bar"><i style="width:${(n / LESSONS.length) * 100}%"></i></div>
          <span>${n === LESSONS.length ? 'Tout est fini, bravo !' : `${n} leçon${n > 1 ? 's' : ''} sur ${LESSONS.length}`}</span>
        </div>
      </div>
      ${LESSONS.map((l, i) => node(l, i, done, p.just, n)).join('')}
    </div>`;
  },
};

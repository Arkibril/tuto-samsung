// Leçon 8 « Les appels » (Figma, section 268:25247)
// Téléphone → clavier → 10 chiffres → appel (haut-parleur, raccrocher) → appel entrant (répondre, refuser)
// → appel manqué → contacts → appeler un proche → Fin.

// ---------- Le numéro composé ----------
// Dans Figma, chaque chiffre touché s'ajoute au numéro en haut de l'écran (variable « numero »).
// Le moteur ne transmet pas la touche à l'étape suivante : chaque touche mène donc à une étape « qui écrit »
// (l8.d{N}-{chiffre}, l8.num-{chiffre}) qui retient le chiffre ici puis affiche le clavier.
// Sans chiffre retenu (étape ouverte directement), on reprend le numéro de Figma.
const FIGMA = '0612345678';
let digits = [];
const typed = (n) => Array.from({ length: n }, (_, i) => digits[i] ?? FIGMA[i]).join('');

// Touches du clavier = « Zone touche » Figma (104 × 76) ; data-key sur la touche → effet appuyé
const COL = [37, 154, 270];
const KEYS = [['1', 0, 0], ['2', 1, 0], ['3', 2, 0], ['4', 0, 1], ['5', 1, 1], ['6', 2, 1], ['7', 0, 2], ['8', 1, 2], ['9', 2, 2], ['0', 1, 3]];
const keyZones = (to) => KEYS.map(([k, c, r]) => ({ r: [COL[c], 322 + r * 80, 104, 76], g: 'tap', key: k, go: `${to}-${k}`, tr: 'NONE' })); // clavier : zéro latence

const ARROW_DOWN = ['M15.6 6C15.6 22.6667 15.6 39.3333 15.6 56', 'M6 38.4L15.6 56L25.2 38.4'];
const ARROW_UP = ['M15.6 142C15.6 96.6667 15.6 51.3333 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'];

/** « Taper le Ne chiffre » (268:27268 … 268:28483) : le clavier montre les N−1 chiffres déjà tapés. */
const digit = (n) => ({
  screen: 'l8-clavier',
  p: () => ({ typed: typed(n - 1) }),
  ov: 0.65,
  hole: ['r', 36, 318, 340, 330, 24],
  bubble: {
    at: 'top', box: [16, 666, 380, 199],
    title: n === 1 ? '1er chiffre' : `${n}e chiffre`,
    text: n === 1 ? 'Touchez un chiffre, n’importe lequel. Il s’écrit en haut de l’écran.'
      : n === 10 ? 'Touchez un dernier chiffre. Le numéro est complet.'
        : `Touchez le ${n}e chiffre. Il s’ajoute au numéro en haut.`,
    back: [n === 1 ? 'l8.compose' : `l8.d${n - 1}`],
  },
  zones: keyZones(n === 10 ? 'l8.num' : `l8.d${n + 1}`),
  hint: 'key',
});

const NUM = {
  screen: 'l8-clavier',
  p: () => ({ typed: typed(10) }),
  ov: 0.65,
  hole: ['r', 20, 204, 372, 88, 20],
  bubble: {
    at: 'top', box: [16, 312, 380, 305],
    title: 'Le numéro apparaît',
    text: 'Les chiffres touchés s’écrivent en haut de l’écran. Vérifiez que c’est le bon numéro.',
    why: 'Ne pas se tromper de personne.',
    back: ['l8.d10'], next: ['l8.call'],
  },
  hint: 'next',
};

const steps = {
  // 268:25248 « Ouvrir le Téléphone »
  'l8.intro': {
    screen: 'home',
    ov: 0.65,
    hole: ['r', 9, 759, 96, 104, 24],
    contour: ['r', 4, 758, 106, 106, 24],
    bubble: {
      at: 'top', box: [16, 424, 380, 210],
      title: 'Ouvrir le téléphone',
      text: 'Touchez « Téléphone », en bas à gauche de l’écran.',
      why: 'C’est par là que l’on appelle quelqu’un.',
    },
    arrows: [{ r: [67, 685, 82, 89], d: ['M76 6C62.4667 40.3333 39.1333 65.6667 6 82', 'M17.5 65.6L6 82L26 82.9'] }],
    hand: { kind: 'tap', x: 20.5, y: 775 },
    // Figma : zone 8,5 / 773 (décalée de 14 px sous l'icône) → on prend le cadre du trou, qui couvre l'icône
    zones: [{ r: [9, 759, 96, 104], g: 'tap', go: 'l8.clavier', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  // 268:25323 « Ouvrir le clavier » (appli ouverte sur Récents)
  'l8.clavier': {
    screen: 'l8-tel',
    ov: 0.65,
    hole: ['e', 82, 780, 84, 64],
    bubble: {
      at: 'top', box: [16, 427, 380, 329],
      title: 'Ouvrir le clavier',
      text: 'Touchez « Clavier », en bas à gauche. Un clavier avec des chiffres apparaît.',
      why: 'Appeler un numéro qui n’est pas dans vos contacts.',
      back: ['l8.intro', 'SLIDE_OUT-RIGHT'],
    },
    hand: { kind: 'tap', x: 88, y: 770 },
    zones: [{ r: [82, 780, 84, 64], g: 'tap', go: 'l8.compose', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  // 268:25488 « Composer un numéro » : on repart d'un numéro vide
  'l8.compose': {
    screen: 'l8-clavier',
    p: () => {
      digits = [];
      return { typed: '' };
    },
    ov: 0.65,
    hole: ['r', 36, 318, 340, 330, 24],
    bubble: {
      at: 'top', box: [16, 56, 380, 231],
      title: 'Composer un numéro',
      text: 'Touchez des chiffres, n’importe lesquels. C’est seulement pour essayer.',
      back: ['l8.clavier'], next: ['l8.d1'],
    },
    hint: 'next',
  },
  // 268:27139 « Le numéro apparaît »
  'l8.num': NUM,
  // 268:25616 « Lancer l'appel »
  'l8.call': {
    screen: 'l8-clavier',
    p: () => ({ typed: typed(10) }),
    ov: 0.65,
    hole: ['e', 150, 634, 112, 112],
    bubble: {
      at: 'top', box: [16, 251, 380, 273],
      title: 'Appeler',
      text: 'Touchez le gros bouton vert. Le téléphone appelle la personne.',
      why: 'Lancer l’appel quand le numéro est bon.',
      back: ['l8.num'],
    },
    arrows: [{ r: [190, 568, 32, 62], d: ARROW_DOWN }],
    hand: { kind: 'tap', x: 170, y: 654 },
    zones: [{ r: [150, 634, 112, 112], g: 'tap', go: 'l8.sonne', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  // 268:26332 « Ça sonne – attendre que la personne décroche » (Suivant dans Figma, pas de délai)
  'l8.sonne': {
    screen: 'l8-appel',
    p: { state: 'appel' },
    ov: 0.65,
    hole: ['r', 24, 50, 364, 136, 24],
    bubble: {
      at: 'bottom', box: [16, 353, 380, 288],
      title: 'Ça sonne…',
      text: 'Attendez. Quand la personne décroche, un chronomètre apparaît sous son nom. Vous pouvez parler !',
      why: 'Savoir que l’appel a commencé.',
      back: ['l8.call', 'SLIDE_OUT-RIGHT'], next: ['l8.hp'],
    },
    hint: 'next',
  },
  // 268:25742 « Mettre le haut-parleur »
  'l8.hp': {
    screen: 'l8-appel',
    p: {},
    ov: 0.65,
    hole: ['r', 44, 603, 104, 112, 24],
    bubble: {
      at: 'bottom', box: [16, 74, 380, 288],
      title: 'Le haut-parleur',
      text: 'Touchez « Haut-parleur ». Vous entendez sans coller le téléphone à l’oreille.',
      why: 'Parler les mains libres, ou mieux entendre.',
      back: ['l8.sonne'],
    },
    arrows: [{ r: [75.5, 467, 41, 132], d: ['M34.8713 126C15.6046 87.1333 12.938 47.1333 26.8713 6', 'M30.4 25.7L26.9 6L12.2 19.5'] }],
    hand: { kind: 'tap', x: 60, y: 623 },
    zones: [{ r: [44, 603, 104, 112], g: 'tap', go: 'l8.hpon', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  // 268:26850 « Le haut-parleur est activé (comment le savoir) »
  'l8.hpon': {
    screen: 'l8-appel',
    p: { hp: true },
    ov: 0.65,
    hole: ['r', 44, 603, 104, 112, 24],
    bubble: {
      at: 'bottom', box: [16, 81, 380, 288],
      title: 'Le haut-parleur est activé',
      text: 'Comment le savoir ? Le rond est devenu bleu et la voix sort fort. Touchez-le encore pour revenir à l’oreille.',
      why: 'Savoir comment vous entendez la personne.',
      back: ['l8.hp'], next: ['l8.raccrocher'],
    },
    hint: 'next',
  },
  // 268:25863 « Raccrocher »
  'l8.raccrocher': {
    screen: 'l8-appel',
    p: {},
    ov: 0.65,
    hole: ['e', 150, 713, 112, 112],
    bubble: {
      at: 'top', box: [16, 335, 380, 273],
      title: 'Raccrocher',
      text: 'Touchez le gros bouton rouge. L’appel s’arrête.',
      why: 'Finir la conversation.',
      back: ['l8.hpon'],
    },
    arrows: [{ r: [190, 647, 32, 62], d: ARROW_DOWN }],
    hand: { kind: 'tap', x: 170, y: 733 },
    zones: [{ r: [150, 713, 112, 112], g: 'tap', go: 'l8.fini', tr: 'SLIDE_OUT-RIGHT' }],
    hint: 'tap',
  },
  // 268:26975 « L'appel est terminé (comment le savoir) »
  'l8.fini': {
    screen: 'l8-termine',
    ov: 0.65,
    hole: ['e', 24, 44, 364, 142],
    bubble: {
      at: 'top', box: [16, 322, 380, 337],
      title: 'L’appel est terminé',
      text: 'Comment le savoir ? C’est écrit « Appel terminé » sous le nom. Après quelques secondes, l’écran se ferme tout seul.',
      why: 'Être sûr d’avoir bien raccroché.',
      back: ['l8.raccrocher', 'SLIDE_IN-LEFT'], next: ['l8.entrant'],
    },
    hint: 'next',
  },
  // 268:26457 « Le téléphone sonne (explication) »
  'l8.entrant': {
    screen: 'l8-entrant',
    ov: 0.65,
    hole: ['e', 53, 64, 306, 322],
    contour: ['e', 52, 64, 308, 322],
    bubble: {
      at: 'top', box: [16, 400, 380, 329],
      title: 'Quelqu’un vous appelle',
      text: 'Le téléphone sonne et l’écran s’allume tout seul. Le nom de la personne est écrit au milieu.',
      why: 'Savoir qui vous appelle avant de répondre.',
      back: ['l8.fini'], next: ['l8.repondre'],
    },
    hint: 'next',
  },
  // 268:25983 « Répondre à un appel » : ON_DRAG Figma = on fait vraiment glisser le rond vert vers le haut.
  // Figma a 2 trous (le rond et son libellé) ; le moteur n'en dessine qu'un → le libellé est redessiné par-dessus.
  'l8.repondre': {
    screen: 'l8-entrant',
    ov: 0.65,
    hole: ['e', 44, 704, 112, 112],
    html: '<div class="l8-trou-label" style="left:44px;top:809px;width:115px"><p style="left:21.5px">Répondre</p></div>',
    bubble: {
      at: 'top', box: [16, 211, 380, 305],
      title: 'Répondre',
      text: 'Le téléphone sonne. Posez le doigt sur le rond vert. Faites-le glisser vers le haut.',
      why: 'Parler avec la personne qui vous appelle.',
      back: ['l8.entrant'],
    },
    arrows: [{ r: [84.4, 554, 32, 148], d: ARROW_UP }],
    hand: { kind: 'swipe', x: 64, y: 668.5, dy: -200 },
    // l'étape suivante montre le même écran : le rond revient à sa place (to: 0) avant de continuer
    zones: [{ r: [44, 704, 112, 112], g: 'up', drag: 'part:repondre', max: 150, to: 0, go: 'l8.refuser', tr: 'DISSOLVE' }],
    hint: 'up',
  },
  // 268:26038 « Refuser un appel »
  'l8.refuser': {
    screen: 'l8-entrant',
    ov: 0.65,
    hole: ['e', 256, 704, 112, 112],
    html: '<div class="l8-trou-label" style="left:245px;top:808px;width:115px"><p style="left:39.5px;top:2px">Refuser</p></div>',
    bubble: {
      at: 'top', box: [16, 211, 380, 329],
      title: 'Refuser',
      text: 'Vous ne voulez pas répondre ? Posez le doigt sur le rond rouge. Faites-le glisser vers le haut.',
      why: 'Arrêter la sonnerie. La personne peut laisser un message.',
      back: ['l8.repondre'],
    },
    arrows: [{ r: [296.4, 554, 32, 148], d: ARROW_UP }],
    hand: { kind: 'scroll', x: 276, y: 724, dy: -200 },
    zones: [{ r: [256, 704, 112, 112], g: 'up', drag: 'part:refuser', max: 150, go: 'l8.manque', tr: 'DISSOLVE' }],
    hint: 'up',
  },
  // 268:26093 « Rappeler un appel manqué » : zone Figma = toute la ligne de Marie Dupont
  'l8.manque': {
    screen: 'l8-tel',
    ov: 0.65,
    hole: ['r', 8, 344, 396, 62, 20],
    bubble: {
      at: 'top', box: [16, 430, 380, 361],
      title: 'Appel manqué',
      text: 'Un nom écrit en rouge = un appel que vous avez raté. Touchez le petit combiné à droite pour rappeler.',
      why: 'Rappeler quelqu’un qui a essayé de vous joindre.',
      back: ['l8.refuser'],
    },
    hand: { kind: 'tap', x: 170, y: 339 },
    zones: [{ r: [8, 344, 396, 62], g: 'tap', go: 'l8.contacts', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  // 268:26515 « Ouvrir vos contacts »
  'l8.contacts': {
    screen: 'l8-tel',
    ov: 0.65,
    hole: ['r', 246, 780, 84, 64, 20],
    bubble: {
      at: 'top', box: [16, 427, 380, 329],
      title: 'Vos contacts',
      text: 'Touchez « Contacts », en bas à droite. La liste de vos proches apparaît.',
      why: 'Retrouver un proche sans taper son numéro.',
      back: ['l8.manque'],
    },
    hand: { kind: 'tap', x: 252, y: 776 },
    zones: [{ r: [246, 780, 84, 64], g: 'tap', go: 'l8.liste', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  // 268:26680 « Choisir la personne – la liste » : la liste suit le doigt (comme l5.list)
  'l8.liste': {
    screen: 'l8-contacts',
    p: {},
    ov: 0.65,
    hole: ['r', 8, 44, 396, 349, 20],
    contour: ['r', 8, 170, 396, 223, 20],
    bubble: {
      at: 'top', box: [16, 405, 380, 393],
      title: 'Votre liste de contacts',
      text: 'En haut, la loupe sert à chercher un nom. Dessous, vos contacts sont rangés de A à Z, avec leur initiale. Glissez le doigt vers le haut pour voir la suite.',
      why: 'Trouver la bonne personne, même si la liste est longue.',
      back: ['l8.contacts'],
    },
    arrows: [{ r: [226, 184, 32, 197], color: '#fd744e', d: ['M15.6 191C15.6 129.333 15.6 67.6667 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'] }],
    hand: { kind: 'scroll', x: 264, y: 256, dy: -200 },
    zones: [{ r: [8, 170, 396, 223], g: 'up', go: 'l8.nom', tr: 'DISSOLVE', drag: 'part:scroll', max: -156, to: -156 }],
    hint: 'up',
  },
  // 406:18072 « Choisir la personne – toucher le nom »
  'l8.nom': {
    screen: 'l8-contacts',
    p: { scrolled: true },
    ov: 0.65,
    hole: ['r', 8, 166, 396, 84, 20],
    bubble: {
      at: 'top', box: [16, 567, 380, 231],
      title: 'Touchez le nom',
      text: 'Voilà d’autres contacts. Marie Dupont est maintenant en haut : touchez son nom.',
      back: ['l8.liste'],
    },
    hand: { kind: 'tap', x: 290, y: 173 },
    zones: [{ r: [8, 166, 396, 84], g: 'tap', go: 'l8.appeler', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  // 268:26258 « Appeler un contact » (fiche de Marie Dupont)
  'l8.appeler': {
    screen: 'contact',
    ov: 0.65,
    hole: ['r', 58, 278, 96, 100, 24],
    bubble: {
      at: 'top', box: [16, 432, 380, 329],
      title: 'Appeler un proche',
      text: 'Dans vos contacts, touchez le nom de la personne. Puis touchez « Appeler ».',
      why: 'Appeler vos proches sans taper leur numéro.',
      back: ['l8.nom', 'SLIDE_OUT-RIGHT'],
    },
    arrows: [{ r: [93, 378, 31, 40], d: ['M17 34C15.6667 24.6667 14.3333 15.3333 13 6', 'M25 22L13 6L6 24.7'] }],
    hand: { kind: 'tap', x: 70, y: 282 },
    zones: [
      { r: [58, 278, 96, 100], g: 'tap', go: 'l8.fin', tr: 'DISSOLVE' },
      { r: [16, 48, 28, 28], g: 'tap', go: 'l8.nom', tr: 'SLIDE_OUT-RIGHT' },
    ],
    hint: 'tap',
  },
  // 268:27067 « Fin – Bravo, leçon terminée »
  'l8.fin': {
    screen: 'fin',
    p: { lesson: 8, text: 'Vous savez maintenant appeler, répondre et raccrocher.' },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l8.intro', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'carte', tr: 'DISSOLVE' },
    ],
    hint: 'app',
  },
};

// Les 10 chiffres (générés en boucle) : étape simple l8.dN (Retour y ramène), et ses variantes l8.dN-k
// atteintes en touchant k à l'étape d'avant (elles retiennent k comme (N−1)e chiffre).
for (let n = 1; n <= 10; n++) {
  const s = digit(n);
  steps[`l8.d${n}`] = s;
  if (n > 1) {
    for (let k = 0; k <= 9; k++) {
      steps[`l8.d${n}-${k}`] = { ...s, p: () => { digits[n - 2] = String(k); return { typed: typed(n - 1) }; } };
    }
  }
}
for (let k = 0; k <= 9; k++) {
  steps[`l8.num-${k}`] = { ...NUM, p: () => { digits[9] = String(k); return { typed: typed(10) }; } };
}

export default steps;

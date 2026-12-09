// Leçon 4 « Les gestes de base » (Figma, section 268:16654)
// Toucher, faire défiler (monter / descendre), toucher deux fois, écarter deux doigts, glisser vers la gauche,
// flèche retour, rond (accueil), appui long, glisser-déposer.
const I = 'assets/img/';
const APP_BACK = [16, 48, 28, 28]; // flèche « Retour » en haut à gauche de la photo
const GRID = [4, 294, 404, 512]; // zone de glisser de la grille (Figma : zone tactile des étapes 3 et 3b)

// Pastille orange + texte blanc (Luciole Bold 16/24), positions Figma
const pastille = ([x, y, w, h, r], [tx, ty], text) =>
  `<div class="l4-pastille" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px"></div><p class="l4-tag" style="left:${tx}px;top:${ty}px">${text}</p>`;

// Points de contact blancs des deux doigts (étape 7)
const CONTACT = 'M63.9645 40.5353C59.5662 57.9592 41.8045 68.4474 24.4651 63.9645C7.04101 59.4817 -3.44741 41.804 1.03547 24.4647C5.43378 7.04083 23.1109 -3.44737 40.5349 1.03547C57.959 5.43374 68.4474 23.196 63.9645 40.5353Z';
const contact = (x, y) => `<svg class="l4-abs" style="left:${x}px;top:${y}px" width="65" height="65" viewBox="0 0 65 65"><path d="${CONTACT}" fill="#fff"/></svg>`;

const HOLD_HINTS = {
  hold: 'Posez le doigt <b>sur Galerie</b> et gardez-le <b>sans bouger</b>.',
  'hold-short': 'Gardez le doigt posé <b>un peu plus longtemps</b> : comptez « 1, 2 ».',
};

const holdBubble = {
  at: 'bottom', box: [16, 161, 380, 288],
  title: 'Appuyer longtemps',
  text: 'Vous êtes sur l’écran d’accueil. Posez le doigt sur Galerie et ne bougez plus. Comptez « 1, 2 ». Des choix apparaissent.',
  why: 'Voir plus de choix, ou préparer le déplacement d’une appli.',
  back: ['l4.home', 'SLIDE_IN-TOP'],
};

export default {
  // 1 — Toucher une fois : ouvrir la Galerie
  'l4.intro': {
    screen: 'home',
    ov: 0.65,
    hole: ['r', 107, 598, 96, 104, 24],
    contour: ['r', 102, 597, 106, 106, 24],
    bubble: {
      at: 'top', box: [16, 155, 380, 298],
      title: 'Toucher une fois',
      text: 'Posez le bout du doigt sur l’appli Galerie, puis levez-le tout de suite. L’appli Galerie s’ouvre : ce sont vos photos.',
      why: 'Ouvrir quelque chose, ou appuyer sur un bouton.',
    },
    arrows: [{ r: [158.5, 467, 109, 140], d: ['M102.5 6C91.5667 64.4667 59.4 106.8 6 133', 'M17.5 116.7L6 133L26 133.9'] }],
    hand: { kind: 'tap', x: 118.5, y: 614 },
    zones: [{ r: [107, 598, 96, 104], g: 'tap', go: 'l4.photos', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  // 2 — Vos photos (explication)
  'l4.photos': {
    screen: 'l4-galerie',
    ov: 0.65,
    hole: ['r', 4, 100, 404, 708, 24],
    bubble: {
      at: 'bottom', box: [16, 630, 380, 231],
      title: 'Vos photos',
      text: 'Chaque petit carré est une photo. Les plus récentes sont en haut. La date est écrite au-dessus.',
      back: ['l4.intro', 'SLIDE_OUT-RIGHT'],
      next: ['l4.scroll'],
    },
    hint: 'next',
  },
  // 3 — Voir plus de photos : faire monter la grille
  'l4.scroll': {
    screen: 'l4-galerie',
    ov: 0.65,
    hole: ['r', 4, 344, 404, 462, 24],
    bubble: {
      at: 'top', box: [16, 47, 380, 231],
      title: 'Voir plus de photos',
      text: 'Posez le doigt sur les photos. Faites-le monter doucement : d’autres photos apparaissent.',
      back: ['l4.photos'],
    },
    arrows: [{ r: [284.4, 324, 32, 197], d: ['M15.6 191C15.6 129.333 15.6 67.6667 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'] }],
    html: pastille([125, 420, 165, 40, 20], [139, 429], 'Monter le doigt'),
    hand: { kind: 'scroll', x: 264, y: 524, dy: -200 },
    // La grille suit le doigt, jusqu'à l'état défilé (208 px)
    zones: [{ r: GRID, g: 'swipe', dir: 'up', drag: 'part:grid', max: 208, to: -208, go: 'l4.scrollback', tr: 'DISSOLVE' }],
    hint: 'up',
  },
  // 3b — Revenir au début : faire descendre la grille
  'l4.scrollback': {
    screen: 'l4-galerie',
    p: { scrolled: true },
    ov: 0.65,
    hole: ['r', 4, 344, 404, 462, 24],
    bubble: {
      at: 'top', box: [16, 47, 380, 263],
      title: 'Revenir au début',
      text: 'D’autres photos sont apparues. Maintenant, faites descendre le doigt doucement : les premières photos reviennent.',
      back: ['l4.scroll'],
    },
    arrows: [{ r: [284.4, 400, 32, 197], d: ['M15.6 6C15.6 67.6667 15.6 129.333 15.6 191', 'M6 173.4L15.6 191L25.2 173.4'] }],
    html: pastille([86, 480, 190, 40, 20], [100, 489], 'Descendre le doigt'),
    hand: { kind: 'scroll', x: 264, y: 376, dy: 280 },
    zones: [{ r: GRID, g: 'swipe', dir: 'down', drag: 'part:grid', max: 208, to: 208, go: 'l4.open', tr: 'DISSOLVE' }],
    hint: 'down',
  },
  // 4 — Ouvrir une photo
  'l4.open': {
    screen: 'l4-galerie',
    ov: 0.65,
    hole: ['r', 96, 396, 117, 117, 24],
    bubble: {
      at: 'top', box: [16, 77, 380, 305],
      title: 'Ouvrir une photo',
      text: 'Choisissez une photo. Touchez-la une fois, comme pour ouvrir l’appli. Elle s’affiche en grand.',
      why: 'Regarder une photo en grand.',
      back: ['l4.scrollback'],
    },
    hand: { kind: 'tap', x: 118.5, y: 418.5 },
    zones: [{ r: [96, 396, 117, 117], g: 'tap', go: 'l4.viewer', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  // 5 — La photo en grand (explication des 5 boutons)
  'l4.viewer': {
    screen: 'l4-photo',
    ov: 0.65,
    hole: ['r', 37, 758, 338, 68, 24],
    bubble: {
      at: 'bottom', box: [16, 424, 380, 320],
      title: 'La photo en grand',
      text: 'Votre photo s’affiche en grand. En bas, 5 boutons : l’aimer, la modifier, voir ses infos, l’envoyer ou la jeter.',
      why: 'Envoyer une photo à vos proches, ou la supprimer.',
      back: ['l4.open', 'SLIDE_OUT-RIGHT'],
      next: ['l4.double'],
    },
    zones: [{ r: APP_BACK, g: 'tap', go: 'l4.open', tr: 'SLIDE_OUT-RIGHT' }],
    hint: 'next',
  },
  // 6 — Toucher deux fois (6b « 1er toucher » fusionnée : le moteur attend le 2e toucher)
  'l4.double': {
    screen: 'l4-photo',
    ov: 0.65,
    hole: ['r', 8, 232, 396, 370, 16],
    bubble: {
      at: 'bottom', box: [16, -49, 380, 320],
      title: 'Toucher deux fois',
      text: 'Tapez 2 fois très vite sur la photo, comme pour frapper à une porte. La photo devient plus grande.',
      back: ['l4.viewer'],
    },
    arrows: [{ r: [190, 472, 32, 70], d: ['M15.6001 66.9345C15.6001 45.645 15.6001 24.3555 15.6001 3.06592', 'M25.2 12.0586L15.6 3.06592L6 12.0586'] }],
    html: pastille([234, 378, 61, 32, 16], [244, 384], '2 fois'),
    hand: { kind: 'double', x: 170, y: 394 },
    zones: [
      { r: [8, 232, 396, 370], g: 'double', go: 'l4.zoomed', tr: 'DISSOLVE' },
      { r: APP_BACK, g: 'tap', go: 'l4.viewer', tr: 'SLIDE_OUT-RIGHT' },
    ],
    hint: 'double',
  },
  // 6c — La photo est agrandie
  'l4.zoomed': {
    screen: 'l4-photo',
    p: { zoom: true },
    bubble: {
      at: 'bottom', box: [16, 520, 380, 320],
      title: 'La photo est agrandie',
      text: 'Bravo ! Vous voyez la photo de plus près. Pour la remettre à sa taille, il suffit de toucher encore deux fois.',
      why: 'Lire un petit texte ou voir un visage de plus près.',
      back: ['l4.double'],
      next: ['l4.pinch'],
    },
    zones: [{ r: APP_BACK, g: 'tap', go: 'l4.viewer', tr: 'SLIDE_OUT-RIGHT' }],
    hint: 'next',
  },
  // 7 — Voir en plus gros : écarter deux doigts
  'l4.pinch': {
    screen: 'l4-photo',
    p: { crop: true },
    ov: 0.65,
    hole: ['r', 8, 232, 396, 370, 24],
    bubble: {
      at: 'bottom', box: [16, 525.7, 380, 288],
      title: 'Voir en plus gros',
      text: 'Posez 2 doigts sur l’image. Écartez-les doucement. L’image devient plus grosse.',
      back: ['l4.double'],
    },
    arrows: [
      { r: [74, 470, 84, 84], color: '#fd744e', d: ['M78 6C54 30 30 54 6 78', 'M11.6 58.7998L6 77.9998L25.2 72.3998'] },
      { r: [262, 282, 84, 84], color: '#fd744e', d: ['M6 78C30 54 54 30 78 6', 'M72.3998 25.2L77.9998 6L58.7998 11.6'] },
    ],
    html: contact(208, 345) + contact(146, 423),
    // main-pinch.svg = export Figma du groupe « Main – geste » avec son ombre (198,9 × 248,8, groupe en 20,47, 11,11)
    hand: { kind: 'pinch', x: 160.4, y: 359.3, m: [['main-pinch.svg', -20.47, -11.11, 198.89, 248.84]] },
    zones: [
      { r: [8, 232, 396, 370], g: 'pinch', go: 'l4.swipe', tr: 'DISSOLVE' },
      { r: APP_BACK, g: 'tap', go: 'l4.double', tr: 'SLIDE_OUT-RIGHT' },
    ],
    hint: 'pinch',
  },
  // 8 — Photo suivante : glisser vers la gauche
  'l4.swipe': {
    screen: 'l4-photo',
    ov: 0.65,
    hole: ['r', 8, 232, 396, 396, 16],
    bubble: {
      at: 'bottom', box: [16, -57, 380, 296],
      title: 'Photo suivante',
      text: 'Posez le doigt sur la photo. Glissez vers la gauche, comme pour tourner une page.',
      back: ['l4.pinch'],
    },
    arrows: [{ r: [74, 414.4, 197, 32], d: ['M191 15.6001C129.333 15.6001 67.6667 15.6001 6 15.6001', 'M23.6 6L6 15.6L23.6 25.2'] }],
    html: '<p class="l4-tag" style="left:109px;top:470px">Photo suivante</p>',
    // Variante Figma « 8 · Glisser – Photo suivante » : doigt à droite, main retournée (export l4-main-glisser.svg)
    hand: { kind: 'scroll', x: 218.5, y: 394, dx: -220, w: 128, h: 112, f: [55.5, 0], m: [['l4-main-glisser.svg', -31.38, 18.67, 125.41, 109.97]] },
    zones: [
      { r: [0, 232, 404, 396], g: 'swipe', dir: 'left', drag: 'part:zoom', fly: true, slideIn: true, go: 'l4.next', tr: 'NONE' } /* demandé : seule la photo change */,
      { r: APP_BACK, g: 'tap', go: 'l4.pinch', tr: 'SLIDE_OUT-RIGHT' },
    ],
    hint: 'left',
  },
  // 8b — Voici la photo suivante (glisser vers la droite = photo précédente)
  'l4.next': {
    screen: 'l4-photo',
    p: { photo: 'a' },
    bubble: {
      at: 'bottom', box: [16, 545, 380, 320],
      title: 'Voici la photo suivante',
      text: 'Bravo ! En glissant le doigt vers la gauche, la photo d’à côté est arrivée. Glissez vers la droite pour revenir à la précédente.',
      why: 'Regarder toutes ses photos, une par une.',
      back: ['l4.swipe', 'PUSH-RIGHT'],
      next: ['l4.back'],
    },
    zones: [{ r: [0, 232, 412, 300], g: 'swipe', dir: 'right', drag: 'part:zoom', fly: true, slideIn: true, go: 'l4.swipe', tr: 'NONE' }],
    hint: 'next',
  },
  // 9 — Revenir en arrière : la flèche de la barre du bas
  'l4.back': {
    screen: 'l4-photo',
    p: { photo: 'a' },
    ov: 0.65,
    hole: ['e', 276, 863, 60, 60],
    bubble: {
      at: 'bottom', box: [16, 522, 380, 288],
      title: 'Revenir en arrière',
      text: 'Touchez la flèche, en bas à droite. Vous revenez à toutes vos photos.',
      why: 'Corriger une erreur, ou sortir d’une page.',
      back: ['l4.next'],
    },
    arrows: [{ r: [306, 824, 40, 40], d: ['M34 6C24.6667 15.3333 15.3333 24.6667 6 34', 'M11.6 14.7998L6 33.9998L25.2 28.3998'] }],
    hand: { kind: 'nav', x: 270, y: 813 },
    zones: [
      { nav: 'back', g: 'tap', go: 'l4.home', tr: 'SLIDE_OUT-RIGHT' },
      { r: APP_BACK, g: 'tap', go: 'l4.next', tr: 'SLIDE_OUT-RIGHT' },
    ],
    hint: 'nav',
  },
  // 10 — Revenir au début : le rond de la barre du bas
  'l4.home': {
    screen: 'l4-galerie',
    ov: 0.65,
    hole: ['e', 176, 863, 60, 60],
    bubble: {
      at: 'bottom', box: [16, 490, 380, 320],
      title: 'Revenir au début',
      text: 'Touchez le rond, en bas au milieu. Vous revenez à l’écran de départ, avec tous vos dessins.',
      why: 'Vous êtes perdu ? Ce bouton vous ramène toujours au début.',
      back: ['l4.back', 'SLIDE_IN-LEFT'],
    },
    arrows: [{ r: [190.4, 824, 32, 40], d: ['M15.6001 6C15.6001 15.3333 15.6001 24.6667 15.6001 34', 'M6 16.3999L15.6 33.9999L25.2 16.3999'] }],
    hand: { kind: 'nav', x: 170, y: 812 },
    zones: [{ nav: 'home', g: 'tap', go: 'l4.hold', tr: 'SLIDE_OUT-BOTTOM' }],
    hint: 'nav',
  },
  // 11 — Appuyer longtemps sur Galerie (11b « doigt posé, on attend » fusionnée : 1,3 s comme dans Figma)
  'l4.hold': {
    screen: 'home',
    ov: 0.65,
    hole: ['r', 14, 461, 320, 250, 24],
    bubble: holdBubble,
    html: pastille([182.5, 598, 42, 32, 16], [192.5, 604], '2 s'),
    // Variante Figma « 11 · Appuyer longtemps » : main qui pointe + horloge (export l4-main-appui.svg)
    hand: { kind: 'hold', x: 118.5, y: 614, m: [['l4-main-appui.svg', -7.92, -6.4, 186.19, 149.63]] },
    zones: [{ r: [116, 611, 78, 78], g: 'hold', ms: 1300, go: 'l4.menu', tr: 'DISSOLVE' }],
    hint: 'hold',
    hints: HOLD_HINTS,
  },
  // 11c — Le menu de l'appui long apparaît ; on passe seul au déplacement (2,5 s) ou en touchant l'écran
  'l4.menu': {
    screen: 'l4-home-menu',
    ov: 0.65,
    hole: ['r', 14, 461, 320, 250, 24],
    // demandé : pas de passage seul ni « toucher n'importe où », un bouton « Suivant »
    bubble: {
      ...holdBubble,
      box: [16, 113, 380, 336],
      title: 'Des choix apparaissent',
      text: 'Bravo ! Vous avez gardé le doigt appuyé : des choix sont apparus sur Galerie.',
      back: ['l4.hold'],
      next: ['l4.drag'],
    },
    zones: [],
    hint: 'next',
  },
  // 12 — Déplacer : glisser-déposer Galerie jusqu'au rond en pointillés
  'l4.drag': {
    screen: 'l4-home-edit',
    ov: 0.65,
    hole: ['r', 108, 596, 196, 104, 24],
    bubble: {
      at: 'top', box: [16, 187, 380, 337],
      title: 'Déplacer',
      text: 'Gardez le doigt sur Galerie. Sans le lever, glissez jusqu’au rond en pointillés. Puis levez le doigt : l’appli est rangée.',
      why: 'Ranger vos applis où vous voulez.',
      back: ['l4.hold'],
    },
    html: `<img class="l4-abs" src="${I}l4-trajet.svg" alt="" style="left:150px;top:556px;width:120px;height:60px">
      <svg class="l4-abs" style="left:226px;top:622px" width="56" height="56" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="26.5" stroke="#fd744e" stroke-width="3" stroke-dasharray="6 5"/></svg>`,
    hand: { kind: 'drag', x: 118.5, y: 624, dx: 99, dy: 0, carry: ['l4-galerie-soulevee.svg', -2.5, -13, 78, 78] },
    zones: [{ r: [116, 611, 78, 78], g: 'drag', part: 'galerie', hold: 500, target: [226, 622, 56, 56], to: [99, 0], go: 'l4.range', tr: 'DISSOLVE' }],
    hint: 'drag',
  },
  // 12b — demandé : montrer que les deux applis ont échangé leur place, puis « Suivant »
  'l4.range': {
    screen: 'home',
    p: { swap: true },
    bubble: {
      at: 'top', box: [16, 187, 380, 296],
      title: 'C’est rangé !',
      text: 'Bravo ! Galerie et Play Store ont échangé leur place.',
      why: 'Mettre vos applis préférées où vous les trouvez facilement.',
      back: ['l4.drag'],
      next: ['l4.fin'],
    },
    zones: [],
    hint: 'next',
  },
  'l4.fin': {
    screen: 'fin',
    p: { lesson: 4, text: 'Vous savez maintenant toucher, faire défiler, zoomer et glisser.' },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l4.intro', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'carte', tr: 'DISSOLVE' },
    ],
    hint: 'app',
  },
};

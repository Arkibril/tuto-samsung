// Leçon 5 « Les 3 boutons du bas » (Figma, section 268:18162)
const UP_DRAWER = ['M15.6 256C15.6 172.667 15.6 89.3333 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'];
const ARROW_HOME = { r: [190, 824, 32, 40], d: ['M15.6001 6C15.6001 15.3333 15.6001 24.6667 15.6001 34', 'M6 16.3999L15.6 33.9999L25.2 16.3999'] };

const drawer = (back, go) => ({
  screen: 'home',
  ov: 0.55,
  bubble: {
    at: 'top', box: [16, 21, 380, 329],
    title: 'Toutes les applications',
    text: 'Sur l’écran de départ, posez le doigt au milieu. Faites-le monter vers le haut.',
    why: 'Trouver une application qui n’est pas sur l’écran de départ.',
    back,
  },
  arrows: [{ r: [190, 364, 32, 262], d: UP_DRAWER }],
  hand: { kind: 'swipe', x: 170, y: 568, dy: -280 },
  // « au milieu » : on accepte un départ un peu à côté de la colonne Figma
  zones: [{ r: [146, 334, 120, 386], g: 'up', pad: 60, go, tr: 'SLIDE_IN-TOP', drag: 'next' }],
  hint: 'up',
});

const goHome = (screen, p, back, go) => ({
  screen,
  p,
  ov: 0.65,
  hole: ['e', 176, 863, 60, 60],
  bubble: {
    at: 'bottom', box: [16, 490, 380, 320],
    title: 'Revenir au début',
    text: 'Touchez le rond, en bas au milieu. Vous revenez à l’écran de départ, avec tous vos dessins.',
    why: 'Vous êtes perdu ? Ce bouton vous ramène toujours au début.',
    back,
  },
  arrows: [ARROW_HOME],
  hand: { kind: 'nav', x: 170, y: 812 },
  zones: [{ nav: 'home', g: 'tap', go, tr: 'SLIDE_OUT-BOTTOM' }],
  hint: 'nav',
});

export default {
  'l5.intro': {
    screen: 'home',
    ov: 0.65,
    hole: ['r', 60, 869, 292, 48, 24],
    bubble: {
      at: 'bottom', box: [16, 458, 380, 344],
      title: 'Les 3 boutons du bas',
      text: 'Ces 3 boutons sont toujours en bas de l’écran. Ils servent à se déplacer dans le téléphone.',
      why: '3 traits : voir ce qui est ouvert. Rond : revenir au début. Flèche : revenir en arrière.',
      next: ['l5.drawer'],
    },
    arrows: [{ r: [190, 816, 32, 52], d: ['M15.6 6C15.6 19.3333 15.6 32.6667 15.6 46', 'M6 28.3999L15.6 45.9999L25.2 28.3999'] }],
    hint: 'next',
  },
  'l5.drawer': drawer(['l5.intro'], 'l5.contacts'),
  'l5.contacts': {
    screen: 'apps',
    ov: 0.65,
    hole: ['r', 24, 240, 80, 96, 24],
    bubble: {
      at: 'bottom', box: [16, 557, 380, 288],
      title: 'Ouvrir les Contacts',
      text: 'Pour essayer les 3 boutons, ouvrons une appli. Touchez « Contacts ».',
      why: 'Retrouver vos proches.',
      back: ['l5.drawer', 'SLIDE_OUT-BOTTOM'],
    },
    hand: { kind: 'tap', x: 28, y: 242 },
    zones: [{ r: [16, 232, 96, 112], g: 'tap', go: 'l5.list', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  'l5.list': {
    screen: 'contacts',
    p: {},
    ov: 0.65,
    hole: ['r', 8, 44, 396, 349, 20],
    contour: ['r', 8, 170, 396, 223, 20],
    bubble: {
      at: 'top', box: [16, 405, 380, 393],
      title: 'Votre liste de contacts',
      text: 'En haut, la loupe sert à chercher un nom. Dessous, vos contacts sont rangés de A à Z, avec leur initiale. Glissez le doigt vers le haut pour voir la suite.',
      why: 'Trouver la bonne personne, même si la liste est longue.',
      back: ['l5.contacts', 'SLIDE_OUT-RIGHT'],
    },
    arrows: [{ r: [226, 184, 32, 197], color: '#FD4D1B', d: ['M15.6 191C15.6 129.333 15.6 67.6667 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'] }],
    hand: { kind: 'scroll', x: 264, y: 256, dy: -200 },
    // La liste suit le doigt (156 px au plus = décalage de l'état « défilé »)
    zones: [{ r: [8, 170, 396, 223], g: 'up', go: 'l5.name', tr: 'DISSOLVE', drag: 'part:scroll', max: -156, to: -156 }],
    hint: 'up',
  },
  'l5.name': {
    screen: 'contacts',
    p: { scrolled: true },
    ov: 0.65,
    hole: ['r', 8, 166, 396, 84, 20],
    bubble: {
      at: 'top', box: [16, 567, 380, 231],
      title: 'Touchez le nom',
      text: 'Voilà d’autres contacts. Marie Dupont est maintenant en haut : touchez son nom.',
      back: ['l5.list'],
    },
    hand: { kind: 'tap', x: 290, y: 173 },
    zones: [{ r: [8, 166, 396, 84], g: 'tap', go: 'l5.back', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  'l5.back': {
    screen: 'contact',
    ov: 0.65,
    hole: ['e', 276, 863, 60, 60],
    bubble: {
      at: 'bottom', box: [16, 522, 380, 288],
      title: 'Revenir en arrière',
      text: 'Touchez la flèche, en bas à droite. Vous revenez à l’écran d’avant.',
      why: 'Corriger une erreur, ou sortir d’une page.',
      back: ['l5.name', 'SLIDE_OUT-RIGHT'],
    },
    arrows: [{ r: [306, 824, 40, 40], d: ['M34 6C24.6667 15.3333 15.3333 24.6667 6 34', 'M11.6 14.7998L6 33.9998L25.2 28.3998'] }],
    hand: { kind: 'nav', x: 270, y: 813 },
    zones: [
      { nav: 'back', g: 'tap', go: 'l5.home', tr: 'SLIDE_OUT-RIGHT' },
      { r: [16, 48, 28, 28], g: 'tap', go: 'l5.name', tr: 'SLIDE_OUT-RIGHT' },
    ],
    hint: 'nav',
  },
  // Retour depuis la fiche : on retrouve la liste comme on l'avait laissée (défilée)
  'l5.home': goHome('contacts', { scrolled: true }, ['l5.back', 'SLIDE_IN-LEFT'], 'l5.recents'),
  'l5.recents': {
    screen: 'home',
    ov: 0.65,
    hole: ['e', 76, 863, 60, 60],
    bubble: {
      at: 'bottom', box: [16, 522, 380, 288],
      title: 'Voir ce qui est ouvert',
      text: 'Touchez les 3 petits traits, en bas à gauche. Vous voyez tout ce que vous avez ouvert.',
      why: 'Retourner vite à quelque chose que vous utilisiez.',
      back: ['l5.home', 'SLIDE_IN-TOP'],
    },
    arrows: [{ r: [74, 824, 32, 40], d: ['M6 6C12.6667 15.3333 19.3333 24.6667 26 34', 'M8 25.3001L26 34.0001L23.6 14.1001'] }],
    hand: { kind: 'nav', x: 70, y: 813 },
    zones: [{ nav: 'recents', g: 'tap', go: 'l5.close', tr: 'SLIDE_IN-TOP' }],
    hint: 'nav',
  },
  'l5.close': {
    screen: 'recents',
    ov: 0.65,
    hole: ['r', 70, 96, 272, 480, 30],
    bubble: {
      at: 'bottom', box: [16, 541, 380, 320],
      title: 'Fermer une application',
      text: 'Posez le doigt sur la grande image. Faites-la monter vers le haut. Elle disparaît.',
      back: ['l5.recents', 'SLIDE_OUT-BOTTOM'],
    },
    arrows: [{ r: [190, 169, 32, 157], color: '#FD4D1B', d: ['M15.6001 151C15.6001 102.667 15.6001 54.3333 15.6001 6', 'M25.2 23.6L15.6 6L6 23.6'] }],
    hand: { kind: 'swipe', x: 170, y: 268, dy: -200 },
    zones: [{ r: [76, 103, 260, 460], g: 'up', go: 'l5.home2', tr: 'DISSOLVE', drag: 'part:card' }],
    hint: 'up',
  },
  'l5.home2': goHome('recents', { app: 'messages' }, ['l5.close'], 'l5.drawer2'),
  'l5.drawer2': drawer(['l5.home2', 'SLIDE_IN-TOP'], 'l5.apps'),
  'l5.apps': {
    screen: 'apps',
    ov: 0.65,
    hole: ['r', 12, 128, 388, 336, 24],
    bubble: {
      at: 'bottom', box: [16, 479, 380, 328],
      title: 'Toutes vos applications',
      text: 'Elles sont rangées dans l’ordre de l’alphabet (A, B, C…). Touchez celle que vous voulez ouvrir.',
      why: 'Tout retrouver au même endroit.',
      back: ['l5.drawer2', 'SLIDE_OUT-BOTTOM'],
    },
    // N'importe quelle appli de la grille (4 × 5) fait finir la leçon
    zones: [{ r: [16, 130, 380, 550], g: 'tap', go: 'l5.fin', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l5.fin': {
    screen: 'fin',
    p: { lesson: 5 },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l5.intro', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'l6.intro', tr: 'SLIDE_IN-LEFT' },
    ],
    hint: 'app',
  },
};

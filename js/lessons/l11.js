// Leçon 11 « Passer en mode sombre » (Figma, section 329:14324)
// Paramètres : même écran que la leçon 10 (l10-param). Écran clair / sombre : l11-ecran (p.dark).
const UP_DRAWER = ['M15.6 256C15.6 172.667 15.6 89.3333 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'];
// Flèche courbe sous un aperçu (Clair ou Sombre), qui monte vers le rond à cocher
const CURVE = ['M34.5 40C22.1 32.07 15.43 20.73 14.5 6', 'M25.1 22.9L14.5 6L6 24.1'];

const RETOUR = [16, 48, 28, 28]; // flèche « < » de l'appli, en haut à gauche
const retour = (go, tr = 'DISSOLVE') => ({ r: RETOUR, g: 'tap', go, tr });

export default {
  'l11.intro': {
    screen: 'home',
    ov: 0.55,
    bubble: {
      at: 'top', box: [16, 220, 380, 361],
      title: 'Clair ou sombre',
      text: 'Votre téléphone peut s’afficher en clair (fond blanc) ou en sombre (fond noir). Voyons comment changer.',
      why: 'Le mode sombre fatigue moins les yeux, surtout le soir.',
      next: ['l11.drawer'],
    },
    hint: 'next',
  },
  'l11.drawer': {
    screen: 'home',
    ov: 0.55,
    bubble: {
      at: 'top', box: [16, 21, 380, 266],
      title: 'Toutes les applications',
      text: 'Sur l’écran de départ, posez le doigt au milieu. Faites-le monter vers le haut.',
      why: 'Trouver une application qui n’est pas sur l’écran de départ.',
    },
    arrows: [{ r: [190.4, 364, 32, 262], d: UP_DRAWER }],
    hand: { kind: 'swipe', x: 170, y: 568.5, dy: -280 },
    // « au milieu » : on accepte un départ un peu à côté de la colonne Figma (comme la leçon 5)
    zones: [{ r: [146, 334, 120, 386], g: 'up', pad: 60, go: 'l11.param', tr: 'SLIDE_IN-TOP', drag: 'next' }],
    hint: 'up',
  },
  'l11.param': {
    screen: 'apps',
    ov: 0.65,
    hole: ['r', 118.5, 460, 80, 96, 24],
    bubble: {
      at: 'bottom', box: [16, 589, 380, 256],
      title: 'Ouvrir les réglages',
      text: 'Touchez « Paramètres » : le dessin en forme de roue.',
      why: 'C’est ici que l’on règle tout le téléphone.',
    },
    hand: { kind: 'tap', x: 122.5, y: 462 },
    zones: [{ r: [110.5, 452, 96, 112], g: 'tap', go: 'l11.ecran', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  'l11.ecran': {
    screen: 'l10-param',
    ov: 0.65,
    hole: ['r', 8, 480, 396, 84, 20],
    bubble: {
      at: 'bottom', box: [16, 127, 380, 305],
      title: 'L’écran',
      text: 'Touchez «\u00a0Écran\u00a0». Sur certains téléphones, c’est écrit «\u00a0Affichage\u00a0».',
      why: 'Trouver le réglage clair ou sombre.',
      back: ['l11.param', 'SLIDE_OUT-RIGHT'],
    },
    arrows: [{ r: [190, 438, 32, 38], d: ['M16.4 6C16.4 14.67 16.4 23.33 16.4 32', 'M6.8 14.4L16.4 32L26 14.4'] }],
    hand: { kind: 'tap', x: 114, y: 484 },
    zones: [{ r: [8, 480, 396, 84], g: 'tap', go: 'l11.choix', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  'l11.choix': {
    screen: 'l11-ecran',
    p: {},
    ov: 0.65,
    hole: ['r', 12, 100, 388, 286, 20],
    bubble: {
      at: 'top', box: [16, 440, 380, 337],
      title: 'Le choix de l’affichage',
      text: 'En haut, deux dessins de téléphone : Clair à gauche, Sombre à droite. Le rond bleu montre le choix actuel.',
      why: 'Savoir quel affichage est choisi.',
      back: ['l11.ecran', 'SLIDE_OUT-RIGHT'],
      next: ['l11.sombre'],
    },
    zones: [retour('l11.ecran', 'SLIDE_OUT-RIGHT')],
    hint: 'next',
  },
  'l11.sombre': {
    screen: 'l11-ecran',
    p: {},
    ov: 0.65,
    hole: ['r', 240, 110, 122, 262, 20],
    bubble: {
      at: 'top', box: [16, 440, 380, 265],
      title: 'Passer en sombre',
      text: 'Touchez «\u00a0Sombre\u00a0».',
      why: 'Un écran plus doux pour les yeux, surtout le soir.',
      back: ['l11.choix'],
    },
    arrows: [{ r: [246, 374, 41, 46], d: CURVE }],
    hand: { kind: 'tap', x: 265, y: 312 },
    zones: [{ r: [240, 110, 122, 262], g: 'tap', go: 'l11.active', tr: 'DISSOLVE' }, retour('l11.choix')],
    hint: 'tap',
  },
  'l11.active': {
    screen: 'l11-ecran',
    p: { dark: true },
    ov: 0.65,
    hole: ['r', 12, 100, 388, 286, 20],
    bubble: {
      at: 'top', box: [16, 440, 380, 305],
      title: 'Le mode sombre est activé',
      text: 'Comment le savoir ? Le fond est devenu noir et le rond bleu est sous «\u00a0Sombre\u00a0».',
      why: 'Être sûr que le changement a marché.',
      back: ['l11.sombre'],
      next: ['l11.clair'],
    },
    zones: [retour('l11.sombre')],
    hint: 'next',
  },
  'l11.clair': {
    screen: 'l11-ecran',
    p: { dark: true },
    ov: 0.65,
    hole: ['r', 49, 110, 122, 262, 20],
    bubble: {
      at: 'top', box: [16, 440, 380, 273],
      title: 'Revenir en clair',
      text: 'Pour revenir comme avant, touchez «\u00a0Clair\u00a0».',
      why: 'Vous pouvez changer quand vous voulez.',
      back: ['l11.active'],
    },
    arrows: [{ r: [55, 374, 41, 46], d: CURVE }],
    hand: { kind: 'tap', x: 74, y: 312 },
    zones: [{ r: [49, 110, 122, 262], g: 'tap', go: 'l11.revenu', tr: 'DISSOLVE' }, retour('l11.active')],
    hint: 'tap',
  },
  'l11.revenu': {
    screen: 'l11-ecran',
    p: {},
    ov: 0.65,
    hole: ['r', 12, 100, 388, 286, 20],
    bubble: {
      at: 'top', box: [16, 440, 380, 297],
      title: 'Le mode clair est revenu',
      text: 'Le fond est de nouveau blanc et le rond bleu est sous «\u00a0Clair\u00a0».',
      why: 'Garder l’affichage le plus confortable pour vous.',
      back: ['l11.clair'],
      next: ['l11.fin'],
    },
    zones: [retour('l11.clair')],
    hint: 'next',
  },
  'l11.fin': {
    screen: 'fin',
    p: { lesson: 11, text: 'Vous savez maintenant passer en mode sombre, puis revenir en mode clair.', nextLabel: 'Terminer' },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l11.intro', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'o1', tr: 'SLIDE_IN-LEFT' },
    ],
    hint: 'app',
  },
};

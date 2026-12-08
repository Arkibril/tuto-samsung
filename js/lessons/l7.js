// Leçon 7 « Éteindre et redémarrer le téléphone » (Figma, section 268:21766)
// Parcours : réglages rapides → bouton marche / arrêt → Redémarrer (confirmer, déverrouiller, code)
// → Éteindre (confirmer, rallumer par appui long sur le bouton du côté, déverrouiller, code) → Urgence → 112.
const UP = ['M15.6 214C15.6 144.667 15.6 75.3333 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'];

// Clavier du code (copie de la leçon 2) : zones de 100 × 82 (colonnes x 55 / 156 / 257, rangées y 325 / 412 / 495 / 579)
const KX = [55, 156, 257];
const KY = [325, 412, 495, 579];
const KEYS = [['1', 0, 0], ['2', 1, 0], ['3', 2, 0], ['4', 0, 1], ['5', 1, 1], ['6', 2, 1], ['7', 0, 2], ['8', 1, 2], ['9', 2, 2], ['del', 0, 3], ['0', 1, 3], ['ok', 2, 3]];
function keypad({ digit, del, ok }) {
  return KEYS.map(([k, c, r]) => {
    const go = k === 'del' ? del : k === 'ok' ? ok : digit;
    return go ? { r: [KX[c], KY[r], 100, 82], g: 'tap', key: k, go: `l7.${go}`, tr: 'DISSOLVE' } : null;
  }).filter(Boolean);
}

const DIGIT_HOLE = ['r', 58, 319, 296, 340, 28];
const digit = (dots, title, text, back, keys) => ({
  screen: 'pin',
  p: { dots },
  ov: 0.65,
  hole: DIGIT_HOLE,
  bubble: { at: 'bottom', box: [16, 605, 380, 256], title, text, back },
  zones: keypad(keys),
  hint: 'key',
});

/** Les 4 chiffres du code puis « OK » (même textes après le redémarrage et après l'allumage). */
const code = (x, open, done) => ({
  [`l7.${x}1`]: digit(0, 'Votre code secret', 'Le téléphone vient de se rallumer : il demande toujours votre code. Touchez le 1er chiffre.', [`l7.${open}`, 'SLIDE_IN-BOTTOM'], { digit: `${x}2` }),
  [`l7.${x}2`]: digit(1, '2e chiffre', 'Touchez le 2e chiffre de votre code.', [`l7.${x}1`], { digit: `${x}3`, del: `${x}1` }),
  [`l7.${x}3`]: digit(2, '3e chiffre', 'Deux points sont apparus. Touchez le 3e chiffre.', [`l7.${x}2`], { digit: `${x}4`, del: `${x}2` }),
  [`l7.${x}4`]: digit(3, '4e et dernier chiffre', 'Trois ronds sont blancs. Touchez le dernier chiffre.', [`l7.${x}3`], { digit: `${x}ok`, del: `${x}3` }),
  [`l7.${x}ok`]: {
    screen: 'pin',
    p: { dots: 4 },
    ov: 0.65,
    hole: ['r', 263, 576, 88, 88, 44],
    bubble: {
      at: 'bottom', box: [16, 81, 380, 256],
      title: 'Valider le code',
      text: 'Tous les chiffres sont tapés. Touchez « OK », en bas à droite. Le téléphone s’ouvre.',
      why: 'Dire au téléphone que vous avez fini de taper.',
      back: [`l7.${x}4`],
    },
    hand: { kind: 'tap', x: 271, y: 584 },
    zones: keypad({ ok: done, del: `${x}4` }),
    hint: 'tap',
  },
});

/** Écran verrouillé après le redémarrage ou l'allumage (comme la leçon 2). */
const unlock = (back, go) => ({
  screen: 'lock',
  ov: 0.65,
  hole: ['e', 146, 716, 120, 120],
  bubble: {
    at: 'top', box: [16, 151, 380, 329],
    title: 'Ouvrir le téléphone',
    text: 'Posez le doigt en bas, sur le rond. Faites-le monter vers le haut de l’écran.',
    why: 'Entrer dans votre téléphone pour l’utiliser.',
    back,
  },
  arrows: [{ r: [190.4, 494, 32, 220], d: UP }],
  hand: { kind: 'swipe', x: 170, y: 684.5, dy: -260 },
  zones: [{ r: [146, 464, 120, 372], g: 'up', pad: 24, go, tr: 'SLIDE_OUT-TOP', drag: 'screen' }],
  hint: 'up',
});

const MENU = { screen: 'l7-menu', ov: 0.65 };
const CONFIRM_ARROW = { r: [59.7, 404, 75, 192], d: ['M10.28 186C7.41 118.87 26.74 58.87 68.28 6', 'M65 25.7L68.3 6L49.9 13.9'] };

export default {
  'l7.intro': {
    screen: 'home',
    ov: 0.65,
    hole: ['r', 208, 2, 196, 44, 22],
    bubble: {
      at: 'top', box: [16, 320, 380, 266],
      title: 'Les réglages rapides',
      text: 'Posez le doigt tout en haut, à droite de l’écran. Faites-le descendre.',
      why: 'Trouver le bouton pour éteindre ou redémarrer le téléphone.',
    },
    arrows: [{ r: [300.4, 76, 32, 230], d: ['M15.6 6C15.6 78.667 15.6 151.333 15.6 224', 'M6 206.4L15.6 224L25.2 206.4'] }],
    hand: { kind: 'scroll', x: 280, y: -10, dy: 280 },
    zones: [{ r: [8, 2, 396, 324], g: 'swipe', dir: 'down', go: 'l7.rapides', tr: 'SLIDE_IN-BOTTOM', drag: 'next' }],
    hint: 'down',
  },
  'l7.rapides': {
    screen: 'l6-reglages',
    p: { torch: false, level: 96 },
    ov: 0.65,
    hole: ['r', 8, 124, 396, 286, 44],
    bubble: {
      at: 'bottom', box: [16, 465, 380, 320],
      title: 'Des boutons rapides',
      text: 'Ces gros boutons servent à allumer la lampe, couper le son… Pas besoin d’y toucher maintenant.',
      why: 'Allumer la lampe ou couper le son en un seul geste.',
      back: ['l7.intro', 'SLIDE_OUT-TOP'], next: ['l7.bouton'],
    },
    hint: 'next',
  },
  'l7.bouton': {
    screen: 'l6-reglages',
    p: { torch: false, level: 96 },
    ov: 0.65,
    hole: ['e', 296, 56, 64, 64],
    bubble: {
      at: 'top', box: [16, 228, 380, 361],
      title: 'Le bouton pour éteindre',
      text: 'En haut à droite, il y a 3 petits dessins. Touchez celui du milieu : un rond avec un trait. C’est le bouton pour éteindre.',
      why: 'Faire apparaître les choix pour éteindre ou rallumer.',
      back: ['l7.rapides'],
    },
    arrows: [{ r: [268, 124, 69, 90], d: ['M6 84C36.2 66.733 52.2 40.733 54 6', 'M62.7 24L54 6L43.5 23'] }],
    hand: { kind: 'tap', x: 292, y: 52 },
    zones: [{ r: [296, 56, 64, 64], g: 'tap', go: 'l7.menu', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l7.menu': {
    ...MENU,
    ov: 0.5,
    hole: ['r', 44, 184, 324, 340, 32],
    bubble: {
      at: 'bottom', box: [16, 643, 380, 274],
      title: 'Quatre choix apparaissent',
      text: 'Éteindre : arrêter le téléphone.<br>Redémarrer : l’éteindre et le rallumer.<br>Urgence : appeler les secours.<br>Infos médicales : vos infos de santé pour les secours.',
      back: ['l7.bouton'], next: ['l7.redemarrer'],
    },
    arrows: [{ r: [190, 526, 32, 56], d: ['M16 50L16 6', 'M2.21 19.79L16 6L29.79 19.79'] }],
    hint: 'next',
  },
  'l7.redemarrer': {
    ...MENU,
    hole: ['e', 224, 186, 124, 124],
    bubble: {
      at: 'bottom', box: [16, 521, 380, 288],
      title: 'Redémarrer',
      text: 'Touchez ce rond. Le téléphone s’éteint, puis se rallume tout seul.',
      back: ['l7.menu'],
    },
    arrows: [{ r: [200, 310, 86, 292], d: ['M6 286L68 8', 'M51.54 18.46L68 8L78.46 24.46'] }],
    hand: { kind: 'tap', x: 250, y: 212 },
    zones: [{ r: [224, 186, 124, 124], g: 'tap', go: 'l7.confirmR', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l7.confirmR': {
    screen: 'l7-confirm',
    p: { kind: 'restart' },
    ov: 0.65,
    hole: ['e', 126, 320, 160, 160],
    bubble: {
      at: 'bottom', box: [16, 25, 380, 288],
      title: 'Confirmer',
      text: 'Touchez encore 1 fois le gros rond. Le téléphone s’éteint, puis se rallume tout seul.',
      why: 'Éviter de redémarrer par erreur.',
      back: ['l7.redemarrer'],
    },
    arrows: [CONFIRM_ARROW],
    hand: { kind: 'tap', x: 170, y: 364 },
    zones: [{ r: [126, 320, 160, 160], g: 'tap', go: 'l7.ouvrirR', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l7.ouvrirR': unlock(['l7.confirmR'], 'l7.r1'),
  ...code('r', 'ouvrirR', 'eteindre'),
  'l7.eteindre': {
    ...MENU,
    hole: ['e', 64, 186, 124, 124],
    bubble: {
      at: 'bottom', box: [16, 553, 380, 256],
      title: 'Éteindre',
      text: 'Touchez ce rond. Le téléphone s’arrête. Il ne sonne plus.',
      back: ['l7.confirmR'],
    },
    arrows: [{ r: [126, 310, 86, 292], d: ['M80 286L18 8', 'M34.46 18.46L18 8L7.54 24.46'] }],
    hand: { kind: 'tap', x: 90, y: 212 },
    zones: [{ r: [64, 186, 124, 124], g: 'tap', go: 'l7.confirmE', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l7.confirmE': {
    screen: 'l7-confirm',
    p: { kind: 'off' },
    ov: 0.65,
    hole: ['e', 126, 320, 160, 160],
    bubble: {
      at: 'bottom', box: [16, 18, 380, 288],
      title: 'Confirmer',
      text: 'Touchez encore 1 fois le gros rond. L’écran devient noir : le téléphone est éteint.',
      back: ['l7.eteindre'],
    },
    arrows: [CONFIRM_ARROW],
    hand: { kind: 'tap', x: 170, y: 364 },
    zones: [{ r: [126, 320, 160, 160], g: 'tap', go: 'l7.rallumer', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l7.rallumer': {
    screen: 'off',
    ov: 0.4,
    hole: ['r', 386, 268, 34, 114, 14],
    bubble: {
      at: 'bottom', box: [16, 537, 380, 320],
      title: 'Rallumer',
      text: 'Appuyez sur le bouton du côté et gardez le doigt dessus. Comptez « 1, 2, 3 ». L’écran s’allume.',
      why: 'Pouvoir utiliser à nouveau votre téléphone.',
      back: ['l7.confirmE'], next: ['l7.ouvrirA', 'DISSOLVE'],
    },
    arrows: [{ r: [254, 386, 126, 128], d: ['M6 122C57.7333 97.2 95.0667 58.5333 118 6', 'M119.8 25.9L118 6L102.2 18.2'] }],
    html: '<div class="l7-pastille" style="left:336px;top:226px">3 s</div>',
    // Appui long (3 s, comme la pastille) sur le bouton dessiné sur la tranche
    zones: [{ r: [386, 268, 26, 114], g: 'hold', ms: 3000, key: 'power', pad: 10, go: 'l7.ouvrirA', tr: 'DISSOLVE' }],
    hint: 'side',
    hints: { 'hold-short': 'Appuyez sur le bouton du côté et <b>gardez le doigt dessus</b>. Comptez « 1, 2, 3 ».' },
  },
  'l7.ouvrirA': unlock(['l7.rallumer'], 'l7.a1'),
  ...code('a', 'ouvrirA', 'urgence'),
  'l7.urgence': {
    ...MENU,
    hole: ['r', 38, 346, 176, 160, 28],
    bubble: {
      at: 'bottom', box: [16, 76, 380, 256],
      title: 'Urgence',
      text: 'Touchez ce rond pour appeler les pompiers ou le SAMU.',
      why: 'Seulement en cas de danger. Ça marche même sans votre code.',
      back: ['l7.ouvrirA'],
    },
    arrows: [{ r: [110, 508, 32, 94], d: ['M16 88L16 6', 'M2.21 19.79L16 6L29.79 19.79'] }],
    hand: { kind: 'tap', x: 90, y: 372 },
    zones: [{ r: [38, 346, 176, 160], g: 'tap', go: 'l7.secours', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  'l7.secours': {
    screen: 'l7-urgence',
    ov: 0.65,
    hole: ['e', 150, 624, 112, 112],
    bubble: {
      at: 'top', box: [16, 219, 380, 329],
      title: 'Appeler les secours',
      text: 'Tapez 112, puis touchez le gros bouton vert. Le 112 marche partout en Europe.',
      why: 'Joindre les secours, même sans votre code.',
      back: ['l7.urgence', 'SLIDE_OUT-RIGHT'],
    },
    arrows: [{ r: [190.4, 562, 32, 62], d: ['M15.6 6C15.6 22.667 15.6 39.333 15.6 56', 'M6 38.4L15.6 56L25.2 38.4'] }],
    hand: { kind: 'tap', x: 170, y: 644 },
    zones: [{ r: [150, 624, 112, 112], g: 'tap', go: 'l7.fin', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l7.fin': {
    screen: 'fin',
    p: { lesson: 7, text: 'Vous savez maintenant éteindre et redémarrer votre téléphone, et appeler les secours.' },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l7.intro', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'l8.intro', tr: 'SLIDE_IN-LEFT' },
    ],
    hint: 'app',
  },
};

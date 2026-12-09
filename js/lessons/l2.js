// Leçon 2 « Déverrouiller le téléphone » (Figma, section 268:14160)
const UP = ['M15.6 214C15.6 144.667 15.6 75.3333 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'];

// Clavier du code : zones de 100 × 82 (colonnes x 55 / 156 / 257, rangées y 325 / 412 / 495 / 579)
const KX = [55, 156, 257];
const KY = [325, 412, 495, 579];
const KEYS = [['1', 0, 0], ['2', 1, 0], ['3', 2, 0], ['4', 0, 1], ['5', 1, 1], ['6', 2, 1], ['7', 0, 2], ['8', 1, 2], ['9', 2, 2], ['del', 0, 3], ['0', 1, 3], ['ok', 2, 3]];
function keypad({ digit, del, ok }) {
  return KEYS.map(([k, c, r]) => {
    const go = k === 'del' ? del : k === 'ok' ? ok : digit;
    return go ? { r: [KX[c], KY[r], 100, 82], g: 'tap', key: k, go: `l2.${go}`, tr: 'NONE' } : null; // clavier : zéro latence
  }).filter(Boolean);
}

const DIGIT_HOLE = ['r', 58, 319, 296, 340, 28];
const digit = (dots, title, text, back, keys) => ({
  screen: 'pin',
  p: { dots },
  ov: 0.65,
  hole: DIGIT_HOLE,
  bubble: { at: 'bottom', box: [16, 605, 380, 256], title, text, back: [`l2.${back}`] },
  zones: keypad(keys),
  hint: 'key',
});

export default {
  'l2.v': {
    screen: 'lock',
    ov: 0.75,
    extra: 'video',
    bubble: { at: 'bottom', box: [16, 535, 380, 288], title: 'Regardez d’abord', text: 'Touchez le rond blanc au milieu. Une petite vidéo vous montre comment faire.' },
    hand: { kind: 'tap', x: 170, y: 304 },
    zones: [{ r: [146, 280, 120, 120], g: 'tap', go: 'l2.on', tr: 'DISSOLVE', light: true }],
    hint: 'video',
  },
  'l2.on': {
    screen: 'off',
    ov: 0.4,
    hole: ['r', 386, 268, 34, 114, 14],
    bubble: {
      at: 'bottom', box: [16, 537, 380, 320],
      title: 'Allumer l’écran',
      text: 'Sur le côté droit du téléphone, il y a un petit bouton. Appuyez 1 fois dessus. L’écran s’allume.',
      why: 'Réveiller le téléphone quand l’écran est tout noir.',
      back: ['l2.v'], next: ['l2.lock', 'DISSOLVE'],
    },
    arrows: [{ r: [254, 386, 126, 128], d: ['M6 122C57.7333 97.2 95.0667 58.5333 118 6', 'M119.8 25.9L118 6L102.2 18.2'] }],
    // Toucher le bouton dessiné sur la tranche marche aussi
    zones: [{ r: [386, 268, 26, 114], g: 'tap', key: 'power', pad: 10, go: 'l2.lock', tr: 'DISSOLVE' }],
    hint: 'side',
  },
  'l2.lock': {
    screen: 'lock',
    ov: 0.65,
    hole: ['e', 146, 716, 120, 120],
    bubble: {
      at: 'top', box: [16, 151, 380, 329],
      title: 'Ouvrir le téléphone',
      text: 'Posez le doigt en bas, sur le rond. Faites-le monter vers le haut de l’écran.',
      why: 'Entrer dans votre téléphone pour l’utiliser.',
      back: ['l2.on', 'DISSOLVE'],
    },
    arrows: [{ r: [190, 494, 32, 220], d: UP }],
    hand: { kind: 'swipe', x: 170, y: 684, dy: -260 },
    zones: [{ r: [146, 464, 120, 372], g: 'up', pad: 24, go: 'l2.prot', tr: 'SLIDE_OUT-TOP', drag: 'screen' }],
    hint: 'up',
  },
  'l2.prot': {
    screen: 'pin',
    p: { dots: 0 },
    ov: 0.65,
    hole: ['r', 36, 248, 340, 68, 20],
    bubble: {
      at: 'bottom', box: [16, 471, 380, 256],
      title: 'Votre téléphone est protégé',
      text: 'Pour l’ouvrir, il demande UNE de ces 3 choses : un code, un dessin ou votre doigt. Suivez celle qui s’affiche.',
      why: 'Personne d’autre que vous ne peut ouvrir votre téléphone.',
      back: ['l2.lock', 'SLIDE_IN-BOTTOM'], next: ['l2.code'],
    },
    hint: 'next',
  },
  'l2.code': {
    screen: 'pin',
    p: { dots: 0 },
    ov: 0.65,
    hole: ['r', 36, 248, 340, 68, 20],
    bubble: {
      at: 'bottom', box: [16, 439, 380, 256],
      title: 'Votre code secret',
      text: 'Le téléphone vous demande votre code PIN : les chiffres que vous avez choisis. À chaque chiffre tapé, un point apparaît en haut.',
      why: 'Vous vous trompez ? La touche ⌫ efface le dernier chiffre.',
      back: ['l2.prot'], next: ['l2.d1'],
    },
    hint: 'next',
  },
  'l2.d1': digit(0, '1er chiffre', 'Touchez le 1er chiffre de votre code, sur le clavier.', 'code', { digit: 'noted' }),
  'l2.noted': {
    screen: 'pin',
    p: { dots: 1 },
    ov: 0.65,
    hole: ['r', 150, 282, 112, 36, 18],
    bubble: {
      at: 'bottom', box: [16, 407, 380, 256],
      title: 'C’est noté !',
      text: 'Regardez en haut : un point blanc est apparu. Votre chiffre est bien pris en compte.',
      why: 'Un point, c’est un chiffre tapé. Il en faut 4.',
      back: ['l2.d1'], next: ['l2.d2'],
    },
    zones: keypad({ del: 'd1' }),
    hint: 'next',
  },
  'l2.d2': digit(1, '2e chiffre', 'Touchez le 2e chiffre de votre code.', 'noted', { digit: 'd3', del: 'd1' }),
  'l2.d3': digit(2, '3e chiffre', 'Deux points sont apparus. Touchez le 3e chiffre.', 'd2', { digit: 'd4', del: 'd2' }),
  'l2.d4': digit(3, '4e et dernier chiffre', 'Trois ronds sont blancs. Touchez le dernier chiffre.', 'd3', { digit: 'ok', del: 'd3' }),
  'l2.ok': {
    screen: 'pin',
    p: { dots: 4 },
    ov: 0.65,
    hole: ['r', 263, 576, 88, 88, 44],
    bubble: {
      at: 'bottom', box: [16, 81, 380, 256],
      title: 'Valider le code',
      text: 'Tous les chiffres sont tapés. Touchez « OK », en bas à droite. Le téléphone s’ouvre.',
      why: 'Dire au téléphone que vous avez fini de taper.',
      back: ['l2.d4'],
    },
    hand: { kind: 'tap', x: 271, y: 584 },
    zones: keypad({ ok: 'pattern', del: 'd4' }),
    hint: 'tap',
  },
  'l2.pattern': {
    screen: 'pattern',
    ov: 0.65,
    hole: ['r', 56, 350, 300, 300, 28],
    extra: 'pattern-guide',
    bubble: {
      at: 'top', box: [16, 21, 380, 329],
      title: 'Votre dessin secret',
      text: 'Posez le doigt sur le premier point. Suivez le trait orange sans lever le doigt.',
      why: 'Comme le code : une autre façon de protéger votre téléphone.',
      back: ['l2.ok'],
    },
    hand: { kind: 'pattern', x: 70, y: 364 },
    zones: [{ r: [56, 350, 300, 300], g: 'trace', pad: 20, go: 'l2.finger', tr: 'DISSOLVE' }],
    hint: 'trace',
  },
  'l2.finger': {
    screen: 'finger',
    ov: 0.65,
    hole: ['e', 151, 705, 110, 110],
    bubble: {
      at: 'top', box: [16, 260, 380, 329],
      title: 'Votre empreinte',
      text: 'Posez le pouce à plat sur ce rond. Attendez que le téléphone tremble un tout petit peu.',
      why: 'Votre pouce remplace le code. C’est plus rapide.',
      back: ['l2.pattern'],
    },
    arrows: [{ r: [190, 603, 32, 99], d: ['M15.6001 6C15.6001 35 15.6001 64 15.6001 93', 'M6 75.3999L15.6 92.9999L25.2 75.3999'] }],
    hand: { kind: 'hold', x: 170, y: 724 },
    zones: [{ r: [151, 705, 110, 110], g: 'hold', go: 'l2.bravo', tr: 'DISSOLVE' }],
    hint: 'hold',
  },
  'l2.bravo': {
    screen: 'home',
    ov: 0.6,
    hole: ['r', 8, 430, 396, 440, 24],
    bubble: {
      at: 'top', box: [16, 125, 380, 199],
      title: 'Bravo !',
      text: 'Le téléphone est ouvert. Vous pouvez maintenant l’utiliser.',
      back: ['l2.finger'], next: ['l2.fin'],
    },
    arrows: [{ r: [186, 338, 40, 120], d: ['M20 6V114', 'M8 98L20 114L32 98'] }],
    hint: 'next',
  },
  'l2.fin': {
    screen: 'fin',
    p: { lesson: 2 },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l2.v', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'carte', tr: 'DISSOLVE' },
    ],
    hint: 'app',
  },
};

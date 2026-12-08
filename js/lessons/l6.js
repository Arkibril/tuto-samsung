// Leçon 6 « Le volet de notification et les réglages rapides » (Figma, section 268:19418)
const DOWN = ['M15.6 6C15.6 78.667 15.6 151.333 15.6 224', 'M6 206.4L15.6 224L25.2 206.4'];
const UP_CLOSE = ['M15.6 196C15.6 132.667 15.6 69.333 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'];

const LEFT = [8, 80.4, 60];
const RIGHT = [208, 300.4, 280];
const VOLET = (list) => ({ screen: 'l6-volet', p: { list } });
const REGLAGES = (torch, level) => ({ screen: 'l6-reglages', p: { torch, level } });

/** Faire descendre le volet depuis le haut de l'écran (gauche : notifications, droite : réglages).
 *  x = zone (trou), ax = flèche, hx = main. */
const pullDown = (screen, [x, ax, hx], bubble, go) => ({
  screen,
  ov: 0.65,
  hole: ['r', x, 2, 196, 44, 22],
  bubble,
  arrows: [{ r: [ax, 76, 32, 230], d: DOWN }],
  hand: { kind: 'scroll', x: hx, y: -10, dy: 260 },
  zones: [{ r: [x, 2, 196, 304], g: 'swipe', dir: 'down', go, tr: 'SLIDE_IN-BOTTOM', drag: 'next' }],
  hint: 'down',
});

/** Faire remonter le volet (geste vers le haut, en bas de l'écran). */
const pushUp = (scr, bubble, go, more = []) => ({
  ...scr,
  ov: 0.55,
  bubble,
  arrows: [{ r: [190.4, 364, 32, 202], d: UP_CLOSE }],
  hand: { kind: 'swipe', x: 170, y: 504.5, dy: -230 },
  zones: [{ r: [146, 334, 120, 322], g: 'swipe', dir: 'up', go, tr: 'SLIDE_OUT-TOP', drag: 'screen' }, ...more],
  hint: 'up',
});

export default {
  'l6.intro': pullDown('home', LEFT, {
    at: 'top', box: [16, 320, 380, 266],
    title: 'Voir les nouvelles',
    text: 'Posez le doigt tout en haut de l’écran, sur l’heure. Faites-le descendre.',
    why: 'Voir d’un coup d’œil vos messages et vos appels manqués.',
  }, 'l6.notifs'),
  'l6.notifs': {
    ...VOLET('all'),
    ov: 0.65,
    hole: ['r', 8, 124, 396, 350, 24],
    bubble: {
      at: 'bottom', box: [16, 524, 380, 320],
      title: 'Les nouvelles',
      text: 'Chaque carte vous dit ce qui s’est passé : un message, un appel manqué, un rendez-vous.',
      why: 'Ne rien rater, même quand vous n’étiez pas là.',
      back: ['l6.intro', 'SLIDE_OUT-TOP'], next: ['l6.ouvrir'],
    },
    arrows: [{ r: [190.4, 478, 32, 56], d: ['M15.6 50C15.6 35.333 15.6 20.667 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'] }],
    hint: 'next',
  },
  'l6.ouvrir': {
    ...VOLET('all'),
    ov: 0.65,
    hole: ['r', 8, 126, 396, 88, 44],
    bubble: {
      at: 'bottom', box: [16, 518, 380, 256],
      title: 'Lire un message',
      text: 'Touchez une carte. Le message s’ouvre en entier.',
      why: 'Lire tout le message, ou voir qui a appelé.',
      back: ['l6.notifs'],
    },
    arrows: [{ r: [190, 218, 32, 270], d: ['M16 264C16 178 16 92 16 6', 'M25.6 23.6L16 6L6.4 23.6'] }],
    hand: { kind: 'tap', x: 170, y: 134 },
    zones: [{ r: [8, 126, 396, 88], g: 'tap', go: 'l6.message', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  'l6.message': {
    screen: 'l6-messages',
    ov: 0.65,
    hole: ['r', 16, 182, 318, 76, 16],
    bubble: {
      at: 'bottom', box: [16, 401, 380, 320],
      title: 'Le message est ouvert',
      text: 'Voilà ! En touchant la notification, le téléphone a ouvert le message directement dans l’application Messages. Vous pouvez le lire ici.',
      why: 'Lire un message tout de suite, sans chercher l’application.',
      back: ['l6.ouvrir', 'SLIDE_OUT-RIGHT'], next: ['l6.rouvrir'],
    },
    hint: 'next',
  },
  'l6.rouvrir': pullDown('l6-messages', LEFT, {
    at: 'top', box: [16, 320, 380, 274],
    title: 'Rouvrir le volet',
    text: 'Vous avez lu le message. Pour revenir aux notifications, posez le doigt tout en haut de l’écran. Faites-le descendre.',
    why: 'Retrouver les autres notifications.',
  }, 'l6.effacer'),
  'l6.effacer': {
    ...VOLET('all'),
    ov: 0.65,
    hole: ['r', 0, 124, 412, 92, 0],
    bubble: {
      at: 'bottom', box: [16, 300.6, 380, 288],
      title: 'Effacer une carte',
      text: 'Posez le doigt sur une carte. Glissez vers la droite. La carte disparaît.',
      why: 'Faire le ménage quand vous avez lu.',
      back: ['l6.ouvrir'],
    },
    arrows: [{ r: [184, 154.4, 207, 32], color: '#FD4D1B', d: ['M6 15.6C71 15.6 136 15.6 201 15.6', 'M183.4 25.2L201 15.6L183.4 6'] }],
    hand: { kind: 'scroll', x: 214, y: 134, dx: 140, dy: 0 },
    // La carte de Marie suit le doigt puis s'envole ; les autres remontent (écran « cleared »)
    zones: [{ r: [0, 124, 412, 92], g: 'swipe', dir: 'right', go: 'l6.tout', tr: 'NONE', drag: 'part:notif', fly: true }],
    hint: 'right',
  },
  'l6.tout': {
    ...VOLET('cleared'),
    ov: 0.65,
    hole: ['r', 266, 792, 140, 68, 34],
    bubble: {
      at: 'bottom', box: [16, 512, 380, 264],
      title: 'Tout effacer',
      text: 'Touchez « Effacer », en bas à droite. Toutes les cartes disparaissent.',
      why: 'Tout ranger en une seule fois.',
      back: ['l6.effacer'],
    },
    hand: { kind: 'tap', x: 300, y: 790 },
    zones: [{ r: [266, 792, 140, 68], g: 'tap', go: 'l6.partent', tr: 'NONE' }],
    hint: 'tap',
  },
  // Les cartes partent (animation de l'écran), puis l'étape avance seule après 1 s (Figma : AFTER_TIMEOUT)
  'l6.partent': {
    ...VOLET('clearing'),
    auto: ['l6.fermer', 1000, 'DISSOLVE'],
  },
  'l6.fermer': pushUp(VOLET('none'), {
    at: 'top', box: [16, 13, 380, 337],
    title: 'Fermer le volet',
    text: 'Toutes les notifications sont parties. Posez le doigt en bas de l’écran. Faites-le monter : le volet se range.',
    why: 'Revenir à l’écran d’accueil.',
    back: ['l6.tout'],
  }, 'l6.reglages'),
  'l6.reglages': pullDown('home', RIGHT, {
    at: 'top', box: [16, 320, 380, 329],
    title: 'Les réglages rapides',
    text: 'Posez le doigt tout en haut, à droite de l’écran. Faites-le descendre.',
    why: 'Allumer la lampe, le Wi-Fi, ou régler la lumière en un geste.',
    back: ['l6.tout'],
  }, 'l6.rapides'),
  'l6.rapides': {
    ...REGLAGES(false, 96),
    ov: 0.65,
    hole: ['r', 8, 124, 396, 286, 44],
    bubble: {
      at: 'bottom', box: [16, 457, 380, 296],
      title: 'Les boutons rapides',
      text: 'Chaque rond est un bouton. Rond bleu : allumé. Rond gris : éteint. Touchez un rond pour changer.',
      why: 'Régler votre téléphone sans chercher dans les menus.',
      back: ['l6.reglages', 'SLIDE_OUT-TOP'], next: ['l6.lampe'],
    },
    hint: 'next',
  },
  'l6.lampe': {
    ...REGLAGES(false, 96),
    ov: 0.65,
    hole: ['r', 212, 236, 78, 78, 39],
    bubble: {
      at: 'top', box: [16, 385, 380, 361],
      title: 'Allumer la lampe',
      text: 'Touchez le rond avec la petite lampe. Il devient bleu : la lumière derrière le téléphone s’allume. Touchez encore pour l’éteindre.',
      why: 'Voir dans le noir : trouver une serrure, lire un papier.',
      back: ['l6.rapides'],
    },
    arrows: [{ r: [235, 317, 32, 54], d: ['M15.6 48C15.6 34 15.6 20 15.6 6', 'M25.2 23.6L15.6 6L6 23.6'] }],
    hand: { kind: 'tap', x: 215, y: 239 },
    zones: [{ r: [212, 236, 78, 78], g: 'tap', go: 'l6.allumee', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  'l6.allumee': {
    ...REGLAGES(true, 96),
    ov: 0.65,
    hole: ['r', 212, 236, 78, 78, 39],
    bubble: {
      at: 'bottom', box: [16, 401, 380, 320],
      title: 'La lampe est allumée',
      text: 'Comment le savoir ? Le rond de la lampe est devenu bleu, et la petite lumière au dos du téléphone brille. Touchez-le encore pour l’éteindre.',
      why: 'Ne pas laisser la lampe allumée par erreur : elle use la batterie.',
      back: ['l6.lampe'], next: ['l6.lumiere'],
    },
    hint: 'next',
  },
  'l6.lumiere': {
    ...REGLAGES(true, 96),
    ov: 0.65,
    hole: ['r', 8, 410, 308, 84, 42],
    bubble: {
      at: 'bottom', box: [16, 76, 380, 320],
      title: 'La lumière de l’écran',
      text: 'Posez le doigt sur la barre. Glissez vers la droite : l’écran devient plus clair. Vers la gauche : plus sombre.',
      why: 'Mieux voir l’écran, au soleil ou le soir.',
      back: ['l6.allumee'],
    },
    arrows: [{ r: [136, 436, 124, 32], d: ['M6 15.6C43.333 15.6 80.667 15.6 118 15.6', 'M100.4 25.2L118 15.6L100.4 6'] }],
    hand: { kind: 'move', x: 74, y: 416, dx: 150, dy: 0 },
    // La partie bleue s'allonge avec le doigt (104 px au plus : largeur 96 → 200, comme l'étape suivante)
    zones: [{ r: [8, 410, 404, 84], g: 'swipe', dir: 'right', go: 'l6.fermer2', tr: 'DISSOLVE', drag: 'part:knob', max: 104, min: 100 }],
    hint: 'right',
  },
  'l6.fermer2': pushUp(REGLAGES(true, 200), {
    at: 'top', box: [16, 13, 380, 337],
    title: 'Fermer',
    text: 'Posez le doigt en bas de l’écran. Faites-le monter : le volet se range. Ou touchez la flèche, en bas à droite.',
    why: 'Revenir à ce que vous faisiez avant.',
    back: ['l6.lumiere'],
  }, 'l6.fin', [{ nav: 'back', g: 'tap', go: 'l6.fin', tr: 'SLIDE_OUT-TOP' }]),
  'l6.fin': {
    screen: 'fin',
    p: { lesson: 6, text: 'Vous savez maintenant lire vos notifications et utiliser les réglages rapides.' },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l6.intro', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'l7.intro', tr: 'SLIDE_IN-LEFT' },
    ],
    hint: 'app',
  },
};

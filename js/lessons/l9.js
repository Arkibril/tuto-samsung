// Leçon 9 « Les photos : aimer, modifier, envoyer, supprimer » (Figma, section 268:28618)
// La photo en grand et la grille de la Galerie sont celles de la leçon 4 (l4-photo, l4-galerie), reprises par
// l9-photo et l9-galerie ; s'y ajoutent l'éditeur, Messages et la Corbeille. Tous les gestes sont des touchers.
const APP_BACK = [16, 48, 28, 28]; // flèche « Retour » en haut à gauche de la photo
const MSG_BACK = [16, 50, 26, 26]; // flèche « Retour » de Messages
const CORB_BACK = [12, 44, 24, 24]; // flèche « Retour » de la Corbeille
const OV = 0.65;

// Bulle ancrée par le bas (Figma « Ancrage bulle (bas) »)
const bulle = (y, title, text, why, more = {}) => ({ at: 'bottom', box: [16, y, 380, 320], title, text, why, ...more });

export default {
  // 1 — Aimer une photo
  'l9.intro': {
    screen: 'l9-photo',
    p: { t: 'aecbac' },
    ov: OV,
    hole: ['r', 43.6, 760, 64, 64, 20],
    // Dans Figma, cette bulle garde une hauteur fixe (279) avec du vide en bas : on l'aligne sur son haut (463).
    bubble: { ...bulle(0, 'Aimer une photo', 'Touchez le petit cœur, en bas à gauche.', 'Mettre de côté vos photos préférées.'), at: 'top', box: [16, 463, 380, 279] },
    hand: { kind: 'tap', x: 39.6, y: 756 },
    zones: [{ r: [43.6, 760, 64, 64], g: 'tap', go: 'l9.liked', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  // 2 — La photo est aimée (comment le savoir)
  'l9.liked': {
    screen: 'l9-photo',
    p: { t: 'dbaecb', liked: true },
    ov: OV,
    hole: ['r', 43.6, 760, 64, 64, 20],
    bubble: bulle(426, 'La photo est aimée',
      'Comment le savoir ? Le cœur est devenu rouge et plein. La photo est rangée dans l’album « Favoris ».',
      'Retrouver vite vos plus belles photos.', { back: ['l9.intro'], next: ['l9.edit'] }),
    zones: [{ r: APP_BACK, g: 'tap', go: 'l9.intro', tr: 'DISSOLVE' }],
    hint: 'next',
  },
  // 3 — Modifier une photo
  'l9.edit': {
    screen: 'l9-photo',
    p: { t: 'cddbae' },
    ov: OV,
    hole: ['r', 108.8, 760, 64, 64, 20],
    bubble: bulle(422, 'Modifier une photo', 'Touchez le petit crayon, en bas. L’écran pour modifier la photo s’ouvre.',
      'Rendre une photo plus belle : plus claire, mieux cadrée.', { back: ['l9.liked'] }),
    hand: { kind: 'tap', x: 104.8, y: 756 },
    zones: [
      { r: [108.8, 760, 64, 64], g: 'tap', go: 'l9.editor', tr: 'SLIDE_IN-LEFT' },
      { r: APP_BACK, g: 'tap', go: 'l9.liked', tr: 'DISSOLVE' },
    ],
    hint: 'tap',
  },
  // 4 — L'écran pour modifier (explication)
  'l9.editor': {
    screen: 'l9-edition',
    ov: OV,
    hole: ['r', 8, 684, 396, 80, 20],
    bubble: bulle(350, 'L’écran pour modifier',
      'En bas, des outils : recadrer, ajouter un filtre, changer la lumière ou dessiner. Touchez-en un pour l’essayer.',
      'Améliorer la photo sans rien abîmer : vous pouvez toujours annuler.',
      { back: ['l9.edit', 'SLIDE_OUT-RIGHT'], next: ['l9.save'] }),
    hint: 'next',
  },
  // 5 — Enregistrer les changements
  'l9.save': {
    screen: 'l9-edition',
    ov: OV,
    hole: ['r', 290, 40, 112, 46, 23],
    bubble: bulle(207.4, 'Enregistrer',
      'Le résultat vous plaît ? Touchez « Enregistrer », en haut à droite. Sinon, touchez « Annuler », en haut à gauche.',
      'Garder vos changements sur la photo.', { back: ['l9.editor'] }),
    hand: { kind: 'tap', x: 304, y: 27 },
    zones: [{ r: [290, 40, 112, 46], g: 'tap', light: true, go: 'l9.share', tr: 'SLIDE_OUT-RIGHT' }],
    hint: 'tap',
  },
  // 6 — Partager une photo
  'l9.share': {
    screen: 'l9-photo',
    p: { t: 'ecbacd' },
    ov: OV,
    hole: ['r', 239.2, 760, 64, 64, 20],
    bubble: bulle(422, 'Partager une photo', 'Touchez le bouton « Partager », en bas. Une fenêtre s’ouvre.',
      'Envoyer une photo à vos proches.', { back: ['l9.save', 'SLIDE_IN-LEFT'] }),
    hand: { kind: 'tap', x: 235.2, y: 756 },
    zones: [
      { r: [239.2, 760, 64, 64], g: 'tap', go: 'l9.who', tr: 'DISSOLVE' },
      { r: APP_BACK, g: 'tap', go: 'l9.save', tr: 'SLIDE_IN-LEFT' },
    ],
    hint: 'tap',
  },
  // 7 — Choisir à qui envoyer
  'l9.who': {
    screen: 'l9-photo',
    p: { t: 'baecba', sheet: 'partager' },
    ov: OV,
    hole: ['r', 22, 598, 76, 100, 20],
    bubble: bulle(264, 'Choisir à qui envoyer',
      'Au milieu : vos proches. En bas : les applis pour envoyer. Touchez le rond de la personne, ici Marie.',
      'Envoyer en quelques gestes, sans chercher.', { back: ['l9.share'] }),
    hand: { kind: 'tap', x: 24, y: 600 },
    zones: [
      { r: [22, 598, 76, 100], g: 'tap', go: 'l9.attached', tr: 'SLIDE_IN-LEFT' },
      { r: APP_BACK, g: 'tap', go: 'l9.share', tr: 'DISSOLVE' },
    ],
    hint: 'tap',
  },
  // 7b — La photo est bien jointe (comment le savoir)
  'l9.attached': {
    screen: 'l9-messages',
    ov: OV,
    hole: ['r', 20, 668, 116, 116, 20],
    bubble: bulle(320, 'La photo est bien jointe',
      'Vous voyez la photo juste au-dessus du message, à gauche ? Alors elle est bien choisie. Il ne reste plus qu’à l’envoyer.',
      'Vérifier que c’est la bonne photo avant d’envoyer.', { back: ['l9.who', 'SLIDE_OUT-RIGHT'], next: ['l9.send'] }),
    zones: [{ r: MSG_BACK, g: 'tap', go: 'l9.who', tr: 'SLIDE_OUT-RIGHT' }],
    hint: 'next',
  },
  // 8 — Envoyer la photo
  'l9.send': {
    screen: 'l9-messages',
    ov: OV,
    hole: ['r', 332, 782, 72, 72, 36],
    bubble: bulle(340, 'Envoyer la photo',
      'La photo est jointe au message. Vous pouvez écrire un petit mot, puis touchez le rond orange avec la flèche.',
      'Partager un souvenir avec un proche.', { back: ['l9.attached'] }),
    hand: { kind: 'tap', x: 332, y: 782 },
    zones: [
      { r: [332, 782, 72, 72], g: 'tap', go: 'l9.sent', tr: 'DISSOLVE' },
      { r: MSG_BACK, g: 'tap', go: 'l9.attached', tr: 'DISSOLVE' },
    ],
    hint: 'tap',
  },
  // 9 — La photo est envoyée (comment le savoir)
  'l9.sent': {
    screen: 'l9-messages',
    p: { sent: true },
    ov: OV,
    hole: ['r', 200, 408, 200, 224, 20],
    bubble: bulle(74, 'La photo est partie',
      'Comment le savoir ? La photo apparaît à droite dans la conversation, avec le mot « Envoyé » dessous.',
      'Être sûr que votre proche l’a bien reçue.', { back: ['l9.send'], next: ['l9.delete', 'SLIDE_OUT-RIGHT'] }),
    zones: [{ r: MSG_BACK, g: 'tap', go: 'l9.send', tr: 'DISSOLVE' }],
    hint: 'next',
  },
  // 10 — Supprimer une photo
  'l9.delete': {
    screen: 'l9-photo',
    p: { t: 'acddba' },
    ov: OV,
    hole: ['r', 304.4, 760, 64, 64, 20],
    bubble: bulle(422, 'Supprimer une photo', 'Touchez la petite poubelle, en bas à droite.',
      'Faire de la place et ranger vos photos.', { back: ['l9.sent', 'SLIDE_IN-LEFT'] }),
    hand: { kind: 'tap', x: 300.4, y: 756 },
    zones: [
      { r: [304.4, 760, 64, 64], g: 'tap', go: 'l9.confirm', tr: 'DISSOLVE' },
      { r: APP_BACK, g: 'tap', go: 'l9.sent', tr: 'SLIDE_IN-LEFT' },
    ],
    hint: 'tap',
  },
  // 11 — Confirmer la suppression
  'l9.confirm': {
    screen: 'l9-photo',
    p: { t: 'cbacdd', sheet: 'supprimer' },
    ov: OV,
    hole: ['r', 210, 799, 188, 52, 30],
    bubble: bulle(390, 'Confirmer',
      'Le téléphone vous demande si vous êtes sûr. Touchez le bouton rouge « Déplacer vers la Corbeille ».',
      'Éviter de supprimer une photo par erreur.', { back: ['l9.delete'] }),
    hand: { kind: 'tap', x: 268, y: 789 },
    zones: [
      { r: [210, 799, 188, 52], g: 'tap', go: 'l9.panic', tr: 'DISSOLVE' },
      { r: APP_BACK, g: 'tap', go: 'l9.delete', tr: 'DISSOLVE' },
    ],
    hint: 'tap',
  },
  // 12 — Pas de panique : la Corbeille (explication)
  'l9.panic': {
    screen: 'l9-galerie',
    p: { g: 12 },
    ov: OV,
    hole: ['r', 283, 797, 80, 68, 20],
    bubble: bulle(463, 'Pas de panique !',
      'La photo reste 30 jours dans la Corbeille. Pour la récupérer : touchez « Menu », puis « Corbeille », puis « Restaurer ».',
      'Récupérer une photo supprimée par erreur.', { back: ['l9.confirm'], next: ['l9.menu'] }),
    hint: 'next',
  },
  // 13 — Ouvrir le Menu
  'l9.menu': {
    screen: 'l9-galerie',
    p: { g: 13 },
    ov: OV,
    hole: ['r', 291, 799, 64, 64, 20],
    bubble: bulle(461, 'Ouvrir le Menu', 'Touchez « Menu », en bas à droite.',
      'Trouver la Corbeille et vos autres rangements.', { back: ['l9.panic'] }),
    hand: { kind: 'tap', x: 287, y: 795 },
    zones: [{ r: [291, 799, 64, 64], g: 'tap', go: 'l9.trash', tr: 'DISSOLVE' }],
    hint: 'tap',
  },
  // 14 — Ouvrir la Corbeille
  'l9.trash': {
    screen: 'l9-galerie',
    p: { g: 14, menu: true },
    ov: OV,
    hole: ['r', 121, 742, 72, 72, 20],
    bubble: bulle(298, 'La Corbeille', 'Une fenêtre s’ouvre. Touchez « Corbeille », le rond avec la poubelle.',
      'Retrouver les photos supprimées.', { back: ['l9.menu'] }),
    hand: { kind: 'tap', x: 121, y: 742 },
    zones: [{ r: [121, 742, 72, 72], g: 'tap', go: 'l9.trashlist', tr: 'SLIDE_IN-LEFT' }],
    hint: 'tap',
  },
  // 15 — La Corbeille (explication)
  'l9.trashlist': {
    screen: 'l9-corbeille',
    p: { g: 15 },
    ov: OV,
    hole: ['r', 4, 104, 404, 96, 20],
    bubble: bulle(255, 'Vos photos supprimées',
      'Chaque photo affiche les jours qui restent avant qu’elle disparaisse pour toujours.',
      'Savoir combien de temps il vous reste.', { back: ['l9.trash', 'SLIDE_OUT-RIGHT'], next: ['l9.open'] }),
    zones: [{ r: CORB_BACK, g: 'tap', go: 'l9.trash', tr: 'SLIDE_OUT-RIGHT' }],
    hint: 'next',
  },
  // 16 — Ouvrir la photo supprimée
  'l9.open': {
    screen: 'l9-corbeille',
    p: { g: 16 },
    ov: OV,
    hole: ['r', 0, 212, 101, 101, 20],
    bubble: bulle(342.9, 'Ouvrir la photo', 'Touchez la photo que vous voulez récupérer.',
      'Choisir la bonne photo.', { back: ['l9.trashlist'] }),
    hand: { kind: 'tap', x: 14.5, y: 226.5 },
    zones: [
      { r: [0, 212, 101, 101], g: 'tap', go: 'l9.restore', tr: 'SLIDE_IN-LEFT' },
      { r: CORB_BACK, g: 'tap', go: 'l9.trashlist', tr: 'DISSOLVE' },
    ],
    hint: 'tap',
  },
  // 17 — Restaurer la photo
  'l9.restore': {
    screen: 'l9-photo',
    p: { t: 'dbaecb', corbeille: true },
    ov: OV,
    hole: ['r', 114, 788, 86, 62, 20],
    bubble: bulle(449, 'Restaurer', 'Touchez « Restaurer », en bas à gauche. La photo retourne dans la Galerie.',
      'Attention : « Supprimer » ici efface la photo pour toujours.', { back: ['l9.open', 'SLIDE_OUT-RIGHT'] }),
    hand: { kind: 'tap', x: 121, y: 783 },
    zones: [
      { r: [114, 788, 86, 62], g: 'tap', go: 'l9.restored', tr: 'DISSOLVE' },
      { r: APP_BACK, g: 'tap', go: 'l9.open', tr: 'SLIDE_OUT-RIGHT' },
    ],
    hint: 'tap',
  },
  // 18 — La photo est restaurée (comment le savoir)
  'l9.restored': {
    screen: 'l9-photo',
    p: { t: 'cddbae', corbeille: true, toast: true },
    ov: OV,
    hole: ['r', 83, 708, 246, 62, 20],
    bubble: bulle(374, 'C’est récupéré !',
      'Comment le savoir ? Un message s’affiche en bas : « L’image a été restaurée. »',
      'Être sûr que la photo est revenue.', { back: ['l9.restore'], next: ['l9.fin'] }),
    zones: [{ r: APP_BACK, g: 'tap', go: 'l9.restore', tr: 'DISSOLVE' }],
    hint: 'next',
  },
  // Fin — Bravo
  'l9.fin': {
    screen: 'fin',
    p: { lesson: 9, text: 'Vous savez maintenant aimer, modifier, envoyer et supprimer une photo.' },
    zones: [
      { r: [24, 701, 364, 64], g: 'tap', go: 'l9.intro', tr: 'DISSOLVE' },
      { r: [24, 781, 364, 64], g: 'tap', go: 'l10.intro', tr: 'SLIDE_IN-LEFT' },
    ],
    hint: 'app',
  },
};

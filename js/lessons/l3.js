// Leçon 3 « L'écran d'accueil » (Figma, section 268:15737)
// 5 explications sur l'écran d'accueil (écran partagé « home ») : boutons Retour / Suivant seulement.
// Figma : SMART_ANIMATE entre des frames au même écran → seul le tutoriel change (fondu, comme l5.intro → l5.drawer).
const explain = (hole, box, title, text, why, back, next) => ({
  screen: 'home',
  ov: 0.65,
  hole: ['r', ...hole, 20],
  bubble: { at: 'bottom', box, title, text, why, back, next },
  hint: 'next',
});

export default {
  // 268:15738 « 1 · Voici l'écran d'accueil »
  'l3.intro': explain(
    [8, 40, 396, 822], [16, 102, 380, 320],
    'L’écran d’accueil',
    'C’est l’écran de départ de votre téléphone. Vous y revenez toujours.',
    'Tout commence ici.',
    undefined, ['l3.haut'],
  ),
  // 268:15918 « 2 · En haut : l'heure et la batterie »
  'l3.haut': explain(
    [0, 0, 412, 38], [16, 93, 380, 320],
    'En haut de l’écran',
    'À gauche, l’heure. À droite : le réseau, le Wi-Fi et la batterie.',
    'Savoir quand recharger le téléphone, si on est connecté à internet.',
    ['l3.intro'], ['l3.apps'],
  ),
  // 268:16102 « 3 · Les applications »
  'l3.apps': explain(
    [12, 606, 388, 106], [16, 272, 380, 320],
    'Les applications',
    'Chaque rond est une application. Son nom est écrit dessous.',
    'Ouvrir un outil : appeler, voir vos photos…',
    ['l3.haut'], ['l3.dock'],
  ),
  // 268:16286 « 4 · En bas : vos applis préférées »
  'l3.dock': explain(
    [12, 768, 388, 88], [16, 434, 380, 320],
    'Vos applis préférées',
    'En bas, les applis les plus utiles restent toujours visibles : Téléphone, Messages, Galerie, Appareil photo.',
    'Les retrouver d’un coup d’œil.',
    ['l3.apps'], ['l3.nav'],
  ),
  // 268:16470 « 5 · Les 3 boutons du bas » : Suivant mène à la leçon 4 (pas de frame « Fin » pour la leçon 3)
  'l3.nav': explain(
    [0, 867, 412, 50], [16, 533, 380, 320],
    'Les 3 boutons du bas',
    'Ils servent à revenir en arrière ou à l’accueil. Nous les verrons plus tard.',
    'Ne jamais rester perdu.',
    ['l3.dock'], ['l4.intro'],
  ),
};

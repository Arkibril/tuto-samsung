// Leçon 9 « Les photos : aimer, modifier, envoyer, supprimer » : toute la leçon par les touchers et « Suivant »,
// les flèches « Retour », et les mauvais touchers (à côté, sur un bouton non entouré, sur l'image au lieu de « Suivant »).
export default async function (T, check) {
  const btn = async (b) => { document.querySelector(`#tuto .bubble [data-btn="${b}"]`).click(); await T.sleep(40); await T.idle(); };
  const has = (sel) => !!document.querySelector(`#screens .screen:last-child ${sel}`);
  const barHidden = () => getComputedStyle(document.getElementById('statusbar')).visibility === 'hidden';

  // 1 — aimer
  await T.step('l9.intro');
  check('1 · le cœur est vide au départ', has('img[src*="l4-v-favori.svg"]') && !has('img[src*="l9-v-favori-plein"]'));
  await T.swipe(75, 800, 75, 700);
  check('1 · glisser au lieu de toucher → message, on reste', T.id === 'l9.intro' && T.toast().includes('glissé'), T.toast());
  await T.tap(300, 300);
  check('1 · toucher à côté → message', T.id === 'l9.intro' && T.toast().includes('entourée'), T.toast());
  await T.tap(140, 792);
  check('1 · toucher le crayon au lieu du cœur → message', T.id === 'l9.intro' && T.toast().includes('entourée'), T.toast());
  await T.tap(75, 792);
  check('1 · toucher le cœur → La photo est aimée', T.id === 'l9.liked', T.id);
  check('2 · le cœur est rouge et plein', has('img[src*="l9-v-favori-plein"]'));

  // 2 — explication : seul « Suivant » avance ; la flèche du haut revient
  await T.tap(206, 300);
  check('2 · toucher la photo → « Suivant »', T.id === 'l9.liked' && T.toast().includes('Suivant'), T.toast());
  await T.tap(30, 62);
  check('2 · flèche Retour de l’appli → étape 1', T.id === 'l9.intro', T.id);
  await T.tap(75, 792);
  await btn('next');
  check('2 · Suivant → Modifier une photo', T.id === 'l9.edit', T.id);

  // 3 — modifier
  await btn('back');
  check('3 · bouton Retour de la bulle → étape 2', T.id === 'l9.liked', T.id);
  await btn('next');
  await T.tap(271, 792);
  check('3 · toucher Partager au lieu du crayon → message', T.id === 'l9.edit' && T.toast().includes('entourée'), T.toast());
  await T.tap(140, 792);
  check('3 · toucher le crayon → l’écran pour modifier', T.id === 'l9.editor', T.id);
  check('4 · barre d’état cachée sur l’éditeur (comme Figma)', barHidden());

  // 4 — l'écran pour modifier
  await T.tap(140, 712);
  check('4 · toucher un outil → « Suivant »', T.id === 'l9.editor' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('4 · Suivant → Enregistrer', T.id === 'l9.save', T.id);

  // 5 — enregistrer
  await T.tap(40, 62);
  check('5 · toucher « Annuler » → message', T.id === 'l9.save' && T.toast().includes('entourée'), T.toast());
  await T.tap(346, 63);
  check('5 · toucher « Enregistrer » → Partager une photo', T.id === 'l9.share', T.id);
  check('6 · barre d’état de retour sur la photo', !barHidden());

  // 6 — partager
  await T.tap(336, 792);
  check('6 · toucher la poubelle au lieu de Partager → message', T.id === 'l9.share' && T.toast().includes('entourée'), T.toast());
  await T.tap(271, 792);
  check('6 · toucher Partager → Choisir à qui envoyer', T.id === 'l9.who', T.id);
  check('7 · la fenêtre Partager est ouverte', has('.l9-ps-fond') && has('img[src*="l9-p-quickshare"]'));

  // 7 — choisir Marie
  await T.tap(157, 636);
  check('7 · toucher Jean au lieu de Marie → message', T.id === 'l9.who' && T.toast().includes('entourée'), T.toast());
  await T.tap(60, 640);
  check('7 · toucher Marie → Messages, photo jointe', T.id === 'l9.attached', T.id);
  check('7b · Messages : barre d’état cachée, photo jointe', barHidden() && has('.l9-msg-jointe'));
  await T.tap(29, 63);
  check('7b · flèche Retour de Messages → étape 7', T.id === 'l9.who', T.id);
  await T.tap(60, 640);
  await T.tap(206, 300);
  check('7b · toucher la conversation → « Suivant »', T.id === 'l9.attached' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('7b · Suivant → Envoyer la photo', T.id === 'l9.send', T.id);

  // 8 — envoyer
  await T.tap(150, 818);
  check('8 · toucher le champ Message → message', T.id === 'l9.send' && T.toast().includes('entourée'), T.toast());
  await T.tap(368, 818);
  check('8 · toucher le rond orange → La photo est partie', T.id === 'l9.sent', T.id);
  check('9 · la photo est à droite, « Envoyé » dessous', has('.l9-msg-envoyee') && !has('.l9-msg-jointe'));
  await btn('next');
  check('9 · Suivant → Supprimer une photo', T.id === 'l9.delete', T.id);

  // 10 — supprimer
  await T.tap(271, 792);
  check('10 · toucher Partager au lieu de la poubelle → message', T.id === 'l9.delete' && T.toast().includes('entourée'), T.toast());
  await T.tap(336, 792);
  check('10 · toucher la poubelle → Confirmer', T.id === 'l9.confirm', T.id);
  check('11 · la question « Déplacer… vers la Corbeille » est affichée', has('.l9-del-fond'));

  // 11 — confirmer
  await T.tap(100, 825);
  check('11 · toucher « Annuler » → message', T.id === 'l9.confirm' && T.toast().includes('entourée'), T.toast());
  await T.tap(304, 825);
  check('11 · toucher « Déplacer vers la Corbeille » → Pas de panique', T.id === 'l9.panic', T.id);
  await T.tap(206, 300);
  check('12 · toucher la grille → « Suivant »', T.id === 'l9.panic' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('12 · Suivant → Ouvrir le Menu', T.id === 'l9.menu', T.id);

  // 13 — menu
  await T.tap(110, 831);
  check('13 · toucher « Photos » au lieu de « Menu » → message', T.id === 'l9.menu' && T.toast().includes('entourée'), T.toast());
  await T.tap(323, 831);
  check('13 · toucher « Menu » → La Corbeille', T.id === 'l9.trash', T.id);
  check('14 · la fenêtre du Menu est ouverte', has('.l9-gm-fond') && has('img[src*="l9-m-corbeille"]'));

  // 14 — corbeille
  await T.tap(255, 778);
  check('14 · toucher « Paramètres » → message', T.id === 'l9.trash' && T.toast().includes('entourée'), T.toast());
  await T.tap(157, 778);
  check('14 · toucher « Corbeille » → Vos photos supprimées', T.id === 'l9.trashlist', T.id);
  check('15 · la Corbeille montre « 30 jours » puis « 15 jours »',
    document.querySelectorAll('#screens .screen:last-child .l9-cb-jours').length === 24
    && document.querySelector('#screens .screen:last-child .l9-cb-jours')?.textContent === '30 jours');
  await T.tap(24, 56);
  check('15 · flèche Retour de la Corbeille → étape 14', T.id === 'l9.trash', T.id);
  await T.tap(157, 778);
  await T.tap(206, 500);
  check('15 · toucher une photo → « Suivant »', T.id === 'l9.trashlist' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('15 · Suivant → Ouvrir la photo', T.id === 'l9.open', T.id);

  // 16 — ouvrir la photo
  await T.tap(155, 262);
  check('16 · toucher une autre photo → message', T.id === 'l9.open' && T.toast().includes('entourée'), T.toast());
  await T.tap(50, 262);
  check('16 · toucher la photo → Restaurer', T.id === 'l9.restore', T.id);
  check('17 · barre Restaurer / Supprimer, sans les boutons habituels', has('.l9-cb-barre') && getComputedStyle(document.querySelector('#screens .screen:last-child .l4v-actions') || document.body).display === 'none');

  // 17 — restaurer
  await T.tap(258, 819);
  check('17 · toucher « Supprimer » (efface pour toujours) → message', T.id === 'l9.restore' && T.toast().includes('entourée'), T.toast());
  await T.tap(157, 819);
  check('17 · toucher « Restaurer » → C’est récupéré', T.id === 'l9.restored', T.id);
  check('18 · le message « L’image a été restaurée. » est affiché', document.querySelector('#screens .screen:last-child .l9-toast-txt')?.textContent === 'L\'image a été restaurée.');
  await T.tap(206, 300);
  check('18 · toucher la photo → « Suivant »', T.id === 'l9.restored' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('18 · Suivant → Bravo', T.id === 'l9.fin', T.id);

  // Fin
  await T.tap(206, 733);
  check('Fin · Recommencer → début de la leçon 9', T.id === 'l9.intro', T.id);
  await T.step('l9.fin');
  await T.tap(206, 813);
  check('Fin · Leçon suivante → carte du parcours', T.id === 'carte', T.id);
}

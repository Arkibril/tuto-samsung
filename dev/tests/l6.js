// Leçon 6 : parcours complet par les gestes + un mauvais geste par type de geste.
export default async function (T, check) {
  const btn = async (b) => { document.querySelector(`.tbtn[data-btn="${b}"]`)?.click(); await T.sleep(50); await T.idle(); };
  const style = (sel, prop) => (document.querySelector(`#screens .screen:last-child ${sel}`) ? getComputedStyle(document.querySelector(`#screens .screen:last-child ${sel}`))[prop] : '');

  // 1 · Faire descendre le volet (glisser vers le bas)
  await T.step('l6.intro');
  await T.tap(100, 24);
  check('intro : toucher au lieu de glisser → message', T.id === 'l6.intro' && T.toast().includes('glisser le doigt vers le bas'), T.toast());
  await T.swipe(100, 250, 100, 60);
  check('intro : glisser vers le haut → message « vers le bas »', T.id === 'l6.intro' && T.toast().includes('vers le bas'), T.toast());
  await T.swipe(100, 20, 100, 300);
  check('intro : glisser vers le bas → volet des notifications', T.id === 'l6.notifs', T.id);

  // 2 · Explication (Suivant)
  await T.tap(206, 300);
  check('notifs : toucher l’écran → « touchez Suivant »', T.id === 'l6.notifs' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('notifs : Suivant → ouvrir', T.id === 'l6.ouvrir', T.id);

  // 3 · Toucher une carte
  await T.swipe(200, 170, 330, 170);
  check('ouvrir : glisser au lieu de toucher → message', T.id === 'l6.ouvrir' && T.toast().includes('sans bouger'), T.toast());
  await T.tap(200, 170);
  check('ouvrir : toucher la carte → Messages', T.id === 'l6.message' && !!document.querySelector('.scr-l6-messages'), T.id);
  await btn('back');
  check('message : Retour → ouvrir', T.id === 'l6.ouvrir', T.id);
  await T.tap(200, 170);
  await btn('next');
  check('message : Suivant → rouvrir', T.id === 'l6.rouvrir', T.id);
  await T.swipe(100, 20, 100, 300);
  check('rouvrir : glisser vers le bas → effacer', T.id === 'l6.effacer', T.id);

  // 4 · Effacer une carte (glisser vers la droite, la carte suit le doigt)
  await T.swipe(330, 170, 120, 170);
  check('effacer : glisser vers la gauche → message « vers la droite »', T.id === 'l6.effacer' && T.toast().includes('vers la droite'), T.toast());
  T.fire('pointerdown', 100, 170);
  for (let x = 110; x <= 180; x += 10) { await T.sleep(16); T.fire('pointermove', x, 170); }
  const tf = document.querySelector('[data-part="notif"]')?.style.transform || '';
  check('effacer : la carte suit le doigt', tf.includes('80px'), tf);
  for (let x = 190; x <= 330; x += 10) { await T.sleep(16); T.fire('pointermove', x, 170); }
  T.fire('pointerup', 330, 170);
  await T.sleep(60); await T.idle();
  check('effacer : glisser à droite → tout effacer, 3 cartes', T.id === 'l6.tout' && document.querySelectorAll('.l6-card').length === 3, `${T.id} ${document.querySelectorAll('.l6-card').length}`);

  // 5 · Tout effacer (toucher), puis l'étape avance seule
  await T.tap(60, 826);
  check('tout : toucher ailleurs → message', T.id === 'l6.tout' && T.toast().includes('orange'), T.toast());
  await T.tap(332, 826);
  check('tout : toucher « Effacer » → les cartes partent', T.id === 'l6.partent', T.id);
  await T.sleep(1300); await T.idle();
  check('partent : avance seule → fermer le volet', T.id === 'l6.fermer' && document.querySelectorAll('.l6-card').length === 0, T.id);

  // 6 · Fermer le volet (glisser vers le haut)
  await T.swipe(206, 500, 206, 650);
  check('fermer : glisser vers le bas → message « vers le haut »', T.id === 'l6.fermer' && T.toast().includes('vers le haut'), T.toast());
  await T.swipe(206, 620, 206, 380);
  check('fermer : glisser vers le haut → accueil (réglages)', T.id === 'l6.reglages', T.id);

  // 7 · Réglages rapides (glisser vers le bas, à droite)
  await T.swipe(300, 20, 300, 60);
  check('reglages : glisser trop court → message', T.id === 'l6.reglages' && T.toast().length > 0, T.toast());
  await T.swipe(300, 20, 300, 300);
  check('reglages : glisser vers le bas → boutons rapides', T.id === 'l6.rapides', T.id);
  await btn('next');
  check('rapides : Suivant → lampe', T.id === 'l6.lampe', T.id);

  // 8 · Lampe (toucher)
  await T.tap(60, 275);
  check('lampe : toucher un autre rond → message', T.id === 'l6.lampe' && T.toast().includes('orange'), T.toast());
  await T.tap(251, 275);
  check('lampe : toucher la lampe → allumée (rond bleu)', T.id === 'l6.allumee' && style('.l6-q-torch', 'backgroundColor') === 'rgb(62, 130, 247)', `${T.id} ${style('.l6-q-torch', 'backgroundColor')}`);
  await btn('next');
  check('allumee : Suivant → lumière', T.id === 'l6.lumiere', T.id);

  // 9 · Lumière de l'écran (glisser vers la droite, la barre s'allonge, 200 px au plus)
  await T.swipe(250, 452, 100, 452);
  check('lumiere : glisser vers la gauche → message « vers la droite »', T.id === 'l6.lumiere' && T.toast().includes('vers la droite'), T.toast());
  T.fire('pointerdown', 60, 452);
  for (let x = 70; x <= 110; x += 10) { await T.sleep(16); T.fire('pointermove', x, 452); }
  const w1 = style('.l6-bri', 'width');
  for (let x = 120; x <= 300; x += 10) { await T.sleep(16); T.fire('pointermove', x, 452); }
  const w2 = style('.l6-bri', 'width');
  T.fire('pointerup', 300, 452);
  await T.sleep(60); await T.idle();
  check('lumiere : la barre suit le doigt (146 px) puis s’arrête à 200 px', w1 === '146px' && w2 === '200px', `${w1} ${w2}`);
  check('lumiere : glisser à droite → fermer', T.id === 'l6.fermer2', T.id);

  // 10 · Fermer : glisser vers le haut, ou flèche retour
  await T.tap(206, 500);
  check('fermer2 : toucher au lieu de glisser → message', T.id === 'l6.fermer2' && T.toast().includes('glisser le doigt vers le haut'), T.toast());
  await T.swipe(206, 620, 206, 380);
  check('fermer2 : glisser vers le haut → Bravo', T.id === 'l6.fin', T.id);
  await T.step('l6.fermer2');
  await T.tap(316, 889);
  check('fermer2 : flèche retour → Bravo', T.id === 'l6.fin', T.id);

  // Fin
  await T.tap(206, 733);
  check('fin : Recommencer → l6.intro', T.id === 'l6.intro', T.id);
  await T.step('l6.fin');
  await T.tap(206, 813);
  check('fin : Leçon suivante → carte du parcours', T.id === 'carte', T.id);
}

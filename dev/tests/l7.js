// Leçon 7 : parcours complet par les gestes + un mauvais geste par type de geste.
export default async function (T, check) {
  const btn = async (b) => { document.querySelector(`.tbtn[data-btn="${b}"]`)?.click(); await T.sleep(50); await T.idle(); };
  // Centres des touches du code : colonnes 105 / 206 / 307, rangées 366 / 453 / 536 / 620
  const KEY = { 1: [105, 366], 2: [206, 453], 3: [307, 453], 4: [105, 453], del: [105, 620], ok: [307, 620] };
  const pin = async (x) => {
    await T.tap(...KEY[1]);
    check(`${x}1 : 1er chiffre → 2e`, T.id === `l7.${x}2`, T.id);
    await T.tap(...KEY.del);
    check(`${x}2 : ⌫ → retour au 1er chiffre`, T.id === `l7.${x}1`, T.id);
    for (const k of [1, 2, 3, 4]) await T.tap(...KEY[k]);
    check(`${x} : 4 chiffres → Valider (4 points)`, T.id === `l7.${x}ok` && document.querySelectorAll('.pin-dots i').length === 4, T.id);
  };

  // 1 · Réglages rapides (glisser vers le bas)
  await T.step('l7.intro');
  await T.tap(300, 24);
  check('intro : toucher au lieu de glisser → message', T.id === 'l7.intro' && T.toast().includes('glisser le doigt vers le bas'), T.toast());
  await T.swipe(300, 20, 300, 300);
  check('intro : glisser vers le bas → réglages rapides', T.id === 'l7.rapides', T.id);
  await btn('next');
  check('rapides : Suivant → bouton', T.id === 'l7.bouton', T.id);

  // 2 · Bouton marche / arrêt (toucher)
  await T.swipe(328, 88, 328, 200);
  check('bouton : glisser au lieu de toucher → message', T.id === 'l7.bouton' && T.toast().includes('sans bouger'), T.toast());
  await T.tap(328, 88);
  check('bouton : toucher → menu (4 choix)', T.id === 'l7.menu' && document.querySelectorAll('.l7-btn').length === 4, T.id);
  await T.tap(126, 248);
  check('menu : toucher un rond → « touchez Suivant »', T.id === 'l7.menu' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('menu : Suivant → redémarrer', T.id === 'l7.redemarrer', T.id);

  // 3 · Redémarrer, confirmer
  await T.tap(126, 248);
  check('redemarrer : toucher Éteindre → message', T.id === 'l7.redemarrer' && T.toast().includes('orange'), T.toast());
  await T.tap(286, 248);
  check('redemarrer : toucher → confirmer', T.id === 'l7.confirmR' && !!document.querySelector('.l7-big'), T.id);
  await T.tap(206, 400);
  check('confirmR : toucher le gros rond → écran verrouillé', T.id === 'l7.ouvrirR', T.id);

  // 4 · Déverrouiller (glisser vers le haut), puis le code
  await T.tap(206, 776);
  check('ouvrirR : toucher au lieu de glisser → message', T.id === 'l7.ouvrirR' && T.toast().includes('glisser le doigt vers le haut'), T.toast());
  await T.swipe(206, 780, 206, 500);
  check('ouvrirR : glisser vers le haut → code', T.id === 'l7.r1', T.id);
  await T.tap(206, 200);
  check('r1 : toucher hors du clavier → « un chiffre »', T.id === 'l7.r1' && T.toast().includes('chiffre'), T.toast());
  await btn('back');
  check('r1 : Retour → écran verrouillé', T.id === 'l7.ouvrirR', T.id);
  await T.swipe(206, 780, 206, 500);
  await pin('r');
  await T.tap(...KEY[2]);
  check('rok : toucher un chiffre → message', T.id === 'l7.rok' && T.toast().includes('orange'), T.toast());
  await T.tap(...KEY.ok);
  check('rok : OK → Éteindre', T.id === 'l7.eteindre', T.id);

  // 5 · Éteindre, confirmer
  await T.tap(126, 248);
  check('eteindre : toucher Éteindre → confirmer', T.id === 'l7.confirmE', T.id);
  await T.tap(206, 400);
  check('confirmE : toucher → écran éteint', T.id === 'l7.rallumer' && !!document.querySelector('.scr-off'), T.id);

  // 6 · Rallumer : appui long 3 s sur le bouton du côté
  T.fire('pointerdown', 399, 325);
  await T.sleep(300);
  const holding = document.querySelector('.off-power')?.classList.contains('holding');
  T.fire('pointerup', 399, 325);
  await T.sleep(60); await T.idle();
  check('rallumer : le bouton s’enfonce pendant l’appui', holding === true, String(holding));
  check('rallumer : appui trop court → message « gardez le doigt »', T.id === 'l7.rallumer' && T.toast().includes('gardez le doigt dessus'), T.toast());
  await T.hold(399, 325, 1500);
  check('rallumer : appui de 1,5 s → pas encore', T.id === 'l7.rallumer', T.id);
  await T.hold(399, 325, 3200);
  check('rallumer : appui de 3 s → écran verrouillé', T.id === 'l7.ouvrirA', T.id);
  await T.step('l7.rallumer');
  await btn('next');
  check('rallumer : Suivant → écran verrouillé', T.id === 'l7.ouvrirA', T.id);

  // 7 · Déverrouiller, code, puis Urgence
  await T.swipe(206, 780, 206, 500);
  check('ouvrirA : glisser vers le haut → code', T.id === 'l7.a1', T.id);
  await pin('a');
  await T.tap(...KEY.ok);
  check('aok : OK → Urgence', T.id === 'l7.urgence', T.id);
  await T.tap(286, 420);
  check('urgence : toucher Informations médicales → message', T.id === 'l7.urgence' && T.toast().includes('orange'), T.toast());
  await T.tap(126, 426);
  check('urgence : toucher → clavier 112', T.id === 'l7.secours' && !!document.querySelector('.scr-l7-urgence'), T.id);
  await T.hold(206, 680, 1700);
  check('secours : appui trop long → message', T.id === 'l7.secours' && T.toast().includes('brièvement'), T.toast());
  await T.tap(206, 680);
  check('secours : toucher le bouton vert → Bravo', T.id === 'l7.fin', T.id);

  // Fin
  await T.tap(206, 733);
  check('fin : Recommencer → l7.intro', T.id === 'l7.intro', T.id);
  await T.step('l7.fin');
  await T.tap(206, 813);
  check('fin : Leçon suivante → carte du parcours', T.id === 'carte' || T.toast().includes('bientôt'), `${T.id} ${T.toast()}`);
}

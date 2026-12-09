// Leçon 11 « Passer en mode sombre » : toute la leçon avec de vrais gestes, plus un mauvais geste de chaque sorte.
export default async function (T, check) {
  const tuto = globalThis.tuto;
  const cur = () => tuto.host.cur?.el;
  const ecran = () => cur()?.querySelector('.scr-l11-ecran');
  const dark = () => !!ecran()?.classList.contains('dark');
  // icônes de la barre d'état : noires (« bars-dark ») sur fond clair, blanches sur fond noir
  // point bleu du bouton choisi : 104 px sous « Clair », 295 px sous « Sombre »
  const pointLeft = () => ecran()?.querySelector('.l11-point')?.style.left;
  const barsDark = () => document.getElementById('stage').classList.contains('bars-dark');
  /** Bouton de la bulle (« next » ou « back ») : vrai clic sur le bouton. */
  const btn = async (k) => {
    const b = document.querySelector(`#tuto .tbtn-${k}`);
    if (!b) return false;
    b.click();
    await T.sleep(40);
    await T.idle();
    return true;
  };

  // --- Intro et tiroir des applis ---
  await T.step('l11.intro');
  await T.tap(206, 750);
  check('étape « Suivant » : toucher l’écran → message « Suivant »', T.id === 'l11.intro' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('Suivant → toutes les applications', T.id === 'l11.drawer', T.id);
  await T.tap(206, 500);
  check('toucher au lieu de glisser → message « glisser »', T.id === 'l11.drawer' && T.toast().includes('glisser'), T.toast());
  await T.swipe(206, 600, 206, 380);
  check('glisser vers le haut → toutes les applis', T.id === 'l11.param', T.id);
  await T.tap(...T.center(0));
  check('toucher Paramètres → écran Paramètres', T.id === 'l11.ecran' && !!cur()?.querySelector('.scr-l10-param'), T.id);

  // --- Paramètres > Écran ---
  await T.tap(206, 700);
  check('toucher à côté de « Écran » → message', T.id === 'l11.ecran' && T.toast().includes('entourée'), T.toast());
  await btn('back');
  check('Retour → toutes les applis', T.id === 'l11.param', T.id);
  await T.tap(...T.center(0));
  await T.tap(...T.center(0));
  check('toucher Écran → réglages de l’écran, en clair', T.id === 'l11.choix' && !!ecran() && !dark() && barsDark(), `${T.id} sombre=${dark()} icônes noires=${barsDark()}`);
  await T.tap(30, 62);
  check('flèche « < » de l’appli → retour aux Paramètres', T.id === 'l11.ecran', T.id);
  await T.tap(...T.center(0));
  await btn('next');
  check('Suivant → Passer en sombre', T.id === 'l11.sombre', T.id);

  // --- Sombre puis Clair ---
  await T.tap(110, 240);
  check('toucher Clair au lieu de Sombre → message, reste en clair', T.id === 'l11.sombre' && T.toast().includes('entourée') && !dark(), T.toast());
  await T.tap(...T.center(0));
  check('toucher Sombre → fond noir, icônes de la barre d’état blanches', T.id === 'l11.active' && dark() && !barsDark(), `${T.id} sombre=${dark()} icônes noires=${barsDark()}`);
  check('le rond bleu est sous « Sombre » (à droite)', pointLeft() === '295px', pointLeft());
  await btn('back');
  check('Retour → Passer en sombre (en clair)', T.id === 'l11.sombre' && !dark(), T.id);
  await T.tap(...T.center(0));
  await btn('next');
  check('Suivant → Revenir en clair (toujours sombre)', T.id === 'l11.clair' && dark(), T.id);
  await T.tap(300, 240);
  check('toucher Sombre au lieu de Clair → message', T.id === 'l11.clair' && T.toast().includes('entourée') && dark(), T.toast());
  await T.tap(...T.center(0));
  check('toucher Clair → fond blanc, icônes noires, rond bleu sous « Clair »', T.id === 'l11.revenu' && !dark() && barsDark() && pointLeft() === '104px', `${T.id} sombre=${dark()} icônes noires=${barsDark()}`);
  await btn('next');
  check('Suivant → Bravo, bouton « Terminer »', T.id === 'l11.fin' && cur()?.querySelector('.fin-next-txt')?.textContent.trim() === 'Terminer' && !cur()?.querySelector('.fin-next-arrow'), T.id);

  // --- Fin ---
  await T.tap(206, 600);
  check('toucher à côté des boutons → message', T.id === 'l11.fin' && T.toast() !== '', T.toast());
  await T.tap(206, 733);
  check('Recommencer → début de la leçon 11', T.id === 'l11.intro', T.id);
  await T.step('l11.fin');
  await T.tap(206, 813);
  check('Terminer → carte du parcours', T.id === 'carte', T.id);
}

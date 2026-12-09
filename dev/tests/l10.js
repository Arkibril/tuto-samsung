// Leçon 10 « Connecter le Wi-Fi » : toute la leçon avec de vrais gestes, plus un mauvais geste de chaque sorte.
export default async function (T, check) {
  const tuto = globalThis.tuto;
  const cur = () => tuto.host.cur?.el;
  const typed = () => cur()?.querySelector('.l10-dlg-typed')?.textContent ?? '';
  const wifiOff = () => !!document.querySelector('#statusbar .sb-wifi.off');
  /** Bouton de la bulle (« next » ou « back ») : vrai clic sur le bouton. */
  const btn = async (k) => {
    const b = document.querySelector(`#tuto .tbtn-${k}`);
    if (!b) return false;
    b.click();
    await T.sleep(40);
    await T.idle();
    return true;
  };
  /** Centre (coordonnées de la page) de la touche affichée data-key = k. */
  const keyAt = (k) => {
    const el = cur()?.querySelector(`[data-key="${k}"]`);
    if (!el) return [-100, -100];
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  /** Toucher une touche du clavier affiché, comme un doigt. */
  const key = (k) => T.tap(...keyAt(k));

  // --- Ouvrir les Paramètres ---
  await T.step('l10.intro');
  check('Wi-Fi éteint dans la barre d’état au début', wifiOff());
  await T.tap(206, 500);
  check('toucher au lieu de glisser → message « glisser »', T.id === 'l10.intro' && T.toast().includes('glisser'), T.toast());
  await T.swipe(206, 600, 206, 380);
  check('glisser vers le haut → toutes les applis', T.id === 'l10.param', T.id);
  await T.tap(300, 200);
  check('toucher à côté → message « partie entourée »', T.id === 'l10.param' && T.toast().includes('entourée'), T.toast());
  await T.tap(...T.center(0));
  check('toucher Paramètres → écran Paramètres', T.id === 'l10.connexions' && !!cur()?.querySelector('.scr-l10-param'), T.id);

  // --- Connexions > Wi-Fi ---
  await T.tap(...T.center(0));
  check('toucher Connexions → écran Connexions', T.id === 'l10.wifi' && !!cur()?.querySelector('.scr-l10-connexions'), T.id);
  await T.tap(30, 62);
  check('flèche « < » de l’appli → retour aux Paramètres', T.id === 'l10.connexions', T.id);
  await T.tap(...T.center(0));
  await T.tap(...T.center(0));
  check('toucher Wi-Fi → écran Wi-Fi, éteint', T.id === 'l10.allumer' && !cur()?.querySelector('.l10-switch.on'), T.id);
  await T.tap(206, 400);
  check('toucher à côté de l’interrupteur → message', T.id === 'l10.allumer' && T.toast().includes('entourée'), T.toast());
  await T.tap(...T.center(0));
  check('toucher l’interrupteur → Wi-Fi allumé (bleu)', T.id === 'l10.allume' && !!cur()?.querySelector('.l10-switch.on'), T.id);
  await T.tap(206, 750);
  check('étape « Suivant » : toucher l’écran → message « Suivant »', T.id === 'l10.allume' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('Suivant → liste des box', T.id === 'l10.box' && (cur()?.textContent || '').includes('Livebox-4F2A'), T.id);

  // --- Mot de passe ---
  await T.tap(...T.center(0));
  check('toucher la box → fenêtre « mot de passe »', T.id === 'l10.case' && !!cur()?.querySelector('.l10-dlg') && !cur()?.querySelector('.l10-kb'), T.id);
  await T.tap(...T.center(0));
  check('toucher la case vide → clavier', T.id === 'l10.afficher' && !!cur()?.querySelector('.l10-kb'), T.id);
  await T.tap(...T.center(0));
  check('cocher « Afficher le mot de passe »', T.id === 'l10.maj' && !!cur()?.querySelector('.l10-check.on'), T.id);

  await key('a');
  check('toucher « a » au lieu de « Maj » → message « Maj »', T.id === 'l10.maj' && T.toast().includes('Maj'), T.toast());
  T.fire('pointerdown', ...keyAt('maj'));
  await T.sleep(60);
  const pressed = !!cur()?.querySelector('[data-key="maj"].pressed');
  T.fire('pointerup', ...keyAt('maj'));
  await T.sleep(40);
  await T.idle();
  check('appui sur « Maj » → la touche s’enfonce', pressed);
  check('« Maj » → majuscules', T.id === 'l10.r' && !!cur()?.querySelector('.l10-key-maj.on') && cur()?.querySelector('[data-key="r"]')?.textContent.trim() === 'R', T.id);
  await key('r');
  check('R → « R » dans la case', T.id === 'l10.o' && typed() === 'R', `${T.id} « ${typed()} »`);
  await key('o');
  check('o → « Ro »', T.id === 'l10.s' && typed() === 'Ro', `${T.id} « ${typed()} »`);
  await key('z');
  check('mauvaise lettre (z au lieu de s) → message, rien n’est tapé', T.id === 'l10.s' && typed() === 'Ro' && T.toast().includes('s'), `${T.toast()} « ${typed()} »`);
  await key('s');
  await key('e');
  check('s puis e → « Rose »', T.id === 'l10.num' && typed() === 'Rose', `${T.id} « ${typed()} »`);
  await key('num');
  check('« ?123 » → clavier des chiffres', T.id === 'l10.d2' && !!cur()?.querySelector('[data-key="2"]'), T.id);
  await key('3');
  check('toucher 3 au lieu de 2 → message', T.id === 'l10.d2' && T.toast().includes('2'), T.toast());
  await key('2');
  await key('5');
  check('2 puis 5 → « Rose25 »', T.id === 'l10.excl' && typed() === 'Rose25', `${T.id} « ${typed()} »`);
  await key('excl');
  check('! → « Rose25! », Se connecter', T.id === 'l10.connect' && typed() === 'Rose25!', `${T.id} « ${typed()} »`);
  await btn('back');
  check('Retour → signe spécial, « Rose25 »', T.id === 'l10.excl' && typed() === 'Rose25', `${T.id} « ${typed()} »`);
  await key('excl');
  check('Wi-Fi toujours éteint dans la barre d’état avant la connexion', wifiOff());

  // --- Connexion ---
  await T.tap(...T.center(0));
  check('Se connecter → « Connecté » sous la box', T.id === 'l10.connecte' && cur()?.querySelector('.l10-connecte')?.textContent.trim() === 'Connecté', T.id);
  check('icône Wi-Fi allumée dans la barre d’état', !wifiOff());
  await btn('next');
  check('Suivant → l’icône en haut à droite', T.id === 'l10.icone' && !!document.querySelector('#tuto .l10-fleche-icone'), T.id);
  await btn('next');
  check('Suivant → Bravo', T.id === 'l10.fin', T.id);
  await T.tap(206, 733);
  check('Recommencer → début de la leçon 10', T.id === 'l10.intro', T.id);
  await T.step('l10.fin');
  await T.tap(206, 813);
  check('Leçon suivante → carte du parcours', T.id === 'carte', T.id);
}

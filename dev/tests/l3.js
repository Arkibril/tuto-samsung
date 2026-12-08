// Leçon 3 « L'écran d'accueil » : 5 explications, Retour / Suivant seulement.
export default async function (T, check) {
  const title = () => document.querySelector('#tuto .bubble-title')?.textContent || '';
  const has = (k) => !!document.querySelector(`#tuto .tbtn-${k}`);
  /** Bouton de la bulle (« next » ou « back ») : vrai clic sur le bouton. */
  const btn = async (k) => {
    const b = document.querySelector(`#tuto .tbtn-${k}`);
    if (!b) return false;
    b.click();
    await T.sleep(40);
    await T.idle();
    return true;
  };

  await T.step('l3.intro');
  check('1re étape : écran d’accueil, Suivant sans Retour', T.id === 'l3.intro' && title() === 'L’écran d’accueil' && has('next') && !has('back'), `${title()} next=${has('next')} back=${has('back')}`);
  await T.tap(206, 650);
  check('toucher l’écran → message « Suivant »', T.id === 'l3.intro' && T.toast().includes('Suivant'), T.toast());
  await T.swipe(206, 700, 206, 400);
  check('glisser au lieu de Suivant → message, on reste', T.id === 'l3.intro' && T.toast().includes('Suivant'), `${T.id} ${T.toast()}`);

  const order = [
    ['l3.haut', 'En haut de l’écran'],
    ['l3.apps', 'Les applications'],
    ['l3.dock', 'Vos applis préférées'],
    ['l3.nav', 'Les 3 boutons du bas'],
  ];
  for (const [id, t] of order) {
    await btn('next');
    check(`Suivant → ${t}`, T.id === id && title() === t && has('back') && has('next'), `${T.id} ${title()}`);
  }
  await btn('back');
  check('Retour → Vos applis préférées', T.id === 'l3.dock', T.id);
  await btn('back');
  await btn('back');
  await btn('back');
  check('Retour ×3 → 1re étape', T.id === 'l3.intro', T.id);
  for (let i = 0; i < 4; i++) await btn('next');
  check('de nouveau à la 5e étape', T.id === 'l3.nav', T.id);
  await btn('next');
  check('dernier Suivant → leçon 4', T.id === 'l4.intro' || T.toast().includes('bientôt'), `${T.id} ${T.toast()}`);
}

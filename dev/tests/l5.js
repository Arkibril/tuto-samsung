// Exemple de test de leçon : chaque check(libellé, vrai/faux, détail).
export default async function (T, check) {
  await T.step('l5.drawer');
  await T.tap(206, 500);
  check('toucher au lieu de glisser → message', T.id === 'l5.drawer' && T.toast().includes('glisser'), T.toast());
  await T.swipe(206, 600, 206, 380);
  check('glisser vers le haut → Contacts', T.id === 'l5.contacts', T.id);
  await T.tap(...T.center(0));
  check('toucher Contacts → liste', T.id === 'l5.list', T.id);
  await T.swipe(264, 380, 264, 190);
  check('faire défiler la liste', T.id === 'l5.name', T.id);
  await T.step('l5.fin');
  await T.tap(206, 813);
  check('Leçon suivante → carte du parcours', T.id === 'carte' || T.toast().includes('bientôt'), `${T.id} ${T.toast()}`);
}

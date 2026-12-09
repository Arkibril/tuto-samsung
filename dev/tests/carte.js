// Carte du parcours : leçons verrouillées tant que la précédente n'est pas finie.
export default async function (T, check) {
  localStorage.removeItem('c2p-tuto-parcours');
  const lvl = (n) => document.querySelector(`#screens .screen:last-child [data-level="${n}"]`);
  const state = (n) => ['done', 'now', 'locked'].find((s) => lvl(n)?.classList.contains(`cr-${s}`));

  await T.step('o6');
  await T.tap(206, 813);
  check('fin de l’introduction → carte du parcours', T.id === 'carte', T.id);
  await T.step('o2');
  await T.tap(353, 64);
  check('« Passer » → carte du parcours', T.id === 'carte', T.id);

  await T.step('carte');
  check('parcours vierge : leçon 1 ouverte, leçon 2 fermée', state(1) === 'now' && state(2) === 'locked', `${state(1)} ${state(2)}`);
  await T.tap(318, 704);
  check('toucher la leçon 2 fermée → message, on reste', T.id === 'carte' && T.toast().includes('Terminez d’abord la leçon 1'), T.toast());

  await T.step('l2.fin');
  await T.tap(206, 813);
  check('Bravo leçon 1 → « Leçon suivante » mène à la carte', T.id === 'carte', T.id);
  check('leçon 1 terminée, leçon 2 ouverte, leçon 3 fermée', state(1) === 'done' && state(2) === 'now' && state(3) === 'locked', `${state(1)} ${state(2)} ${state(3)}`);
  await T.tap(318, 704);
  check('toucher la leçon 2 → elle commence', T.id === 'l3.intro', T.id);

  await T.step('l3.nav');
  check('leçon 2 (sans écran Bravo) notée finie à sa dernière étape', JSON.parse(localStorage.getItem('c2p-tuto-parcours')).includes(3), localStorage.getItem('c2p-tuto-parcours'));
  await T.tap(92, 770);
  await T.step('carte');
  await T.tap(92, 770);
  check('toucher une leçon déjà finie → on peut la refaire', T.id === 'l2.v', T.id);
  localStorage.removeItem('c2p-tuto-parcours');
}

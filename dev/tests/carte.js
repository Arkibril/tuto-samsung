// Carte du parcours : leçons verrouillées tant que la précédente n'est pas finie.
export default async function (T, check) {
  localStorage.removeItem('c2p-tuto-parcours');
  const lvl = (n) => document.querySelector(`#screens .screen:last-child [data-level="${n}"]`);
  const state = (n) => ['done', 'now', 'locked'].find((s) => lvl(n)?.classList.contains(`cr-${s}`));

  await T.step('o6');
  await T.tap(206, 813);
  check('« Commencer la leçon » → leçon 1', T.id === 'l2.v', T.id);
  await T.step('o2');
  await T.tap(353, 64);
  check('« Passer » → carte du parcours', T.id === 'carte', T.id);

  await T.step('carte');
  check('parcours vierge : leçon 1 ouverte, leçon 2 fermée', state(1) === 'now' && state(2) === 'locked', `${state(1)} ${state(2)}`);
  await T.tap(318, 704);
  check('toucher la leçon 2 fermée → message, on reste', T.id === 'carte' && T.toast().includes('Terminez d’abord la leçon 1'), T.toast());

  const locked = () => [2, 3, 4, 5, 6, 7, 8, 9, 10].filter((n) => state(n) !== 'locked');
  check('les leçons 2 à 10 sont toutes fermées', locked().length === 0, locked().join(','));
  check('« Touchez ici » sur la leçon 1', lvl(1)?.querySelector('.cr-here')?.textContent === 'Touchez ici', lvl(1)?.textContent);

  localStorage.setItem('c2p-tuto-parcours', '[2,4,5]');
  await T.step('carte');
  const st = [1, 2, 3, 4, 5, 6].map(state).join(' ');
  check('leçons finies hors ordre : seule la leçon 2 est ouverte, le reste fermé', st === 'done now locked locked locked locked', st);
  localStorage.removeItem('c2p-tuto-parcours');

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

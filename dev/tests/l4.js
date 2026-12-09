// Leçon 4 « Les gestes de base » : toute la leçon par les gestes, et un mauvais geste par type de geste.
export default async function (T, check) {
  const btn = async (b) => { document.querySelector(`#tuto .bubble [data-btn="${b}"]`).click(); await T.sleep(40); await T.idle(); };
  const part = (n) => document.querySelector(`#screens .screen:last-child [data-part="${n}"]`);

  // 1 — toucher une fois
  await T.step('l4.intro');
  await T.swipe(155, 650, 155, 560);
  check('1 · glisser au lieu de toucher → message, on reste', T.id === 'l4.intro' && T.toast().includes('glissé'), T.toast());
  await T.tap(300, 300);
  check('1 · toucher à côté → message', T.id === 'l4.intro' && T.toast().includes('entourée'), T.toast());
  await T.tap(155, 650);
  check('1 · toucher Galerie → Vos photos', T.id === 'l4.photos', T.id);

  // 2 — explication : seul « Suivant » avance
  await T.tap(206, 300);
  check('2 · toucher la grille → « Suivant »', T.id === 'l4.photos' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('2 · Suivant → Voir plus de photos', T.id === 'l4.scroll', T.id);

  // 3 — faire monter la grille
  await T.tap(206, 600);
  check('3 · toucher au lieu de glisser → message', T.id === 'l4.scroll' && T.toast().includes('glisser'), T.toast());
  await T.swipe(264, 450, 264, 700);
  check('3 · glisser vers le bas → « vers le haut »', T.id === 'l4.scroll' && T.toast().includes('vers le haut'), T.toast());
  const g0 = part('grid');
  const pts = T.line(264, 700, 264, 450);
  T.fire('pointerdown', ...pts[0]);
  for (const p of pts.slice(1, 7)) { await T.sleep(16); T.fire('pointermove', ...p); }
  const follow = g0?.style.transform || '';
  for (const p of pts.slice(7)) { await T.sleep(16); T.fire('pointermove', ...p); }
  T.fire('pointerup', ...pts[pts.length - 1]);
  await T.sleep(40); await T.idle();
  check('3 · la grille suit le doigt pendant le glisser', /translate3d\(0px, -\d/.test(follow), follow);
  check('3 · glisser vers le haut → Revenir au début', T.id === 'l4.scrollback', T.id);
  check('3b · grille défilée de 208 px', document.querySelector('#screens .l4g-inner')?.style.top === '-208px');

  // 3b — faire descendre la grille
  await T.swipe(264, 700, 264, 450);
  check('3b · glisser vers le haut → « vers le bas »', T.id === 'l4.scrollback' && T.toast().includes('vers le bas'), T.toast());
  await T.swipe(264, 420, 264, 700);
  check('3b · glisser vers le bas → Ouvrir une photo', T.id === 'l4.open', T.id);

  // 4 — ouvrir une photo
  await T.tap(40, 600);
  check('4 · toucher une autre photo → message', T.id === 'l4.open' && T.toast().includes('entourée'), T.toast());
  await T.tap(154, 454);
  check('4 · toucher la photo → La photo en grand', T.id === 'l4.viewer', T.id);
  await btn('next');
  check('5 · Suivant → Toucher deux fois', T.id === 'l4.double', T.id);

  // 6 — toucher deux fois
  await T.tap(206, 417);
  await T.sleep(850);
  check('6 · un seul toucher → « une deuxième fois »', T.id === 'l4.double' && T.toast().includes('deuxième'), T.toast());
  await T.double(206, 417);
  check('6 · double toucher → photo agrandie', T.id === 'l4.zoomed', T.id);
  await btn('next');
  check('6c · Suivant → Voir en plus gros', T.id === 'l4.pinch', T.id);

  // 7 — écarter deux doigts
  await T.swipe(180, 420, 120, 480);
  check('7 · un seul doigt → « deux doigts »', T.id === 'l4.pinch' && T.toast().includes('deux doigts'), T.toast());
  await T.pinch(206, 417, 15);
  check('7 · écart trop petit → « un peu plus »', T.id === 'l4.pinch' && T.toast().includes('un peu plus'), T.toast());
  const z = part('zoom');
  T.fire('pointerdown', 181, 417, 1); await T.sleep(30); T.fire('pointerdown', 231, 417, 2);
  for (let i = 1; i <= 8; i++) { await T.sleep(30); T.fire('pointermove', 181 - i * 9, 417, 1); T.fire('pointermove', 231 + i * 9, 417, 2); }
  const sc = Number(z?.style.scale || 0);
  T.fire('pointerup', 303, 417, 2); await T.sleep(30); T.fire('pointerup', 109, 417, 1); await T.sleep(60); await T.idle();
  check('7 · la photo grandit pendant l’écart', sc > 1.5, String(sc));
  check('7 · écarter deux doigts → Photo suivante', T.id === 'l4.swipe', T.id);

  // 8 — glisser vers la gauche
  await T.swipe(120, 430, 330, 430);
  check('8 · glisser vers la droite → « vers la gauche »', T.id === 'l4.swipe' && T.toast().includes('vers la gauche'), T.toast());
  const bar = () => document.querySelector('#screens .screen:last-child .l4v-tools')?.getBoundingClientRect().left;
  const bar0 = bar();
  await T.swipe(330, 430, 100, 430);
  check('8 · glisser vers la gauche → photo suivante', T.id === 'l4.next', T.id);
  check('8 · seule la photo change : le reste de l’écran ne bouge pas', document.querySelectorAll('#screens .screen').length === 1 && bar() === bar0, `${bar0} → ${bar()}`);
  await T.swipe(100, 430, 330, 430);
  check('8b · glisser vers la droite → photo précédente', T.id === 'l4.swipe', T.id);
  await T.swipe(330, 430, 100, 430);
  await btn('next');
  check('8b · Suivant → Revenir en arrière', T.id === 'l4.back', T.id);

  // 9 — flèche de la barre du bas
  await T.tap(206, 889);
  check('9 · toucher le rond au lieu de la flèche → message', T.id === 'l4.back' && T.toast().includes('bouton entouré'), T.toast());
  await T.tap(316, 889);
  check('9 · flèche → grille (Revenir au début)', T.id === 'l4.home', T.id);

  // 10 — rond de la barre du bas
  await T.tap(206, 889);
  check('10 · rond → accueil (Appuyer longtemps)', T.id === 'l4.hold', T.id);

  // 11 — appui long
  await T.tap(155, 650);
  check('11 · toucher bref → « un peu plus longtemps »', T.id === 'l4.hold' && T.toast().includes('plus longtemps'), T.toast());
  await T.hold(155, 650, 900);
  check('11 · appui de 0,9 s → pas assez long', T.id === 'l4.hold', T.id);
  await T.hold(155, 650, 1500);
  check('11 · appui long (1,3 s) → menu de l’appli', T.id === 'l4.menu', T.id);
  check('11c · le menu « Galerie » est affiché', !!document.querySelector('#screens .l4-menu'));
  await T.sleep(2700); await T.idle();
  check('11c · on attend 2,5 s → on reste (pas de passage seul)', T.id === 'l4.menu', T.id);
  await T.tap(206, 760);
  check('11c · toucher l’écran → on reste', T.id === 'l4.menu', T.id);
  await btn('next');
  check('11c · Suivant → Déplacer', T.id === 'l4.drag', T.id);

  // 12 — glisser-déposer
  await T.dragTo(155, 650, 254, 650, 60);
  check('12 · glisser sans attendre → « appuyé un moment »', T.id === 'l4.drag' && T.toast().includes('appuyé'), T.toast());
  await T.dragTo(155, 650, 155, 820, 650);
  check('12 · lâcher au mauvais endroit → « à l’endroit indiqué »', T.id === 'l4.drag' && T.toast().includes('endroit indiqué'), T.toast());
  const lift = part('galerie');
  T.fire('pointerdown', 155, 650); await T.sleep(650);
  for (const [x, y] of T.line(155, 650, 210, 650).slice(1)) { await T.sleep(20); T.fire('pointermove', x, y); }
  const lifted = lift?.classList.contains('lifted') && getComputedStyle(lift).opacity === '1' && /translate3d\(5\d/.test(lift.style.transform);
  for (const [x, y] of T.line(210, 650, 254, 650).slice(1)) { await T.sleep(20); T.fire('pointermove', x, y); }
  T.fire('pointerup', 254, 650); await T.sleep(60); await T.idle();
  check('12 · Galerie soulevée suit le doigt', lifted, lift?.style.transform);
  check('12 · déposer sur le rond → « C’est rangé ! »', T.id === 'l4.range', T.id);
  const gx = document.querySelector('#screens .screen:last-child [data-app="galerie"]')?.style.left;
  const px = document.querySelector('#screens .screen:last-child [data-app="playstore"]')?.style.left;
  check('12b · Galerie et Play Store ont échangé leur place', gx === '221px' && px === '122px', `${gx} ${px}`);
  await T.sleep(1200); await T.idle();
  check('12b · on reste sur « C’est rangé ! » sans toucher', T.id === 'l4.range', T.id);
  await btn('next');
  check('12b · Suivant → Bravo', T.id === 'l4.fin', T.id);

  // Fin
  await T.tap(206, 733);
  check('Fin · Recommencer → début de la leçon 4', T.id === 'l4.intro', T.id);
  await T.step('l4.fin');
  await T.tap(206, 813);
  check('Fin · Leçon suivante → carte du parcours', T.id === 'carte', T.id);
}

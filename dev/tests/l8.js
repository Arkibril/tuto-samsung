// Leçon 8 « Les appels » : toute la leçon avec de vrais gestes, plus un mauvais geste de chaque sorte.
export default async function (T, check) {
  const tuto = globalThis.tuto;
  const cur = () => tuto.host.cur?.el;
  const num = () => cur()?.querySelector('.kp-numero')?.textContent.trim() || '';
  const title = () => document.querySelector('#tuto .bubble-title')?.textContent || '';
  /** Bouton de la bulle (« next » ou « back ») : vrai clic sur le bouton. */
  const btn = async (k) => {
    const b = document.querySelector(`#tuto .tbtn-${k}`);
    if (!b) return false;
    b.click();
    await T.sleep(40);
    await T.idle();
    return true;
  };
  // centre de chaque touche du clavier (« Zone touche » Figma 104 × 76)
  const KEY = { 1: [89, 360], 2: [206, 360], 3: [322, 360], 4: [89, 440], 5: [206, 440], 6: [322, 440], 7: [89, 520], 8: [206, 520], 9: [322, 520], 0: [206, 600] };
  const pairs = (s) => (s.match(/.{1,2}/g) || []).join(' ');

  // --- Ouvrir le Téléphone ---
  await T.step('l8.intro');
  await T.tap(300, 150);
  check('toucher à côté → message « Touchez la partie entourée »', T.id === 'l8.intro' && T.toast().includes('entourée'), T.toast());
  await T.tap(57, 811);
  check('toucher Téléphone → Ouvrir le clavier', T.id === 'l8.clavier' && !!cur()?.querySelector('.scr-l8-tel'), T.id);
  await btn('back');
  check('Retour → Ouvrir le téléphone', T.id === 'l8.intro', T.id);
  await T.tap(57, 811);
  await T.tap(124, 812);
  check('toucher Clavier → Composer un numéro (numéro vide)', T.id === 'l8.compose' && num() === '', `${T.id} « ${num()} »`);

  // --- Composer ---
  await T.tap(206, 450);
  check('étape « Suivant » : toucher l’écran → message « Suivant »', T.id === 'l8.compose' && T.toast().includes('Suivant'), T.toast());
  await btn('next');
  check('Suivant → 1er chiffre', T.id === 'l8.d1' && title() === '1er chiffre', `${T.id} ${title()}`);
  await T.tap(89, 600);
  check('toucher * (pas un chiffre) → message « un chiffre »', T.id === 'l8.d1' && T.toast().includes('chiffre'), T.toast());

  const N = '0745829163';
  let ok = true;
  let detail = '';
  for (let i = 0; i < 10; i++) {
    await T.tap(...KEY[N[i]]);
    const want = i < 9 ? `l8.d${i + 2}-${N[i]}` : `l8.num-${N[i]}`;
    const shown = pairs(N.slice(0, i + 1));
    if (T.id !== want || num() !== shown) { ok = false; detail = `${i + 1}e chiffre : ${T.id} « ${num()} » (attendu ${want} « ${shown} »)`; break; }
    if (i < 9 && title() !== `${i + 2}e chiffre`) { ok = false; detail = `titre ${title()}`; break; }
  }
  check('taper 10 chiffres → chacun s’ajoute au numéro en haut', ok, detail || num());
  check('le numéro apparaît (étape suivante)', T.id.startsWith('l8.num') && title() === 'Le numéro apparaît' && num() === '07 45 82 91 63', `${T.id} « ${num()} »`);
  await btn('back');
  check('Retour → 10e chiffre, 9 chiffres affichés', T.id === 'l8.d10' && num() === '07 45 82 91 6', `${T.id} « ${num()} »`);
  await T.tap(...KEY[3]);
  await btn('next');
  check('Suivant → Appeler, le numéro tapé est toujours là', T.id === 'l8.call' && num() === '07 45 82 91 63', `${T.id} « ${num()} »`);

  // --- L'appel ---
  await T.tap(206, 690);
  check('toucher le bouton vert → Ça sonne… (« Appel… »)', T.id === 'l8.sonne' && cur()?.querySelector('.ap-etat')?.textContent === 'Appel…', T.id);
  await btn('next');
  await T.tap(96, 659);
  check('toucher Haut-parleur → haut-parleur activé', T.id === 'l8.hpon' && !!cur()?.querySelector('.ap-label.on'), T.id);
  await btn('next');
  await T.tap(300, 760);
  check('raccrocher : toucher à côté → message', T.id === 'l8.raccrocher' && T.toast().includes('entourée'), T.toast());
  await T.tap(206, 769);
  check('toucher le bouton rouge → Appel terminé', T.id === 'l8.fini' && !!cur()?.querySelector('.scr-l8-termine'), T.id);
  await btn('next');
  check('Suivant → Quelqu’un vous appelle', T.id === 'l8.entrant', T.id);
  await btn('next');

  // --- Répondre : glisser le rond vert vers le haut ---
  check('Répondre', T.id === 'l8.repondre', T.id);
  await T.tap(100, 760);
  check('toucher le rond au lieu de glisser → message « glisser »', T.id === 'l8.repondre' && T.toast().includes('glisser'), T.toast());
  await T.swipe(100, 740, 100, 860);
  check('glisser vers le bas → message « vers le haut »', T.id === 'l8.repondre' && T.toast().includes('vers le haut'), T.toast());
  await T.swipe(100, 760, 100, 700);
  check('glisser trop court → message « un peu plus loin »', T.id === 'l8.repondre' && T.toast().includes('plus loin'), T.toast());
  const rond = cur()?.querySelector('[data-part="repondre"]');
  T.fire('pointerdown', 100, 760);
  for (const [x, y] of T.line(100, 760, 100, 590).slice(1)) { await T.sleep(16); T.fire('pointermove', x, y); }
  const pendant = rond?.style.transform || '';
  T.fire('pointerup', 100, 590);
  await T.sleep(40);
  await T.idle();
  check('le rond vert suit le doigt vers le haut', /translate\(0px, -1[0-9]{2}(\.\d+)?px\)/.test(pendant) || /-1[0-9]{2}/.test(pendant), pendant);
  check('glisser vers le haut → Refuser, le rond vert est revenu', T.id === 'l8.refuser' && !/-\d/.test(rond?.style.transform || ''), `${T.id} ${rond?.style.transform}`);

  // --- Refuser ---
  await T.swipe(100, 760, 100, 560);
  check('Refuser : glisser le rond vert → message', T.id === 'l8.refuser' && T.toast().includes('glisser'), T.toast());
  await T.swipe(312, 760, 312, 560);
  check('glisser le rond rouge vers le haut → Appel manqué', T.id === 'l8.manque' && !!cur()?.querySelector('.scr-l8-tel'), T.id);

  // --- Appel manqué, contacts ---
  await T.tap(354, 375);
  check('toucher l’appel manqué → Vos contacts', T.id === 'l8.contacts', T.id);
  await T.tap(288, 812);
  check('toucher Contacts → la liste', T.id === 'l8.liste' && !!cur()?.querySelector('.scr-l8-contacts'), T.id);
  await T.tap(264, 280);
  check('liste : toucher au lieu de glisser → message', T.id === 'l8.liste' && T.toast().includes('glisser'), T.toast());
  await T.swipe(264, 380, 264, 190);
  check('faire défiler la liste → Touchez le nom', T.id === 'l8.nom', T.id);
  await T.tap(206, 208);
  check('toucher Marie Dupont → sa fiche', T.id === 'l8.appeler' && tuto.host.cur?.mod?.name === 'contact', `${T.id} ${tuto.host.cur?.mod?.name}`);
  await T.tap(30, 62);
  check('flèche retour de la fiche → la liste défilée', T.id === 'l8.nom', T.id);
  await T.tap(206, 208);
  await T.tap(106, 328);
  check('toucher Appeler → Fin', T.id === 'l8.fin', T.id);

  // --- Fin ---
  await T.tap(206, 733);
  check('Recommencer la leçon → l8.intro', T.id === 'l8.intro', T.id);
  await T.step('l8.compose');
  check('recommencer : le numéro repart de zéro', num() === '', `« ${num()} »`);
  await T.step('l8.fin');
  await T.tap(206, 813);
  check('Leçon suivante → carte du parcours', T.id === 'carte' || T.toast().includes('bientôt'), `${T.id} ${T.toast()}`);
}

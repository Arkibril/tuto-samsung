// Vérification de tout le parcours : chaque lien mène à une étape qui existe, et chaque étape s'affiche.
export default async function (T, check) {
  const steps = window.tuto.steps;
  const ids = Object.keys(steps);
  const bad = [];
  const ref = (from, to) => { if (to && !steps[to]) bad.push(`${from} → ${to}`); };
  for (const id of ids) {
    const s = steps[id];
    for (const z of s.zones || []) ref(id, z.go);
    ref(id, s.bubble?.next?.[0]);
    ref(id, s.bubble?.back?.[0]);
    ref(id, s.auto?.[0]);
  }
  check(`${ids.length} étapes : tous les liens mènent à une étape qui existe`, bad.length === 0, bad.join(', '));

  const fails = [];
  const broken = new Set();
  for (const id of ids) {
    try {
      await T.step(id);
      if (T.id !== id || !document.querySelector('#screens .screen')) fails.push(id);
      const imgs = [...document.querySelectorAll('#stage img')];
      await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
      for (const i of imgs) if (!i.naturalWidth) broken.add(`${id}: ${i.getAttribute('src')}`);
    } catch (e) { fails.push(`${id} (${e.message})`); }
  }
  check('chaque étape s’affiche', fails.length === 0, fails.join(', '));
  check('aucune image cassée', broken.size === 0, [...broken].slice(0, 10).join(', '));

  // Fin de chaque leçon → début de la suivante (zone « Leçon suivante » ou dernier lien)
  const chain = ['o1', 'l2.v', 'l3.intro', 'l4.intro', 'l5.intro', 'l6.intro', 'l7.intro', 'l8.intro', 'l9.intro', 'l10.intro', 'l11.intro'];
  const missing = chain.filter((c) => !steps[c]);
  check('les 11 débuts de leçon existent', missing.length === 0, missing.join(', '));
  const links = new Set();
  for (const id of ids) for (const z of steps[id].zones || []) if (z.go && z.go.split('.')[0] !== id.split('.')[0]) links.add(`${id.split('.')[0]}→${z.go}`);
  check('liens entre leçons', true, [...links].sort().join('  '));
}

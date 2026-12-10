// Parcours : les 10 leçons dans l'ordre, et celles déjà terminées (gardées dans le téléphone).
// Une leçon est terminée quand on atteint sa dernière étape (`end`, par défaut 'lN.fin').
export const LESSONS = [
  { id: 2, title: 'Allumer et déverrouiller', start: 'l2.v' },
  { id: 3, title: 'L’écran d’accueil', start: 'l3.intro', end: 'l3.nav' }, // pas d'écran « Bravo » dans Figma
  { id: 4, title: 'Les gestes : toucher, glisser…', start: 'l4.intro' },
  { id: 5, title: 'Les 3 boutons du bas', start: 'l5.intro' },
  { id: 6, title: 'Les notifications', start: 'l6.intro' },
  { id: 7, title: 'Éteindre et redémarrer', start: 'l7.intro' },
  { id: 8, title: 'Appeler vos proches', start: 'l8.intro' },
  { id: 9, title: 'Vos photos', start: 'l9.intro' },
  { id: 10, title: 'Le Wi-Fi', start: 'l10.intro' },
  { id: 11, title: 'Le mode sombre', start: 'l11.intro' },
].map((l, i) => ({ ...l, n: i + 1, end: l.end || `l${l.id}.fin` }));

const KEY = 'c2p-tuto-parcours';
let just = null; // leçon terminée à l'instant : la carte joue l'ouverture de la suivante une fois

export function doneIds() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => LESSONS.some((l) => l.id === x)) : [];
  } catch {
    return [];
  }
}

/** À appeler à chaque étape : si c'est la dernière d'une leçon, la leçon est notée terminée. */
export function noteStep(stepId) {
  const l = LESSONS.find((x) => x.end === stepId);
  if (!l) return;
  const done = doneIds();
  if (done.includes(l.id)) return;
  done.push(l.id);
  just = l.id;
  try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* navigation privée : on garde en mémoire seulement */ }
}

/** Leçon terminée juste avant d'ouvrir la carte (une seule fois), sinon null. */
export function takeJust() {
  const j = just;
  just = null;
  return j;
}

const SEEN = 'c2p-tuto-carte-vue';
let mapSeen = false;

/** Vrai la toute première fois que la carte s'ouvre (visite guidée), faux ensuite. */
export function firstMap() {
  try { mapSeen ||= !!localStorage.getItem(SEEN); localStorage.setItem(SEEN, '1'); } catch { /* navigation privée : mémoire seulement */ }
  const first = !mapSeen;
  mapSeen = true;
  return first;
}

export function resetProgress() {
  just = null;
  mapSeen = false;
  try { localStorage.removeItem(KEY); localStorage.removeItem(SEEN); } catch { /* rien */ }
}

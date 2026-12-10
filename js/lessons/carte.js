// Carte du parcours : on y arrive à la fin de chaque leçon. Toucher une leçon ouverte la lance ;
// une leçon fermée tremble et un message dit laquelle finir d'abord (voir act 'level' dans tuto.js).
// À la toute première ouverture, une visite guidée (façon jeu) explique la carte : 'carte.t1' → 't5', puis la carte.
import { LESSONS, doneIds, takeJust, firstMap } from '../progress.js';
import { POS } from '../screens/carte.js';

/** Index de la leçon ouverte (comme l'écran carte). */
const now = () => {
  const done = doneIds();
  const i = LESSONS.findIndex((l) => !done.includes(l.id));
  return i < 0 ? LESSONS.length : i;
};

// Une explication de la visite : trou de lumière + bulle avec Retour / Suivant. Le trou et la bulle
// sont calculés à l'affichage, car la leçon ouverte dépend du parcours (getters).
const explain = (where, title, text, why, back, next) => ({
  screen: 'carte',
  p: () => ({ done: doneIds() }), // même écran pour toute la visite : seule la bulle change
  ov: 0.65,
  get hole() { return where().hole; },
  get bubble() { return { at: 'bottom', box: [16, where().end - 320, 380, 320], title, text, why, back, next }; },
  hint: 'next',
});

export default {
  carte: {
    screen: 'carte',
    p: () => ({ done: doneIds(), just: takeJust() }),
    // visite seulement s'il reste une leçon fermée à montrer
    first: () => (now() < LESSONS.length - 1 && firstMap() ? 'carte.t1' : null),
    zones: [{ el: '[data-level]', g: 'tap', act: 'level' }],
    hint: 'Touchez <b>la leçon entourée en orange</b> pour la commencer.',
  },
  'carte.t1': explain(
    () => ({ hole: ['r', 8, 40, 396, 822, 20], end: 620 }),
    'Voici votre parcours',
    'Ce chemin montre les 10 leçons. On les fait dans l’ordre : la 1 en bas, la 10 tout en haut.',
    'Apprendre pas à pas, sans se perdre.',
    undefined, ['carte.t2'],
  ),
  'carte.t2': explain(
    () => ({ hole: ['r', 12, 40, 324, 102, 20], end: 470 }),
    'Où vous en êtes',
    'Ici, le nombre de leçons finies. La barre se remplit à chaque leçon terminée.',
    'Voir le chemin déjà fait et celui qui reste.',
    ['carte.t1'], ['carte.t3'],
  ),
  'carte.t3': explain(
    () => { const [x, y] = POS[Math.min(now(), 9)]; return { hole: ['r', x - 92, y - 78, 184, 160, 20], end: y - 102 }; },
    'La leçon à faire',
    'La leçon en orange, avec « Touchez ici », est celle du moment. Touchez-la pour la commencer.',
    'Savoir toujours où reprendre.',
    ['carte.t2'], ['carte.t4'],
  ),
  'carte.t4': explain(
    () => { const [x, y] = POS[Math.min(now() + 1, 9)]; return { hole: ['r', x - 92, y - 34, 184, 116, 20], end: y - 58 }; },
    'Les leçons fermées',
    'Le cadenas veut dire : leçon fermée. Elle s’ouvre quand vous finissez celle d’avant. Une leçon finie a une coche : vous pouvez la refaire.',
    undefined,
    ['carte.t3'], ['carte.t5'],
  ),
  'carte.t5': explain(
    () => ({ hole: ['e', 48, 92, 112, 100], end: 524 }),
    'L’arrivée',
    'Tout en haut, la coupe s’allume quand les 10 leçons sont finies. À vous de jouer !',
    undefined,
    ['carte.t4'], ['carte'],
  ),
};

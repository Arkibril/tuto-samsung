// Carte du parcours : on y arrive à la fin de chaque leçon. Toucher une leçon ouverte la lance ;
// une leçon fermée tremble et un message dit laquelle finir d'abord (voir act 'level' dans tuto.js).
import { doneIds, takeJust } from '../progress.js';

export default {
  carte: {
    screen: 'carte',
    p: () => ({ done: doneIds(), just: takeJust() }),
    zones: [{ el: '[data-level]', g: 'tap', act: 'level' }],
    hint: 'Touchez <b>la leçon entourée en orange</b> pour la commencer.',
  },
};

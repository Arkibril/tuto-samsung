// Toutes les étapes, à plat : 'o1'…'o6' (Onboarding), puis 'lN.*' pour chaque leçon.
// Chaque leçon commence à 'lN.intro' (sauf la 2 : 'l2.v') ; sa fin propose « Leçon suivante ».
import onboarding from './onboarding.js';
import l2 from './l2.js';
import l3 from './l3.js';
import l4 from './l4.js';
import l5 from './l5.js';
import l6 from './l6.js';
import l7 from './l7.js';
import l8 from './l8.js';
import l9 from './l9.js';
import l10 from './l10.js';
import l11 from './l11.js';
import carte from './carte.js';

export const STEPS = { ...onboarding, ...l2, ...l3, ...l4, ...l5, ...l6, ...l7, ...l8, ...l9, ...l10, ...l11, ...carte };
export const START = 'o1';

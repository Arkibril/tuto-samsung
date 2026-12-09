// Onboarding (Figma 268:13824 → 268:14120). Les écrans 1 à 5 sont l'appli elle-même : pas de bulle.
const PASSER = { r: [307, 40, 93, 48], g: 'tap', go: 'carte', tr: 'DISSOLVE' };
const retour = (go) => ({ r: [12, 40, 125, 48], g: 'tap', go, tr: 'SLIDE_OUT-RIGHT' });
const suite = (go) => ({ r: [24, 781, 364, 64], g: 'tap', go, tr: 'SLIDE_IN-LEFT' });

export default {
  o1: { screen: 'onboarding', p: { n: 1 }, zones: [PASSER, suite('o2')], hint: 'app' },
  o2: { screen: 'onboarding', p: { n: 2 }, zones: [retour('o1'), PASSER, suite('o3')], hint: 'app' },
  o3: { screen: 'onboarding', p: { n: 3 }, zones: [retour('o2'), PASSER, suite('o4')], hint: 'app' },
  o4: { screen: 'onboarding', p: { n: 4 }, zones: [retour('o3'), PASSER, suite('o5')], hint: 'app' },
  o5: {
    screen: 'onboarding',
    p: (s) => ({ n: 5, textSize: s.textSize, voice: s.voice }),
    zones: [{ el: '[data-set]', g: 'tap', act: 'set' }, retour('o4'), PASSER, suite('o6')],
    hint: 'app',
  },
  o6: {
    screen: 'onboarding',
    p: { n: 6 },
    ov: 0.65,
    hole: ['r', 16, 773, 380, 80, 40],
    bubble: {
      at: 'bottom',
      box: [16, 471, 380, 288],
      title: 'À vous d’essayer !',
      text: 'Touchez le bouton « Commencer la leçon » avec le bout du doigt, puis levez-le.',
      why: 'C’est le geste le plus utilisé du téléphone.',
    },
    hand: { kind: 'tap', x: 298, y: 777 },
    zones: [{ r: [24, 781, 364, 64], g: 'tap', go: 'carte', tr: 'DISSOLVE' }, retour('o5'), PASSER],
    hint: 'tap',
  },
};

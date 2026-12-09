// Démarrage : mise à l'échelle de la scène, barres, plein écran, bouton retour d'Android, tutoriel.
import { mountBars } from './bars.js';
import { ScreenHost, W, H } from './screens.js';
import { Tuto } from './tuto.js';
import { applySettings } from './settings.js';
import { STEPS, START } from './lessons/index.js';
import { noteStep, resetProgress } from './progress.js';

const stage = document.getElementById('stage');

// Le téléphone dessiné (412 × 917) remplit l'écran réel, centré, sans déformation.
const FIXED = new URLSearchParams(location.search).has('fixed'); // captures de test : 1:1, en haut à gauche
function fit() {
  if (FIXED) return;
  const s = Math.min(innerWidth / W, innerHeight / H);
  const x = (innerWidth - W * s) / 2;
  const y = (innerHeight - H * s) / 2;
  stage.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
}
addEventListener('resize', fit);
fit();

applySettings();
mountBars(stage);

const host = new ScreenHost(document.getElementById('screens'));
const tuto = new Tuto({
  stage,
  layer: document.getElementById('tuto'),
  toast: document.getElementById('toast'),
  host,
  steps: STEPS,
  onStep: noteStep,
});
if (new URLSearchParams(location.search).has('reset')) resetProgress(); // ?reset : parcours remis à zéro (démo)
window.tuto = tuto; // pratique pour tester : tuto.go('l5.intro')

// Plein écran (cache les barres d'Android : nos barres les remplacent) + écran toujours allumé.
// Le navigateur l'autorise seulement après un toucher : on le redemande à chaque toucher tant qu'il manque.
let wakeLock = null;
async function immersive() {
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen && !matchMedia('(display-mode: fullscreen)').matches) {
    try {
      await el.requestFullscreen({ navigationUI: 'hide' });
      await screen.orientation?.lock?.('portrait').catch(() => {});
    } catch { /* refusé (ordinateur, iPhone…) : on continue sans */ }
  }
  if (!wakeLock && navigator.wakeLock) {
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch { /* indisponible */ }
  }
}
addEventListener('pointerup', immersive, true);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wakeLock = null; });

// Le geste « retour » d'Android agit comme la flèche de notre barre du bas.
history.replaceState({ base: true }, '', location.hash);
history.pushState({ trap: true }, '', location.hash);
addEventListener('popstate', () => {
  // l'entrée « base » garde l'étape du démarrage : on remet celle en cours
  history.pushState({ trap: true }, '', tuto.id ? `#${tuto.id}` : location.hash);
  tuto.systemBack();
});

// Pas de menu au toucher long, pas de zoom, pas de sélection.
addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('dblclick', (e) => e.preventDefault());
addEventListener('gesturestart', (e) => e.preventDefault());

const first = decodeURIComponent(location.hash.slice(1));
await Promise.all([document.fonts.load('700 24px Luciole'), document.fonts.load('32px "C2P PubliFluor Droite Ouverte"')]).catch(() => {});
await tuto.go(STEPS[first] ? first : START, 'NONE');

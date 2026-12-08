// Réglages choisis dans l'Onboarding (écran 5) : taille du texte et lecture à voix haute.
const KEY = 'tuto.settings';
const SCALE = { normal: 0.9, grand: 1, 'tres-grand': 1.15 };

export const settings = { textSize: 'grand', voice: true };
try {
  Object.assign(settings, JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch { /* réglages illisibles : on garde les valeurs par défaut */ }

export function applySettings() {
  document.documentElement.style.setProperty('--tuto-scale', SCALE[settings.textSize] || 1);
  if (!settings.voice) speechSynthesis?.cancel();
}

export function setSetting(k, v) {
  settings[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* stockage indisponible */ }
  applySettings();
}

/** « textSize:grand » ou « voice:on » (attribut data-set des écrans) */
export function applyChoice(str) {
  const [k, raw] = String(str).split(':');
  const v = raw === 'on' ? true : raw === 'off' ? false : raw;
  setSetting(k, v);
  if (k === 'voice' && v) say('La lecture à voix haute est activée.');
}

let frVoice = null;
function pickVoice() {
  const vs = speechSynthesis?.getVoices?.() || [];
  frVoice = vs.find((v) => /^fr(-|_)FR/i.test(v.lang)) || vs.find((v) => /^fr/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

export function say(text) {
  if (!settings.voice || !('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
  u.lang = 'fr-FR';
  u.rate = 0.92;
  if (frVoice) u.voice = frVoice;
  speechSynthesis.speak(u);
}

export function hush() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

// Application d'accueil (Onboarding), 6 étapes. Figma, page Prototype :
// n1 268:13824 · n2 268:13855 · n3 268:13924 · n4 268:14024 · n5 268:14076 · n6 268:14120
// Paramètres : p.n = 1…6 ; à l'étape 5, p.textSize = 'normal' | 'grand' | 'tres-grand' (défaut 'grand')
// et p.voice = true | false (défaut true). Les options portent data-set="clé:valeur".
const I = 'assets/img/';
const STEPS = 6;

const TEXT_SIZES = [
  { key: 'normal', label: 'Normal' },
  { key: 'grand', label: 'Grand' },
  { key: 'tres-grand', label: 'Très grand' },
];

const LESSONS = [
  'Allumer et déverrouiller',
  "L'écran d'accueil",
  'Les gestes : toucher, glisser…',
  'Les 3 boutons du bas',
  'Les notifications',
  'Éteindre et redémarrer',
  'Appeler vos proches',
  'Vos photos',
  'Le Wi-Fi',
];

const BUTTON = {
  1: 'Appuyer pour commencer',
  2: 'Suivant',
  3: 'Suivant',
  4: 'Suivant',
  5: 'Suivant',
  6: 'Commencer la leçon',
};

function appBar(n) {
  const back = n > 1
    ? `<button type="button" class="ob-back" data-btn="retour">
        <img src="${I}onboarding-retour.svg" alt="">
        <span>Retour</span>
      </button>`
    : '';
  return `${back}<button type="button" class="ob-skip" data-btn="passer">Passer</button>`;
}

function progress(n) {
  const bars = Array.from({ length: STEPS }, (_, i) => `<span class="ob-bar${i < n ? ' on' : ''}"></span>`).join('');
  return `<div class="ob-progress">
      <p class="ob-step">Étape ${n} sur ${STEPS}</p>
      <div class="ob-bars">${bars}</div>
    </div>`;
}

function atout(img, title, text) {
  return `<div class="ob-card ob-atout">
      <img class="ob-atout-img" src="${I}${img}" alt="">
      <div class="ob-card-txt"><p class="ob-card-title">${title}</p><p class="ob-card-body">${text}</p></div>
    </div>`;
}

function repere(visual, title, text) {
  return `<div class="ob-card ob-repere">
      <div class="ob-repere-vis">${visual}</div>
      <div class="ob-card-txt"><p class="ob-card-title">${title}</p><p class="ob-card-body">${text}</p></div>
    </div>`;
}

function step5(p) {
  const size = TEXT_SIZES.some((s) => s.key === p.textSize) ? p.textSize : 'grand';
  const voice = p.voice !== false;
  const options = TEXT_SIZES.map((s) => {
    const on = s.key === size;
    return `<button type="button" class="ob-opt ob-opt-${s.key}${on ? ' on' : ''}" role="radio" aria-checked="${on}" data-set="textSize:${s.key}">
        <img src="${I}${on ? 'onboarding-radio-on.svg' : 'onboarding-radio-off.svg'}" alt="">
        <span>${s.label}</span>
      </button>`;
  }).join('');
  const knob = voice
    ? `<img class="ob-knob" src="${I}onboarding-switch-knob.svg" alt="">`
    : '<span class="ob-knob"></span>';
  return `<div class="ob-content ob-c5">
      <p class="ob-title">Réglez votre confort</p>
      <p class="ob-label">Taille du texte</p>
      <div class="ob-choices" role="radiogroup" aria-label="Taille du texte">
        ${options}
        <div class="ob-preview ob-preview-${size}">
          <p class="ob-preview-cap">Aperçu</p>
          <p class="ob-preview-txt">Bonjour Marie ! Voici la taille de vos textes.</p>
        </div>
      </div>
      <button type="button" class="ob-voice" role="switch" aria-checked="${voice}" data-set="voice:${voice ? 'off' : 'on'}">
        <img class="ob-voice-ico" src="${I}onboarding-volume.svg" alt="">
        <span class="ob-voice-txt">Lire les consignes<br>à voix haute</span>
        <span class="ob-switch${voice ? ' on' : ' off'}">
          <span class="ob-switch-txt">${voice ? 'Oui' : 'Non'}</span>${knob}
        </span>
      </button>
    </div>`;
}

function content(n, p) {
  switch (n) {
    case 1:
      return `<div class="ob-content ob-c1">
          <div class="ob-illus"></div>
          <p class="ob-title">Bienvenue !</p>
          <p class="ob-body">Cette application vous apprend à utiliser votre téléphone, pas à pas, à votre rythme.</p>
          <p class="ob-body ob-strong">Pas d'inquiétude : vous ne pouvez rien casser.</p>
        </div>`;
    case 2:
      return `<div class="ob-content ob-c2">
          <div class="ob-head">
            <p class="ob-title">À quoi ça sert ?</p>
            <p class="ob-body">Cette application vous aide à apprendre à utiliser votre téléphone. Vous apprenez en le faisant, sans peur de vous tromper.</p>
          </div>
          ${atout('onboarding-atout-lecons.svg', 'Une chose à la fois', 'Des leçons courtes, pas à pas.')}
          ${atout('onboarding-atout-ecrans.svg', 'Vos vrais écrans', 'Les mêmes que sur votre téléphone.')}
          ${atout('onboarding-atout-rythme.svg', 'À votre rythme', 'Revenez en arrière quand vous voulez.')}
        </div>`;
    case 3:
      return `<div class="ob-content ob-c3">
          <div class="ob-head">
            <p class="ob-title">Ce que vous allez apprendre</p>
            <p class="ob-body">9 petites leçons, dans cet ordre :</p>
          </div>
          <ol class="ob-lessons">
            ${LESSONS.map((t, i) => `<li><span class="ob-num"><img src="${I}onboarding-pastille.svg" alt=""><span>${i + 1}</span></span><span class="ob-lesson">${t}</span></li>`).join('')}
          </ol>
        </div>`;
    case 4:
      return `<div class="ob-content ob-c4">
          <div class="ob-head">
            <p class="ob-title">Comment ça marche ?</p>
            <p class="ob-body">Dans chaque leçon, trois repères vous guident :</p>
          </div>
          ${repere(`<img class="ob-vis-doigt" src="${I}tuto-doigt.svg" alt="">`, 'Le rond orange', "C'est là qu'il faut toucher.")}
          ${repere(`<img class="ob-vis-main" src="${I}onboarding-main.svg" alt="">`, 'La main', 'Elle montre le geste à faire.')}
          ${repere(`<span class="ob-bulle-fond"></span><span class="ob-bulle-l1"></span><span class="ob-bulle-l2"></span><span class="ob-bulle-l3"></span>`, 'La bulle blanche', 'Elle dit quoi faire, et à quoi ça sert.')}
        </div>`;
    case 5:
      return step5(p);
    default:
      return `<div class="ob-content ob-c6">
          <p class="ob-title">Tout est prêt !</p>
          <p class="ob-body">Première leçon : allumer et déverrouiller votre téléphone. Durée : environ 3 minutes.</p>
        </div>`;
  }
}

export default {
  name: 'onboarding',
  bars: 'dark',
  navBg: '#f8f5f2',
  render(p = {}) {
    const n = Math.min(STEPS, Math.max(1, Math.round(Number(p.n) || 1)));
    return `<div class="scr scr-onboarding ob-n${n}">
      ${appBar(n)}
      ${progress(n)}
      ${content(n, p)}
      <button type="button" class="ob-main" data-btn="principal">${BUTTON[n]}</button>
    </div>`;
  },
};

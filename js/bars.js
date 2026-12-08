// Barre d'état (heure, Wi-Fi, batterie réelles) et barre de navigation |||  ○  <
// Les deux barres sont dessinées par l'application, par-dessus chaque écran.

const IMG = 'assets/img/';
const state = { wifi: true, level: 0.69, fixedTime: null };
let statusEl = null;
let navEl = null;
let timer = null;

export function timeText(d = new Date()) {
  if (state.fixedTime) return state.fixedTime;
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function dateText(d = new Date()) {
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}

function signalSvg() {
  return `<svg class="sb-signal" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <rect x="2.07" y="12.68" width="2.06" height="4.11" rx="1.03" fill="#fff"/>
    <rect x="6" y="8.89" width="2.06" height="7.9" rx="1.03" fill="#fff"/>
    <rect x="9.93" y="5.12" width="2.06" height="11.66" rx="1.03" fill="#fff"/>
    <rect x="13.87" y="1.37" width="2.06" height="15.42" rx="1.03" fill="#fff"/>
  </svg>`;
}

function batterySvg(level) {
  const pct = Math.round(level * 100);
  const w = Math.max(3, 28 * level);
  return `<svg class="sb-battery" width="28" height="16.5" viewBox="0 0 28 16.5" role="img" aria-label="Batterie ${pct} %">
    <defs><clipPath id="sb-bat-clip"><rect width="28" height="16.5" rx="8.25"/></clipPath></defs>
    <g clip-path="url(#sb-bat-clip)">
      <rect width="28" height="16.5" fill="#fff" fill-opacity=".6"/>
      <rect width="${w.toFixed(2)}" height="16.5" fill="#fff" fill-opacity=".8"/>
    </g>
    <text x="14" y="12.2" text-anchor="middle" font-family="Inter, Roboto, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#000">${pct}</text>
  </svg>`;
}

function renderStatus() {
  if (!statusEl) return;
  statusEl.innerHTML = `
    <span class="sb-time" data-bind="clock">${timeText()}</span>
    <span class="sb-spacer"></span>
    <span class="sb-icons">
      <span class="sb-wifi${state.wifi ? '' : ' off'}" aria-label="Wi-Fi ${state.wifi ? 'connecté' : 'éteint'}">
        <img class="w" src="${IMG}sb-wifi.svg" alt="">
        <img class="i1" src="${IMG}sb-wifi-ind1.svg" alt="">
        <img class="i2" src="${IMG}sb-wifi-ind2.svg" alt="">
      </span>
      <span class="sb-sat"><img src="${IMG}sb-satellite.svg" alt=""></span>
      <span class="sb-data">
        <img src="${IMG}sb-mobiledata.svg" alt="" style="height:10.5px">
        <img src="${IMG}sb-network.svg" alt="" style="height:7.5px">
      </span>
      ${signalSvg()}
      ${batterySvg(state.level)}
    </span>`;
}

function renderNav() {
  if (!navEl) return;
  navEl.innerHTML = `
    <div class="nav-bg"></div>
    <button class="nav-btn nav-recents" data-nav="recents" aria-label="Applications ouvertes" tabindex="-1">
      <img src="${IMG}nav-recents.svg" width="16" height="16" alt="">
    </button>
    <button class="nav-btn nav-home" data-nav="home" aria-label="Accueil" tabindex="-1">
      <img src="${IMG}nav-home.svg" width="18" height="18" alt="">
    </button>
    <button class="nav-btn nav-back" data-nav="back" aria-label="Retour" tabindex="-1">
      <img src="${IMG}nav-back.svg" width="11" height="18" alt="" style="margin-left:-1px">
    </button>`;
}

/** Met à jour toutes les horloges de la page (barre d'état, écran verrouillé…). */
export function tick() {
  const t = timeText();
  const d = dateText();
  document.querySelectorAll('[data-bind="clock"]').forEach((el) => { if (el.textContent !== t) el.textContent = t; });
  document.querySelectorAll('[data-bind="date"]').forEach((el) => { if (el.textContent !== d) el.textContent = d; });
}

export function mountBars(stage, opts = {}) {
  if (opts.fixedTime) state.fixedTime = opts.fixedTime;
  if (typeof opts.battery === 'number') state.level = opts.battery;
  statusEl = stage.querySelector('#statusbar');
  navEl = stage.querySelector('#navbar');
  renderStatus();
  renderNav();
  clearInterval(timer);
  timer = setInterval(tick, 10000);
  if (!opts.battery && navigator.getBattery) {
    navigator.getBattery().then((b) => {
      const upd = () => { state.level = b.level; renderStatus(); };
      upd();
      b.addEventListener('levelchange', upd);
    }).catch(() => {});
  }
}

/** theme : 'light' = icônes blanches (écran foncé), 'dark' = icônes noires (écran clair). */
export function setBarsTheme(theme = 'light', navBg = null) {
  const stage = statusEl?.closest('#stage') || document.getElementById('stage');
  stage.classList.toggle('bars-dark', theme === 'dark');
  stage.classList.toggle('bars-none', theme === 'none');
  const bg = navEl?.querySelector('.nav-bg');
  if (bg) bg.style.background = navBg || 'none';
}

export function setWifi(on) { state.wifi = !!on; renderStatus(); }

/** Effet « appuyé » sur un bouton de la barre du bas. */
export function pressNav(name) {
  const b = navEl?.querySelector(`[data-nav="${name}"]`);
  if (!b) return;
  b.classList.add('pressed');
  setTimeout(() => b.classList.remove('pressed'), 180);
}

/** Zones tactiles des 3 boutons, en coordonnées de la scène (412 × 917). */
export const NAV_RECTS = {
  recents: [63.5, 861, 72, 56],
  home: [170, 861, 72, 56],
  back: [280, 861, 72, 56],
};

// Écran d'accueil (Figma ui 268:18189 ; identiques : 268:14678, 268:18971, 268:18546, 268:18724).
// Fond à cercles, widgets Météo / Now brief / Santé, barre Google, 4 applis + dossier Google,
// points de page, dock (Téléphone, Messages, Chrome, Appareil photo).
const I = 'assets/img/';

const APPS = [
  { id: 'store', label: 'Store', src: 'app-store.png', x: 24 },
  { id: 'galerie', label: 'Galerie', src: 'app-galerie.png', x: 122 },
  { id: 'playstore', label: 'Play Store', src: 'app-playstore.png', x: 221 },
];

// Dossier Google : 7 mini-icônes de 15 px (colonnes 7 / 25.5 / 44)
const MINIS = [
  ['app-chrome.png', 7, 7], ['app-gmail.png', 25.5, 7], ['app-maps.png', 44, 7],
  ['app-youtube.png', 7, 25.5], ['app-meet.png', 25.5, 25.5], ['app-gemini.png', 44, 25.5],
  ['app-photos.png', 7, 44],
];

const DOCK = [
  { id: 'telephone', src: 'dock-phone.svg', x: 24 },
  { id: 'messages', src: 'dock-messages.png', x: 122 },
  { id: 'chrome', src: 'app-chrome.png', x: 221 },
  { id: 'appareil-photo', src: 'dock-camera.png', x: 320 },
];

export default {
  name: 'home',
  mount(el, p = {}) {
    if (!p.swap) return;
    // on voit les deux applis glisser chacune à la place de l'autre
    for (const [id, dx] of [['galerie', -99], ['playstore', 99]]) {
      for (const n of el.querySelectorAll(`[data-app="${id}"], [data-label="${id}"]`)) {
        n.animate([{ translate: `${dx}px 0` }, { translate: '0 0' }], { duration: 700, delay: 350, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' });
      }
    }
  },
  bars: 'light',
  navBg: null,
  render(p = {}) {
    // p.swap : Galerie et Play Store ont échangé leur place (leçon 4, après le glisser-déposer)
    const xOf = (a) => (p.swap && a.id === 'galerie' ? 221 : p.swap && a.id === 'playstore' ? 122 : a.x);
    const apps = APPS.map((a) => `
      <img class="hm-app" data-app="${a.id}" src="${I}${a.src}" alt="" style="left:${xOf(a)}px">
      <p class="hm-label" data-label="${a.id}" style="left:${xOf(a) - 16}px">${a.label}</p>`).join('');
    const minis = MINIS.map(([src, x, y]) =>
      `<img src="${I}${src}" alt="" style="left:${x}px;top:${y}px">`).join('');
    const dock = DOCK.map((d) =>
      `<img class="hm-dock" data-app="${d.id}" src="${I}${d.src}" alt="" style="left:${d.x}px">`).join('');

    return `<div class="scr scr-home">
      <img class="hm-wall" src="${I}wallpaper-cercles.svg" alt="">

      <div class="hm-weather">
        <img class="hm-sun" src="${I}weather-sun.svg" alt="">
        <p class="hm-temp">7°</p>
        <p class="hm-forecast">Pluie possible<br>demain</p>
        <p class="hm-city">Paris</p>
      </div>

      <div class="hm-brief">
        <img class="hm-brief-circle" src="${I}nowbrief-circle.svg" alt="">
        <img class="hm-brief-icon" src="${I}nowbrief-icon.svg" alt="">
        <p class="hm-brief-txt">Now brief</p>
      </div>

      <div class="hm-health">
        <img class="hm-heart" src="${I}health-heart.svg" alt="">
        <img class="hm-dot" src="${I}health-dot-green.svg" alt="" style="top:18px">
        <p class="hm-count" style="top:16px">0</p>
        <img class="hm-dot" src="${I}health-dot-blue.svg" alt="" style="top:36px">
        <p class="hm-count" style="top:34px">0</p>
        <img class="hm-dot" src="${I}health-dot-pink.svg" alt="" style="top:54px">
        <p class="hm-count" style="top:52px">0</p>
      </div>

      <div class="hm-search"></div>
      <img class="hm-g" src="${I}google-g.png" alt="">
      <img class="hm-micro" src="${I}micro.svg" alt="">
      <img class="hm-lens" src="${I}google-lens.png" alt="">

      ${apps}
      <div class="hm-folder" data-app="google">${minis}</div>
      <p class="hm-label" style="left:304px">Google</p>

      <img class="hm-page-home" src="${I}page-dot-home.svg" alt="">
      <img class="hm-page-2" src="${I}page-dot-2.svg" alt="">

      ${dock}
    </div>`;
  },
};

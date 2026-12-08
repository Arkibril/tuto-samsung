// Leçon 8 – appli Téléphone, onglet « Récents » (Figma ui 268:25400 = 268:26170 = 268:26592).
// Exporte aussi la barre d'onglets Clavier / Récents / Contacts (reprise par l8-clavier).
const I = 'assets/img/';

/** Barre d'onglets flottante de l'appli Téléphone (Figma « Barre d'onglets »). actif = 'clavier' | 'recents'. */
export function onglets(actif) {
  const tab = (id, x, label, ico) => `
      <img class="tl-tab-ico" src="${I}l8-ico-${ico}.svg" alt="" style="left:${x}px">
      <p class="tl-tab-txt${id === actif ? ' on' : ''}" style="left:${x - 28}px">${label}</p>`;
  return `<div class="tl-tabs"></div>
      <div class="tl-tab-on" style="left:${actif === 'clavier' ? 84 : 166}px"></div>
      ${tab('clavier', 112, 'Clavier', 'clavier')}${tab('recents', 194, 'Récents', 'recents')}${tab('contacts', 276, 'Contacts', 'contacts')}`;
}

/** Loupe (rond + manche penché à 45°), menu « ⋮ » et pastille rouge, en haut à droite.
 *  [lx, ly] = rond de la loupe ; [mx, my, mw] = centre et longueur du manche ; py = haut du 1er point ;
 *  [px, pyy] = pastille. Valeurs Figma (elles diffèrent un peu entre Récents et Clavier). */
export function outils([lx, ly], [mx, my, mw], py, [px, pyy]) {
  return `<img class="tl-loupe" src="${I}l8-loupe.svg" alt="" style="left:${lx}px;top:${ly}px">
      <span class="tl-manche" style="left:${mx - mw / 2}px;top:${my - 1}px;width:${mw}px"></span>
      ${[0, 7, 14].map((d) => `<img class="tl-plus" src="${I}l8-plus.svg" alt="" style="top:${py + d}px">`).join('')}
      <img class="tl-pastille" src="${I}l8-pastille.svg" alt="" style="left:${px}px;top:${pyy}px">`;
}

// [flèche, couleur flèche, nom, heure, heure en rouge, combiné « rappeler »]
const JOURS = [
  ["Aujourd'hui", 322, [['↙', 'rouge', 'Marie Dupont', '10:12', true, true]]],
  ['Hier', 422, [['↗', 'vert', 'Pharmacie', '18:40', false, false], ['↙', 'vert', 'Jean (mon fils)', '11:05', false, true]]],
  ['Lundi', 580, [['↗', 'vert', 'Dr Martin', '09:30', false, false], ['↙', 'vert', 'Sophie', '16:22', false, true]]],
];

export default {
  name: 'l8-tel',
  bars: 'dark',
  navBg: null,
  render() {
    const jours = JOURS.map(([jour, y, appels]) => {
      const lignes = appels.map(([fl, c, nom, h, rouge, rappel], i) => {
        const t = y + 41 + i * 58; // haut du texte de la ligne (Figma 363, 463, 521…)
        return `
      ${i ? `<div class="tl-sep" style="top:${t - 17}px"></div>` : ''}
      <p class="tl-fleche ${c}" style="top:${t}px">${fl}</p>
      <p class="tl-nom" style="top:${t}px">${nom}</p>
      <p class="tl-heure${rouge ? ' rouge' : ''}" style="top:${t - 5}px">${h}</p>
      ${rappel ? `<img class="tl-rappel" src="${I}l8-rappeler.svg" alt="" style="top:${t - 1}px">` : ''}
      <div class="tl-sim" style="top:${t + 16}px"></div>`;
      }).join('');
      return `
      <p class="tl-jour" style="top:${y}px">${jour}</p>
      <div class="tl-carte" style="top:${y + 24}px;height:${appels.length * 58}px"></div>${lignes}`;
    }).join('');
    return `<div class="scr scr-l8 scr-l8-tel">
      <p class="tl-titre">Téléphone</p>
      <div class="tl-filtre" style="left:284px;top:262px;width:16px"></div>
      <div class="tl-filtre" style="left:286px;top:268px;width:12px"></div>
      <div class="tl-filtre" style="left:288px;top:274px;width:8px"></div>
      ${outils([327, 260], [341.77, 278.18, 7], 259, [382, 254])}
      ${jours}
      <div class="tl-degrade"></div>
      ${onglets('recents')}
    </div>`;
  },
};

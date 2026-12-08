// Écran éteint (Figma 268:14237) : écran noir, mention « (écran éteint) »,
// et les deux boutons sur la tranche droite (volume, puis bouton latéral marche / arrêt).
export default {
  name: 'off',
  bars: 'none',
  navBg: null,
  render() {
    return `<div class="scr scr-off">
      <p class="off-label">(écran éteint)</p>
      <div class="off-btn off-volume" aria-hidden="true"></div>
      <div class="off-btn off-power" data-key="power" aria-label="Bouton latéral"></div>
    </div>`;
  },
};

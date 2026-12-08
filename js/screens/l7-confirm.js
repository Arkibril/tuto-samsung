// Confirmation dans le menu marche / arrêt (Figma « Confirmer Redémarrer » 268:24607
// et « Confirmer Éteindre » 268:24229) : un seul gros rond à toucher une 2e fois.
//  p.kind = 'restart' (Redémarrer) ou 'off' (Éteindre).
import { dimmed } from './l7-menu.js';

const I = 'assets/img/';

const KIND = {
  restart: { ico: 'restart', label: 'Redémarrer', lx: 211, sub: 'Touchez de nouveau pour redémarrer', sx: 215.5 },
  off: { ico: 'power', label: 'Éteindre', lx: 210.5, sub: 'Touchez de nouveau pour éteindre', sx: 214.5 },
};

export default {
  name: 'l7-confirm',
  bars: 'dark',
  navBg: null,
  render(p = {}) {
    const k = KIND[p.kind] || KIND.restart;
    return dimmed(`
      <span class="l7-big"><img src="${I}l7-ico-${k.ico}-big.svg" width="60" height="60" alt=""></span>
      <span class="l7-big-label" style="left:${k.lx - 150}px">${k.label}</span>
      <span class="l7-big-sub" style="left:${k.sx - 150}px">${k.sub}</span>`);
  },
};

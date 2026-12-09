// Affichage des écrans du téléphone et transitions (comme dans Figma).
// Sens Figma : SLIDE_IN-LEFT = le nouvel écran arrive par la droite en allant vers la gauche,
// SLIDE_OUT-TOP = l'écran actuel part vers le haut et découvre le suivant, etc.
import { setBarsTheme, tick } from './bars.js';

export const W = 412;
export const H = 917;
const DUR = 360;
const EASE = 'cubic-bezier(.2,.7,.2,1)';
const VEC = { LEFT: [-1, 0], RIGHT: [1, 0], TOP: [0, -1], BOTTOM: [0, 1] };
/** Position de repos d'un écran préparé hors champ, selon le côté d'où il arrive. */
export const OFF = { under: [0, 0], below: [0, H], above: [0, -H], right: [W, 0], left: [-W, 0] };

const cache = new Map();
export function loadScreen(name) {
  if (!cache.has(name)) cache.set(name, import(`./screens/${name}.js`).then((m) => m.default));
  return cache.get(name);
}

export function setT(el, x, y, extra = '') {
  el._tx = x;
  el._ty = y;
  el.style.transform = x || y || extra ? `translate3d(${x}px, ${y}px, 0) ${extra}` : '';
}

/** Anime un élément de sa position actuelle vers (x, y). */
export function animT(el, x, y, dur = DUR, easing = EASE, opacity) {
  const fx = el._tx || 0;
  const fy = el._ty || 0;
  const from = { transform: `translate3d(${fx}px, ${fy}px, 0)` };
  const to = { transform: `translate3d(${x}px, ${y}px, 0)` };
  if (opacity !== undefined) {
    from.opacity = getComputedStyle(el).opacity;
    to.opacity = opacity;
    el.style.opacity = opacity;
  }
  setT(el, x, y);
  return el.animate([from, to], { duration: dur, easing }).finished.catch(() => {});
}

export class ScreenHost {
  constructor(root) {
    this.root = root;
    this.cur = null; // { el, mod, key }
    this.preview = null; // écran suivant préparé pendant un glisser
    this.busy = false;
  }

  async make(name, p = {}) {
    const mod = await loadScreen(name);
    const el = document.createElement('div');
    el.className = 'screen';
    el.dataset.screen = name;
    el.innerHTML = mod.render(p);
    mod.mount?.(el, p);
    return { el, mod, p, key: keyOf(name, p) };
  }

  /** Prépare l'écran suivant pour un glisser : « under » (sous l'écran actuel) ou hors champ
   *  (« below », « above », « right », « left » : le côté d'où il arrivera). */
  async prepare(name, p, mode) {
    const key = keyOf(name, p);
    if (this.preview?.key === key && this.preview.mode === mode) return this.preview;
    this.drop();
    const base = this.cur;
    const n = await this.make(name, p);
    if (this.cur !== base || this.busy) return null; // l'écran a changé entre-temps
    n.mode = mode;
    if (mode === 'under') this.root.insertBefore(n.el, this.cur.el);
    else {
      setT(n.el, ...OFF[mode]);
      this.root.append(n.el);
    }
    this.preview = n;
    tick();
    return n;
  }

  drop() {
    if (this.preview) this.preview.el.remove();
    this.preview = null;
  }

  async show(name, p = {}, tr = 'NONE') {
    const key = keyOf(name, p);
    if (this.cur && this.cur.key === key) {
      this.drop();
      return;
    }
    let next;
    if (this.preview?.key === key) {
      next = this.preview;
      this.preview = null;
    } else {
      this.drop();
      next = await this.make(name, p);
    }
    const old = this.cur;
    this.cur = next;
    // bars / navBg peuvent dépendre des paramètres (ex. mode sombre)
    const val = (v) => (typeof v === 'function' ? v(next.p || {}) : v);
    setBarsTheme(val(next.mod.bars) || 'light', val(next.mod.navBg) || null);
    this.busy = true;
    let [kind, dirName] = String(tr || 'NONE').split('-');
    // Même écran, seul l'intérieur change (chiffre du code, grille de la galerie…) : pas de fondu de tout l'écran
    if (old && old.mod === next.mod && kind === 'DISSOLVE') kind = 'NONE';
    const v = VEC[dirName] || [0, 0];
    try {
      if (!old || kind === 'NONE') {
        if (!next.el.isConnected) this.root.append(next.el);
        setT(next.el, 0, 0);
      } else if (kind === 'SLIDE_IN' || kind === 'PUSH') {
        if (!next.el.isConnected) {
          setT(next.el, -v[0] * W, -v[1] * H);
          this.root.append(next.el);
        }
        const moves = [animT(next.el, 0, 0)];
        if (kind === 'PUSH') moves.push(animT(old.el, v[0] * W, v[1] * H));
        await Promise.all(moves);
      } else if (kind === 'SLIDE_OUT') {
        if (!next.el.isConnected) this.root.insertBefore(next.el, old.el);
        await animT(old.el, v[0] * W, v[1] * H);
      } else {
        // DISSOLVE / SMART_ANIMATE : fondu enchaîné
        if (!next.el.isConnected) this.root.append(next.el);
        setT(next.el, 0, 0);
        await next.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }).finished.catch(() => {});
      }
    } finally {
      old?.el.remove();
      for (const el of [...this.root.children]) if (el !== next.el && el !== this.preview?.el) el.remove();
      this.busy = false;
      tick();
    }
  }
}

function keyOf(name, p) {
  return `${name}|${JSON.stringify(p || {})}`;
}

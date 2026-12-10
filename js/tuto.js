// Moteur du tutoriel guidé.
// Toute l'interaction passe par la couche #tuto : seul le geste demandé (zone de l'étape) fait avancer.
// Ailleurs, un message doux dit où toucher, le contour orange pulse et la main recommence.
import { NAV_RECTS, pressNav, setWifi } from './bars.js';
import { makeHand } from './hand.js';
import { W, H, OFF, setT, animT } from './screens.js';
import { settings, applyChoice, say, hush } from './settings.js';

const I = 'assets/img/';

export const HINTS = {
  tap: 'Touchez <b>la partie entourée en orange</b>, avec le bout du doigt.',
  'tap-moved': 'Le doigt a glissé. Touchez <b>sans bouger</b>, puis levez le doigt.',
  'tap-long': 'Touchez <b>brièvement</b> : posez le doigt, puis levez-le tout de suite.',
  nav: 'Touchez <b>le bouton entouré en orange</b>, tout en bas de l’écran.',
  up: 'Posez le doigt <b>sur la zone indiquée</b>, puis faites-le <b>glisser vers le haut</b> sans le lever.',
  'up-tap': 'Ici, il ne faut pas toucher : il faut <b>faire glisser le doigt vers le haut</b>.',
  'up-short': 'Presque ! Faites glisser le doigt <b>un peu plus loin</b> vers le haut.',
  'up-dir': 'Faites glisser le doigt <b>vers le haut</b> de l’écran.',
  hold: 'Posez le pouce <b>sur le rond</b> et gardez-le <b>sans bouger</b>.',
  'hold-short': 'Gardez le pouce posé <b>un peu plus longtemps</b>, jusqu’à ce que le téléphone tremble.',
  trace: 'Gardez le doigt sur l’écran et <b>suivez le trait orange</b>, sans le lever.',
  next: 'Lisez l’explication, puis touchez <b>« Suivant »</b>.',
  key: 'Touchez <b>un chiffre</b> sur le clavier.',
  video: 'Touchez <b>le rond blanc</b>, au milieu de la vidéo.',
  app: 'Touchez <b>le bouton en bas de l’écran</b> pour continuer.',
  side: 'Sur un vrai téléphone, appuyez sur le bouton du côté. Ici, touchez <b>« Suivant »</b>.',
  soon: 'Les autres leçons arrivent <b>bientôt</b>.',
  double: 'Touchez <b>deux fois de suite</b>, rapidement, la partie entourée en orange.',
  'double-one': 'Touchez <b>une deuxième fois</b>, tout de suite après la première.',
  pinch: 'Posez <b>deux doigts</b> sur l’image, puis <b>écartez-les</b>.',
  'pinch-in': 'Posez <b>deux doigts</b> sur l’image, puis <b>rapprochez-les</b>.',
  'pinch-one': 'Il faut <b>deux doigts</b> : posez le pouce et l’index sur l’image, puis écartez-les.',
  'pinch-short': 'Presque ! Écartez les deux doigts <b>un peu plus</b>.',
  drag: 'Posez le doigt <b>sur l’élément entouré</b>, puis faites-le <b>glisser jusqu’à l’endroit indiqué</b>, sans lever le doigt.',
  'drag-hold': 'Gardez d’abord le doigt <b>appuyé un moment</b>, puis faites glisser sans lever le doigt.',
  'drag-miss': 'Presque ! Levez le doigt <b>à l’endroit indiqué</b>.',
};

// Glisser dans les 4 directions : messages construits sur le modèle de « up »
const DIR_WORDS = { up: 'vers le haut', down: 'vers le bas', left: 'vers la gauche', right: 'vers la droite' };
for (const [d, w] of Object.entries(DIR_WORDS)) {
  HINTS[d] ??= `Posez le doigt <b>sur la zone indiquée</b>, puis faites-le <b>glisser ${w}</b> sans le lever.`;
  HINTS[`${d}-tap`] ??= `Ici, il ne faut pas toucher : il faut <b>faire glisser le doigt ${w}</b>.`;
  HINTS[`${d}-short`] ??= `Presque ! Faites glisser le doigt <b>un peu plus loin</b> ${w}.`;
  HINTS[`${d}-dir`] ??= `Faites glisser le doigt <b>${w}</b>${d === 'up' || d === 'down' ? ' de l’écran' : ''}.`;
}
// Côté d'où arrive l'écran suivant quand on glisse dans une direction
const FROM = { up: 'below', down: 'above', left: 'right', right: 'left' };
const UNIT = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const isSwipe = (z) => z.g === 'up' || z.g === 'swipe';
const dirOf = (z) => (z.g === 'up' ? 'up' : z.dir || 'up');

// Centres des 9 points du dessin secret (repère 412 × 917)
const DOTS = [106, 206, 306].flatMap((y0, r) => [106, 206, 306].map((x) => [x, 400 + r * 100]));

const VIDEO = `<div class="tuto-extra tuto-video">
  <div class="tv-box"></div>
  <p class="tv-label">VIDÉO EXEMPLE</p>
  <img class="tv-play" src="${I}video-play.svg" alt="">
  <div class="tv-bar"><div class="tv-fill"></div></div>
  <p class="tv-time">0:12 / 0:45</p>
</div>`;

const PATTERN_GUIDE = `<svg class="tuto-dim tuto-guide" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">
  <polyline points="106,400 106,600 300,600" stroke="#fd744e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  ${[[106, 400], [106, 500], [106, 600], [206, 600]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('')}
  <path d="M288 589L304 600L288 611" stroke="#fd744e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const PAUSE = 450; // ms entre un geste réussi et l'écran suivant

export class Tuto {
  constructor({ stage, layer, toast, host, steps, onStep }) {
    Object.assign(this, { stage, layer, toastEl: toast, host, steps, onStep });
    this.id = null;
    this.step = null;
    this.g = null;
    this.busy = false;
    layer.addEventListener('pointerdown', (e) => this.down(e));
    layer.addEventListener('pointermove', (e) => this.move(e));
    layer.addEventListener('pointerup', (e) => this.up(e));
    layer.addEventListener('pointercancel', (e) => this.cancel(e));
  }

  params(step) {
    return typeof step.p === 'function' ? step.p(settings) : step.p || {};
  }

  // ---------- Navigation entre étapes ----------
  async go(id, tr = 'DISSOLVE') {
    const first = this.steps[id]?.first?.(); // ex. carte : visite guidée à la 1re ouverture
    if (first) return this.go(first, tr);
    const step = this.steps[id];
    if (!step) {
      this.toast(HINTS.soon);
      return;
    }
    this.busy = true;
    this.hideToast();
    hush();
    clearInterval(this.idleT);
    clearTimeout(this.autoT);
    clearTimeout(this.dblT);
    this.dbl = null;
    const vis = this.layer.querySelector('.tuto-vis');
    const fade = vis && this.id && tr !== 'NONE' ? vis.animate([{ opacity: getComputedStyle(vis).opacity }, { opacity: 0 }], { duration: 140, fill: 'forwards' }).finished.catch(() => {}) : null;
    try {
      await Promise.all([fade, this.host.show(step.screen, this.params(step), tr)]);
    } catch (err) {
      console.error(err);
    }
    this.id = id;
    this.step = step;
    setWifi(step.wifi ?? true);
    this.render(step);
    // Étape qui avance seule (ex. « le téléphone s'éteint… ») : auto = [étape, ms, transition]
    if (step.auto) {
      const [to, ms, tr2] = step.auto;
      this.autoT = setTimeout(() => { if (this.id === id && !this.busy && !this.g) this.go(to, tr2 || 'DISSOLVE'); }, ms);
    }
    try { history.replaceState(history.state, '', `#${id}`); } catch { /* file:// */ }
    this.onStep?.(id);
    if (step.bubble) say(`${step.bubble.title}. ${step.bubble.text}`);
    this.busy = false;
  }

  // ---------- Dessin de la couche tutoriel ----------
  render(s) {
    const L = this.layer;
    L.innerHTML = '';
    L.classList.remove('dragging');
    const vis = document.createElement('div');
    vis.className = 'tuto-vis';
    L.append(vis);
    this.vis = vis;

    if (s.ov) {
      vis.insertAdjacentHTML('beforeend', `<svg class="tuto-dim" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path fill="#000" fill-opacity="${s.ov}" fill-rule="evenodd" d="M0 0H${W}V${H}H0Z ${s.hole ? shape(s.hole) : ''}"/></svg>`);
    }
    if (s.extra === 'video') vis.insertAdjacentHTML('beforeend', VIDEO);
    if (s.extra === 'pattern-guide') vis.insertAdjacentHTML('beforeend', PATTERN_GUIDE);
    // Décor propre à l'étape (pastille « 2 fois », points de contact…), en coordonnées 412 × 917
    if (s.html) vis.insertAdjacentHTML('beforeend', s.html);

    const c = s.contour || s.hole;
    this.contourEl = null;
    if (c) {
      vis.insertAdjacentHTML('beforeend', `<svg class="tuto-dim" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path class="tuto-contour" d="${shape(c, 1.5)}"/></svg>`);
      this.contourEl = vis.lastElementChild.firstElementChild;
    }
    for (const a of s.arrows || []) {
      const [x, y, w, h] = a.r;
      vis.insertAdjacentHTML('beforeend', `<svg class="tuto-arrow" style="left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${a.color || '#fff'}" stroke-width="${a.w || 5}" stroke-linecap="round" stroke-linejoin="round">${a.d.map((d) => `<path d="${d}"/>`).join('')}</svg>`);
    }

    // Retour visuel des zones tactiles (assombrissement pendant l'appui)
    this.zoneEls = new Map();
    (s.zones || []).forEach((z, i) => {
      if (!z.r || z.key || !(z.g === 'tap' || z.g === 'hold' || z.g === 'double')) return;
      const e = document.createElement('div');
      e.className = `zone${z.light ? ' ripple-light' : ''}${z.g === 'hold' ? ' zone-hold' : ''}`;
      const [x, y, w, h] = z.r;
      const sameAsHole = s.hole && s.hole[1] === x && s.hole[2] === y;
      const rad = z.g === 'hold' || (sameAsHole && s.hole[0] === 'e') ? '50%' : `${sameAsHole ? s.hole[5] || 0 : 16}px`;
      e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${rad}`;
      vis.append(e);
      this.zoneEls.set(i, e);
    });

    this.traceSvg = null;
    if ((s.zones || []).some((z) => z.g === 'trace')) {
      L.insertAdjacentHTML('beforeend', `<svg class="tuto-dim tuto-trace" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"></svg>`);
      this.traceSvg = L.lastElementChild;
    }

    if (s.bubble) vis.append(this.bubble(s.bubble));
    this.hand = s.hand ? makeHand(s.hand) : null;
    if (this.hand) vis.append(this.hand.el);

    vis.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    // Rappel doux si rien ne se passe
    this.idleT = setInterval(() => this.pulse(), 14000);
  }

  bubble(b) {
    const el = document.createElement('div');
    el.className = 'bubble';
    const [, y, , h] = b.box;
    if (b.at === 'top') el.style.top = `${y}px`;
    else el.style.bottom = `${H - (y + h)}px`;
    const btns = b.back || b.next
      ? `<div class="bubble-btns">${b.back ? `<button class="tbtn tbtn-back" data-btn="back"><img src="${I}fleche-gauche.svg" alt="">Retour</button>` : ''}${b.next ? `<button class="tbtn tbtn-next" data-btn="next">Suivant<img src="${I}fleche-droite.svg" alt=""></button>` : ''}</div>`
      : '';
    el.innerHTML = `<p class="bubble-title">${b.title}</p><p class="bubble-text">${b.text}</p>${b.why ? `<div class="bubble-why"><b>À quoi ça sert ?</b><span>${b.why}</span></div>` : ''}${btns}`;
    el.querySelectorAll('.tbtn').forEach((btn) => {
      const off = () => btn.classList.remove('pressed');
      btn.addEventListener('pointerdown', () => btn.classList.add('pressed'));
      btn.addEventListener('pointerup', off);
      btn.addEventListener('pointerleave', off);
      btn.addEventListener('pointercancel', off);
      btn.addEventListener('click', () => {
        if (this.busy || this.host.busy) return;
        const [to, tr] = b[btn.dataset.btn];
        this.go(to, btn.dataset.btn === 'back' ? 'BACK' : tr || 'DISSOLVE');
      });
    });
    return el;
  }

  // ---------- Gestes ----------
  pt(e) {
    const r = this.stage.getBoundingClientRect();
    const s = r.width / W;
    return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s, t: e.timeStamp };
  }

  rectOf(node) {
    const r = node.getBoundingClientRect();
    const sr = this.stage.getBoundingClientRect();
    const s = sr.width / W;
    return [(r.left - sr.left) / s, (r.top - sr.top) / s, r.width / s, r.height / s];
  }

  findZone(p) {
    const zones = this.step?.zones || [];
    for (let i = 0; i < zones.length; i++) {
      const z = zones[i];
      if (z.el) {
        for (const n of this.host.cur?.el.querySelectorAll(z.el) || []) {
          if (inRect(p, this.rectOf(n), 4)) return { ...z, i, node: n };
        }
        continue;
      }
      const r = z.nav ? NAV_RECTS[z.nav] : z.r;
      const pad = z.pad ?? (z.key ? 0 : isSwipe(z) || z.g === 'pinch' ? 16 : 8);
      if (inRect(p, r, pad)) return { ...z, i };
    }
    return null;
  }

  down(e) {
    if (e.target.closest?.('.bubble')) return;
    if (this.g && e.pointerId !== this.g.id) return this.down2(e);
    if (this.g || this.busy || this.host.busy || !this.step) return;
    const p = this.pt(e);
    const z = this.findZone(p);
    const g = (this.g = { id: e.pointerId, p0: p, cur: p, pts: [p], moved: 0, len: 0, z });
    try { this.layer.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
    if (this.dbl && (!z || z.i !== this.dbl.i)) this.dbl = null;
    if (!z) return;
    if (z.g === 'tap' || z.g === 'double') {
      if (z.g === 'double') clearTimeout(this.dblT);
      this.press(z, true);
    } else if (z.g === 'hold') {
      this.press(z, true, 'holding');
      g.timer = setTimeout(() => {
        this.g = null;
        this.press(z, false, 'holding');
        navigator.vibrate?.(60);
        this.success(z);
      }, z.ms ?? 800);
    } else if (isSwipe(z) && (z.drag === 'screen' || z.drag === 'next' || z.drag === 'push')) {
      const t = this.steps[z.go];
      if (t) this.host.prepare(t.screen, this.params(t), z.drag === 'screen' ? 'under' : FROM[dirOf(z)]).catch(() => {});
    } else if (z.g === 'trace') this.traceStart(p);
    else if (z.g === 'drag') {
      g.part = this.partOf(z);
      const lift = () => {
        g.timer = null;
        g.lifted = true;
        g.part?.classList.add('lifted');
        if (z.hold) navigator.vibrate?.(40);
      };
      if (z.hold) g.timer = setTimeout(lift, z.hold);
      else lift();
    }
  }

  /** Deuxième doigt posé : seulement pour le zoom à deux doigts. */
  down2(e) {
    const g = this.g;
    if (g.id2 !== undefined || this.busy || this.host.busy) return;
    const q = this.pt(e);
    if (g.z?.g !== 'pinch') {
      const z2 = this.findZone(q);
      if (z2?.g !== 'pinch') return;
      if (g.z) this.press(g.z, false);
      g.z = z2;
    }
    g.id2 = e.pointerId;
    g.q = q;
    g.d0 = Math.max(20, Math.hypot(q.x - g.cur.x, q.y - g.cur.y));
    g.ds = 0;
    try { this.layer.setPointerCapture(e.pointerId); } catch { /* déjà relâché */ }
    const el = this.partOf(g.z);
    if (el) {
      const r = this.rectOf(el);
      el.style.transformOrigin = `${(g.cur.x + q.x) / 2 - r[0]}px ${(g.cur.y + q.y) / 2 - r[1]}px`;
    }
  }

  move(e) {
    const g = this.g;
    if (!g) return;
    if (e.pointerId === g.id2) {
      g.q = this.pt(e);
      return this.pinchMove();
    }
    if (e.pointerId !== g.id) return;
    const p = this.pt(e);
    const last = g.pts[g.pts.length - 1];
    g.len += Math.hypot(p.x - last.x, p.y - last.y);
    g.pts.push(p);
    if (g.pts.length > 60) g.pts.splice(0, 20);
    g.cur = p;
    g.moved = Math.max(g.moved, Math.hypot(p.x - g.p0.x, p.y - g.p0.y));
    const z = g.z;
    if (!z) return;
    if (z.g === 'pinch') {
      if (g.id2 !== undefined) this.pinchMove();
    } else if ((z.g === 'tap' || z.g === 'double') && g.moved > 16) this.press(z, false);
    else if (z.g === 'hold' && g.moved > 24 && g.timer) {
      clearTimeout(g.timer);
      g.timer = null;
      this.press(z, false, 'holding');
    } else if (isSwipe(z)) {
      if (g.moved > 8) this.layer.classList.add('dragging');
      this.drag(z, this.vec(z, p.x - g.p0.x, p.y - g.p0.y));
    } else if (z.g === 'trace') this.traceMove(p);
    else if (z.g === 'drag') {
      if (!g.lifted) {
        // le doigt bouge avant la fin de l'appui long : l'élément ne se soulève pas
        if (g.timer && g.moved > 16) {
          clearTimeout(g.timer);
          g.timer = null;
        }
        return;
      }
      if (g.moved > 8) this.layer.classList.add('dragging');
      if (g.part) setT(g.part, p.x - g.p0.x, p.y - g.p0.y);
    }
  }

  up(e) {
    const g = this.g;
    if (!g || (e.pointerId !== g.id && e.pointerId !== g.id2)) return;
    this.g = null;
    clearTimeout(g.timer);
    const p = e.pointerId === g.id ? this.pt(e) : g.cur;
    const z = g.z;
    if (!z) return this.wrong(this.step?.hint);
    if (z.g === 'tap') {
      this.press(z, false);
      if (g.moved <= 16 && p.t - g.p0.t < 1500) return this.success(z);
      return this.wrong(g.moved > 16 ? 'tap-moved' : 'tap-long');
    }
    if (z.g === 'double') {
      this.press(z, false);
      if (g.moved > 16) return this.wrong('tap-moved');
      if (p.t - g.p0.t >= 1500) return this.wrong('tap-long');
      // 2e toucher posé moins de 0,7 s après le 1er
      if (this.dbl?.i === z.i && g.p0.t - this.dbl.t < (z.gap ?? 700)) {
        this.dbl = null;
        return this.success(z);
      }
      this.dbl = { i: z.i, t: p.t };
      clearTimeout(this.dblT);
      this.dblT = setTimeout(() => {
        if (this.dbl?.i === z.i && !this.g) this.wrong('double-one');
        this.dbl = null;
      }, z.gap ?? 700);
      return;
    }
    if (z.g === 'hold') {
      this.press(z, false, 'holding');
      return this.wrong('hold-short');
    }
    if (isSwipe(z)) {
      const dir = dirOf(z);
      let ref = g.pts[0];
      for (const q of g.pts) if (p.t - q.t <= 100) { ref = q; break; }
      const [vx, vy] = this.vec(z, p.x - g.p0.x, p.y - g.p0.y);
      const d = Math.abs(vx + vy);
      const [rx, ry] = this.vec(z, p.x - ref.x, p.y - ref.y);
      const v = Math.abs(rx + ry) / Math.max(1, p.t - ref.t); // px/ms dans le bon sens
      if (d > (z.min ?? 120) || (v > 0.5 && d > 40)) return this.success(z);
      this.snapBack(z);
      return this.wrong(g.moved < 12 ? `${dir}-tap` : d < 12 ? `${dir}-dir` : `${dir}-short`);
    }
    if (z.g === 'trace') {
      if ((this.trace?.hits.length || 0) >= 3) return this.success(z);
      this.traceClear();
      return this.wrong('trace');
    }
    if (z.g === 'pinch') {
      const grow = z.dir === 'in' ? -(g.ds || 0) : g.ds || 0;
      if (g.id2 !== undefined && grow > (z.min ?? 60)) return this.success(z);
      this.pinchReset(z);
      return this.wrong(g.id2 === undefined ? 'pinch-one' : z.dir === 'in' ? 'pinch-in' : 'pinch-short');
    }
    if (z.g === 'drag') {
      this.layer.classList.remove('dragging');
      if (g.lifted && inRect(p, z.target, z.tpad ?? 30)) return this.success(z, g);
      this.dropBack(g);
      if (!g.lifted) return this.wrong(g.moved > 16 ? 'drag-hold' : 'drag');
      return this.wrong(g.moved < 12 ? 'drag' : 'drag-miss');
    }
  }

  cancel(e) {
    const g = this.g;
    if (!g || (e.pointerId !== g.id && e.pointerId !== g.id2)) return;
    this.g = null;
    clearTimeout(g.timer);
    if (g.z) {
      this.press(g.z, false);
      this.press(g.z, false, 'holding');
      if (isSwipe(g.z)) this.snapBack(g.z);
      if (g.z.g === 'trace') this.traceClear();
      if (g.z.g === 'pinch') this.pinchReset(g.z);
      if (g.z.g === 'drag') {
        this.layer.classList.remove('dragging');
        this.dropBack(g);
      }
    }
  }

  /** Déplacement du doigt ramené à la direction demandée : [dx, dy] (l'autre axe à 0, jamais à contresens). */
  vec(z, dx, dy) {
    switch (dirOf(z)) {
      case 'up': return [0, Math.min(0, dy)];
      case 'down': return [0, Math.max(0, dy)];
      case 'left': return [Math.min(0, dx), 0];
      default: return [Math.max(0, dx), 0];
    }
  }

  pinchMove() {
    const g = this.g;
    if (!g?.z || g.id2 === undefined) return;
    const d = Math.hypot(g.q.x - g.cur.x, g.q.y - g.cur.y);
    g.ds = d - g.d0;
    if (Math.abs(g.ds) > 8) this.layer.classList.add('dragging');
    const el = this.partOf(g.z);
    if (el) el.style.scale = Math.min(3, Math.max(0.6, d / g.d0)).toFixed(3);
  }

  pinchReset(z) {
    this.layer.classList.remove('dragging');
    const el = this.partOf(z);
    if (!el || !el.style.scale) return;
    const from = el.style.scale;
    el.style.scale = '';
    el.animate([{ scale: from }, { scale: 1 }], { duration: 240, easing: 'ease-out' });
  }

  dropBack(g) {
    const el = g.part;
    if (!el) return;
    animT(el, 0, 0, 240).then(() => el.classList.remove('lifted'));
  }

  /** Bouton « retour » du système (Android) : agit comme la flèche de la barre du bas. */
  systemBack() {
    if (this.busy || this.host.busy || !this.step) return;
    pressNav('back');
    const i = (this.step.zones || []).findIndex((z) => z.nav === 'back');
    if (i >= 0) this.success({ ...this.step.zones[i], i });
    else this.wrong(this.step.hint);
  }

  press(z, on, cls = 'pressed') {
    if (z.key) this.host.cur?.el.querySelector(`[data-key="${z.key}"]`)?.classList.toggle(cls, on);
    if (z.node) z.node.classList.toggle(cls, on);
    this.zoneEls?.get(z.i)?.classList.toggle(cls, on);
    if (z.nav && on && cls === 'pressed') pressNav(z.nav);
  }

  /** Élément de l'écran déplacé par le geste : z.part, ou le nom après « part: » dans z.drag ; « zoom » pour le pincement. */
  partOf(z) {
    const name = z.part || (z.drag?.startsWith('part:') ? z.drag.slice(5) : z.g === 'pinch' ? 'zoom' : null);
    return name ? this.host.cur?.el.querySelector(`[data-part="${name}"]`) : null;
  }

  /** Suit le doigt pendant un glisser. [vx, vy] = déplacement dans la direction demandée.
   *  L'écran reçoit aussi --d (px parcourus) pour les curseurs dessinés en CSS. */
  drag(z, [vx, vy]) {
    const cur = this.host.cur?.el;
    if (!cur) return;
    const d = Math.abs(vx + vy);
    cur.style.setProperty('--d', d.toFixed(1));
    if (z.drag === 'screen') setT(cur, vx, vy);
    else if (z.drag === 'next' || z.drag === 'push') {
      const pv = this.host.preview;
      if (pv) {
        const [ox, oy] = OFF[pv.mode];
        const k = z.drag === 'next' ? 1.5 : 1;
        // l'écran suivant avance vers sa place sans la dépasser
        const nx = ox > 0 ? Math.max(0, ox + vx * k) : ox < 0 ? Math.min(0, ox + vx * k) : 0;
        const ny = oy > 0 ? Math.max(0, oy + vy * k) : oy < 0 ? Math.min(0, oy + vy * k) : 0;
        setT(pv.el, nx, ny);
      }
      if (z.drag === 'push') setT(cur, vx, vy);
    } else {
      const el = this.partOf(z);
      if (!el) return;
      const fly = z.fly ?? z.drag === 'part:card';
      const max = fly ? Infinity : Math.abs(z.max ?? 260);
      const k = d ? Math.min(d, max) / d : 0;
      setT(el, vx * k, vy * k);
      el.style.setProperty('--d', (d * k).toFixed(1));
      if (z.fade ?? z.drag === 'part:card') el.style.opacity = Math.max(0.25, 1 - d / 700);
    }
  }

  snapBack(z) {
    this.layer.classList.remove('dragging');
    const cur = this.host.cur?.el;
    if (!cur) return;
    cur.style.removeProperty('--d');
    if (z.drag === 'screen') animT(cur, 0, 0, 240);
    else if (z.drag === 'next' || z.drag === 'push') {
      const pv = this.host.preview;
      if (pv) animT(pv.el, ...OFF[pv.mode], 240);
      if (z.drag === 'push') animT(cur, 0, 0, 240);
    } else {
      const el = this.partOf(z);
      if (el) {
        el.style.removeProperty('--d');
        animT(el, 0, 0, 240, undefined, (z.fade ?? z.drag === 'part:card') ? 1 : undefined);
      }
    }
  }

  async success(z, g) {
    if (this.busy) return;
    if (z.act === 'set') {
      applyChoice(z.node.dataset.set);
      this.busy = true;
      await this.host.show(this.step.screen, this.params(this.step), 'DISSOLVE');
      this.busy = false;
      return;
    }
    if (z.act === 'level') {
      const d = z.node.dataset;
      if (!d.locked) return this.go(d.start, 'DISSOLVE');
      z.node.classList.remove('cr-shake');
      void z.node.offsetWidth; // relance l'animation
      z.node.classList.add('cr-shake');
      return this.toast(`La leçon ${d.level} est encore <b>fermée</b>. Terminez d’abord la leçon ${d.prev} : « ${d.prevTitle} ».`);
    }
    if (z.soon) return this.toast(HINTS.soon);
    const el = this.partOf(z);
    if (el && isSwipe(z) && z.drag && !['screen', 'next', 'push'].includes(z.drag)) {
      // la partie glissée part (carte, notification) ou se cale à sa position finale (z.to, le long de l'axe)
      this.busy = true;
      const [ux, uy] = UNIT[dirOf(z)];
      if (z.fly ?? z.drag === 'part:card') await animT(el, ux * W * 0.9, uy * H * 0.8, 260, 'ease-in', 0);
      else if (z.to !== undefined) await animT(el, ux ? z.to : 0, uy ? z.to : 0, 200);
      this.busy = false;
    } else if (el && z.g === 'pinch' && z.scale) {
      this.busy = true;
      const from = el.style.scale || 1;
      el.style.scale = z.scale;
      await el.animate([{ scale: from }, { scale: z.scale }], { duration: 200, easing: 'ease-out' }).finished.catch(() => {});
      this.busy = false;
    } else if (z.g === 'drag' && g?.part && z.to) {
      this.busy = true;
      await animT(g.part, z.to[0], z.to[1], 180);
      this.busy = false;
    }
    if (z.g === 'trace') setTimeout(() => this.traceClear(), 300);
    if (!(isSwipe(z) && ['screen', 'next', 'push'].includes(z.drag)) && !(z.key && z.tr === 'NONE')) { // touches de clavier : aucune attente
      // demandé : laisser voir le résultat du geste avant l'écran suivant (sauf si l'écran suit déjà le doigt)
      this.busy = true;
      await new Promise((r) => setTimeout(r, PAUSE));
      this.busy = false;
    }
    if (z.slideIn && el) {
      const [ux, uy] = UNIT[dirOf(z)];
      this.host.enter = { part: el.dataset.part, dx: -ux * W, dy: -uy * H };
    }
    return this.go(z.go, z.tr);
  }

  // ---------- Dessin secret ----------
  traceStart(p) {
    if (!this.traceSvg) return;
    this.trace = { hits: [] };
    this.traceMove(p);
  }

  traceMove(p) {
    if (!this.trace) return;
    for (const d of this.step.dots || DOTS) {
      if (!this.trace.hits.includes(d) && Math.hypot(p.x - d[0], p.y - d[1]) < 36) {
        this.trace.hits.push(d);
        navigator.vibrate?.(12);
      }
    }
    const h = this.trace.hits;
    const pts = [...h, [p.x, p.y]].map((q) => q.join(',')).join(' ');
    this.traceSvg.innerHTML = `<polyline points="${pts}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff"/>`).join('')}`;
  }

  traceClear() {
    this.trace = null;
    if (this.traceSvg) this.traceSvg.innerHTML = '';
  }

  // ---------- Aide ----------
  pulse() {
    const c = this.contourEl;
    if (c) {
      c.classList.remove('pulse');
      c.getBBox();
      c.classList.add('pulse');
    }
    this.hand?.restart();
  }

  wrong(kind) {
    const msg = this.step?.hints?.[kind] || HINTS[kind] || (kind && kind.includes(' ') ? kind : null);
    if (!msg) return;
    this.toast(msg);
    this.pulse();
  }

  toast(html) {
    const t = this.toastEl;
    t.innerHTML = html;
    t.style.top = '0px';
    const h = t.offsetHeight;
    const obs = [];
    const bub = this.vis?.querySelector('.bubble');
    if (bub) {
      const r = this.rectOf(bub);
      obs.push([r[1], r[1] + r[3]]);
    }
    const hole = this.step?.contour || this.step?.hole;
    if (hole) obs.push([hole[2], hole[2] + hole[4]]);
    for (const z of this.step?.zones || []) if (z.r && z.g !== 'tap' && z.g !== 'double') obs.push([z.r[1], z.r[1] + Math.min(z.r[3], 200)]);
    t.style.top = `${pickY(h, obs)}px`;
    t.classList.add('show');
    clearTimeout(this.toastT);
    this.toastT = setTimeout(() => t.classList.remove('show'), 5000);
  }

  hideToast() {
    clearTimeout(this.toastT);
    this.toastEl.classList.remove('show');
  }
}

// ---------- Outils ----------
function inRect(p, r, pad = 0) {
  return p.x >= r[0] - pad && p.x <= r[0] + r[2] + pad && p.y >= r[1] - pad && p.y <= r[1] + r[3] + pad;
}

/** Tracé SVG d'un trou : ['r', x, y, l, h, rayon] ou ['e', x, y, l, h], rétréci de `inset` (contour intérieur). */
function shape(s, inset = 0) {
  const [kind, x0, y0, w0, h0, r0 = 0] = s;
  const x = x0 + inset;
  const y = y0 + inset;
  const w = w0 - 2 * inset;
  const h = h0 - 2 * inset;
  if (kind === 'e') {
    const rx = w / 2;
    const ry = h / 2;
    return `M${x} ${y + ry}a${rx} ${ry} 0 1 0 ${w} 0a${rx} ${ry} 0 1 0 ${-w} 0Z`;
  }
  const r = Math.max(0, Math.min(r0 - inset, w / 2, h / 2));
  return `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x + r}a${r} ${r} 0 0 1 ${-r} ${-r}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
}

/** Place le message là où il ne cache ni la bulle ni la zone à toucher. */
function pickY(h, obs) {
  const lo = 50;
  const hi = 852;
  const iv = obs.map(([a, b]) => [a - 10, b + 10]).sort((a, b) => a[0] - b[0]);
  const free = [];
  let cur = lo;
  for (const [a, b] of iv) {
    if (a > cur) free.push([cur, Math.min(a, hi)]);
    cur = Math.max(cur, b);
  }
  if (cur < hi) free.push([cur, hi]);
  const fits = free.filter(([a, b]) => b - a >= h);
  if (!fits.length) return lo;
  if (fits[0][0] === lo) return lo + 4;
  const last = fits[fits.length - 1];
  if (last[1] === hi) return hi - h;
  const best = fits.reduce((m, f) => (f[1] - f[0] > m[1] - m[0] ? f : m));
  return best[0] + (best[1] - best[0] - h) / 2;
}

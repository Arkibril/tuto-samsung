// Main animée du tutoriel (reprend les variantes et délais du composant Figma « Main – geste »).
// Le point (x, y) d'une étape est le coin haut-gauche de l'instance Figma ; le bout du doigt
// est au centre du rond orange (36, 36 dans le rond de 72 px).
const I = 'assets/img/';
const DOIGT = `<img src="${I}tuto-doigt.svg" width="72" height="72" alt="">`;

const GEO = {
  tap: { w: 117, h: 126, f: [0, 0], m: [[`main-geste.svg`, 13.53, 18.96, 114.75, 123.43]] },
  nav: { w: 134, h: 117, f: [0, 44], m: [[`main-geste.svg`, 34.25, -91.05, 90.7, 100]], rot: -85.25 },
  swipe: { w: 112, h: 128, f: [0, 55.5], m: [[`main-swipe.svg`, 13.17, -5.93, 110, 125.4]] },
  scroll: { w: 128, h: 112, f: [0, 0], m: [[`main-scroll.svg`, 13.27, 18.27, 125.4, 110]] },
  hold: {
    w: 167, h: 126, f: [0, 0],
    m: [[`lp-circle.svg`, 3.09, 2.36, 66.95, 66.95], [`lp-pouce.svg`, 25.37, -12.38, 102.4, 102.4], [`lp-clock.svg`, 126.2, -0.9, 51.04, 51.06]],
  },
  pattern: { w: 117, h: 126, f: [0, 0], m: [[`main-geste.svg`, 13.53, 18.96, 114.75, 123.43]] },
  // Glisser libre (curseur, glisser-déposer) : même main que « tap », qui se déplace de (dx, dy)
  move: { w: 117, h: 126, f: [0, 0], m: [[`main-geste.svg`, 13.53, 18.96, 114.75, 123.43]] },
  drag: { w: 117, h: 126, f: [0, 0], m: [[`main-geste.svg`, 13.53, 18.96, 114.75, 123.43]] },
  double: { w: 116, h: 126, f: [0, 0], m: [[`main-geste.svg`, 13.53, 18.96, 114.75, 123.43]] },
  // Zoom à deux doigts : export Figma du groupe 158 × 209,5 avec son ombre (198,9 × 248,8), pas de rond orange
  pinch: { w: 158, h: 209.5, f: null, m: [[`main-pinch.svg`, -20.47, -11.11, 198.89, 248.84]] },
};
const PATHS = ['swipe', 'scroll', 'move', 'drag'];

// Images en tableaux [t (s), valeurs, easing vers l'image suivante]
function kf(frames, total, map) {
  return frames.map(([t, v, e]) => ({ offset: Math.min(1, t / total), ...map(v), easing: e || 'linear' }));
}

/**
 * Main animée. spec = { kind, x, y, dx, dy, t0, carry, w, h, f, m, rot }
 * - dx / dy : trajet des gestes « swipe », « scroll », « move », « drag » (défaut : vers le haut).
 * - t0 : attente avant le départ (0,6 s comme dans Figma).
 * - carry : [src, l, t, w, h] image portée sous le doigt (ex. l'appli soulevée du glisser-déposer).
 * - w, h, f, m, rot : remplacent la géométrie par défaut du type (variante Figma particulière).
 *   m = [[src, l, t, w, h, rot?], …] ; f = [x, y] du rond orange, ou null pour ne pas l'afficher.
 */
export function makeHand(spec) {
  const { kind = 'tap', x, y } = spec;
  const g = { ...(GEO[kind] || GEO.tap) };
  for (const k of ['w', 'h', 'f', 'm', 'rot']) if (spec[k] !== undefined) g[k] = spec[k];
  const el = document.createElement('div');
  el.className = `hand hand-${kind}`;
  el.style.cssText = `left:${x}px;top:${y}px;width:${g.w}px;height:${g.h}px`;
  const wrap = document.createElement('div');
  wrap.className = 'hand-w';
  wrap.style.cssText = `position:absolute;inset:0;transform-origin:${g.w / 2}px ${g.h / 2}px`;
  if (spec.carry) {
    const [src, l, t, w, h] = spec.carry;
    wrap.insertAdjacentHTML('beforeend', `<img class="hand-carry" src="${I}${src}" style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px;max-width:none" alt="">`);
  }
  const f = document.createElement('div');
  f.className = 'hand-f';
  f.style.cssText = `left:${g.f?.[0] ?? 0}px;top:${g.f?.[1] ?? 0}px;width:72px;height:72px;transform-origin:36px 36px`;
  f.innerHTML = DOIGT;
  const m = document.createElement('div');
  m.className = 'hand-m';
  m.style.cssText = 'inset:0;width:100%;height:100%';
  m.innerHTML = g.m
    .map(([src, l, t, w, h, r = g.rot]) => `<img src="${I}${src}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px;${r ? `transform:rotate(${r}deg)` : ''}" alt="">`)
    .join('');
  if (g.f) wrap.append(f);
  wrap.append(m);
  el.append(wrap);

  const anims = [];
  const run = (node, frames, total, map) => anims.push(node.animate(kf(frames, total, map), { duration: total * 1000, iterations: Infinity }));
  const sc = (v) => ({ transform: `scale(${v[0]})`, opacity: v[1] });
  const mv = (v) => ({ transform: `translate(${v[0]}px, ${v[1]}px)`, opacity: v[2] });
  // Pour la main tournée (barre du bas), le recul se fait dans le repère de la main : on anime chaque image.
  const mvRot = (v) => ({ transform: `rotate(${g.rot}deg) translate(${v[0]}px, ${v[1]}px)`, opacity: v[2] });
  const O = 'ease-out';
  const IO = 'ease-in-out';

  if (kind === 'tap' || kind === 'nav') {
    const T = 2.45;
    run(f, [[0, [1, 1]], [1, [1, 1], O], [1.45, [1.5, 0]], [2.05, [1.5, 0]], [2.05, [0.5, 0]], [2.1, [0.5, 0], O], [T, [1, 1]]], T, sc);
    const fr = [[0, [0, 0, 1]], [1, [0, 0, 1], O], [1.45, [16, 16, 0]], [2.1, [16, 16, 0], O], [T, [0, 0, 1]]];
    if (g.rot) m.querySelectorAll('img').forEach((img) => run(img, fr, T, mvRot));
    else run(m, fr, T, mv);
  } else if (PATHS.includes(kind)) {
    // Départ (attente t0) → Arrivée 900 ms → attente 0,35 → Disparaît 300 ms → retour invisible → Réapparaît 300 ms
    const a = spec.t0 ?? 0.6;
    const T = a + 2.1;
    const dx = spec.dx ?? 0;
    const d = spec.dy ?? (spec.dx !== undefined ? 0 : kind === 'scroll' ? -200 : kind === 'swipe' ? -260 : 0);
    run(wrap, [[0, [0, 0, 1]], [a, [0, 0, 1], IO], [a + 0.9, [dx, d, 1]], [a + 1.25, [dx, d, 1], 'ease'], [a + 1.55, [dx, d, 0]], [a + 1.65, [dx, d, 0]], [a + 1.65, [0, 0, 0]], [a + 1.8, [0, 0, 0], 'ease'], [T, [0, 0, 1]]], T, mv);
  } else if (kind === 'double') {
    // Appui → Entre deux (150 ms) → Appui 2 (150 ms) → Relâché (400 ms) → Arrivée → Appui (350 ms)
    const T = 2.65;
    run(f, [[0, [1, 1]], [0.2, [1, 1], O], [0.35, [1, 0.2]], [0.4, [1, 0.2], O], [0.55, [1, 1]], [1.25, [1, 1], O], [1.65, [1.5, 0]], [2.25, [1.5, 0]], [2.25, [0.5, 0]], [2.3, [0.5, 0], O], [T, [1, 1]]], T, sc);
    run(m, [[0, [0, 0, 1]], [0.2, [0, 0, 1], O], [0.35, [8, 8, 1]], [0.4, [8, 8, 1], O], [0.55, [0, 0, 1]], [1.25, [0, 0, 1], O], [1.65, [16, 16, 0]], [2.3, [16, 16, 0], O], [T, [0, 0, 1]]], T, mv);
  } else if (kind === 'pinch') {
    // Fermé (0,4 s) → Écarté 800 ms (× 1,18 autour du centre) → 0,4 s → Fermé 800 ms
    const T = 2.4;
    run(wrap, [[0, [1, 1]], [0.4, [1, 1], IO], [1.2, [1.18, 1]], [1.6, [1.18, 1], IO], [T, [1, 1]]], T, sc);
  } else if (kind === 'hold') {
    const T = 3.5;
    run(f, [[0, [1, 1]], [0.2, [1, 1]], [1.8, [101 / 72, 1]], [2.1, [101 / 72, 1], O], [2.5, [115 / 72, 0]], [3.1, [115 / 72, 0]], [3.1, [0.5, 0]], [3.15, [0.5, 0], O], [T, [1, 1]]], T, sc);
    run(m, [[0, [0, 0, 1]], [2.1, [0, 0, 1], O], [2.5, [16, 16, 0]], [3.15, [16, 16, 0], O], [T, [0, 0, 1]]], T, mv);
  } else if (kind === 'pattern') {
    const T = 5.3;
    run(wrap, [[0, [0, 0, 1]], [0.9, [0, 0, 1], IO], [1.6, [0, 200, 1]], [2.4, [0, 200, 1], IO], [3.1, [200, 200, 1]], [4.1, [200, 200, 1], 'ease'], [4.4, [200, 200, 0]], [4.8, [200, 200, 0]], [4.8, [0, 0, 0]], [4.8, [0, 0, 0], 'ease'], [T, [0, 0, 1]]], T, mv);
  }

  return {
    el,
    restart() {
      anims.forEach((a) => {
        a.currentTime = 0;
        a.play();
      });
    },
  };
}

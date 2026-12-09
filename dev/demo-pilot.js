// Pilote automatique pour la vidéo de démo : joue tout le parcours (introduction, carte, 10 leçons)
// en faisant à chaque étape le geste attendu, à vitesse humaine, avec un doigt visible.
// Lancé par dev/demo.mjs ; renvoie la liste des étapes jouées.
const tuto = window.tuto;
const L = document.getElementById('tuto');
const stage = document.getElementById('stage');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const idle = async () => { await sleep(30); for (let i = 0; i < 400; i++) { if (!tuto.busy && !tuto.host.busy) return; await sleep(30); } };

// Doigt visible (rond gris translucide)
const dot = document.createElement('div');
dot.style.cssText = 'position:absolute;z-index:99;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(60,60,60,.35);border:2px solid rgba(255,255,255,.8);pointer-events:none;display:none;transition:transform .12s';
const dot2 = dot.cloneNode();
stage.append(dot, dot2);

const S = () => { const r = stage.getBoundingClientRect(); return { r, s: r.width / 412 }; };
const fire = (type, x, y, id = 1) => {
  const { r, s } = S();
  const d = id === 1 ? dot : dot2;
  d.style.left = `${x}px`; d.style.top = `${y}px`;
  if (type === 'pointerdown') { d.style.display = 'block'; d.style.transform = 'scale(.8)'; }
  if (type === 'pointerup') { d.style.transform = 'scale(1)'; setTimeout(() => { d.style.display = 'none'; }, 150); }
  L.dispatchEvent(new PointerEvent(type, { clientX: r.left + x * s, clientY: r.top + y * s, pointerId: id, bubbles: true, isPrimary: id === 1, pointerType: 'touch' }));
};
const tap = async (x, y, ms = 110) => { fire('pointerdown', x, y); await sleep(ms); fire('pointerup', x, y); };
const path = async (pts, dt = 22) => { fire('pointerdown', ...pts[0]); for (const p of pts.slice(1)) { await sleep(dt); fire('pointermove', ...p); } await sleep(dt); fire('pointerup', ...pts.at(-1)); };
const line = (x0, y0, x1, y1, n = 18) => Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]);

const NAV = { recents: [62, 889], home: [206, 889], back: [316, 889] };
const rectOf = (z) => {
  if (z.nav) return [...NAV[z.nav].map((v, i) => v - [20, 20][i]), 40, 40];
  if (z.el) {
    const n = tuto.host.cur.el.querySelector(z.act === 'level' ? '.cr-now' : z.el);
    return n && tuto.rectOf(n);
  }
  return z.r;
};

async function gesture(z) {
  const r = rectOf(z);
  if (!r) return false;
  const [x, y, w, h] = r;
  const cx = x + w / 2, cy = y + h / 2;
  const dir = z.g === 'up' ? 'up' : z.dir || 'up';
  switch (z.g) {
    case 'tap': await tap(cx, cy); break;
    case 'double': await tap(cx, cy, 80); await sleep(140); await tap(cx, cy, 80); break;
    case 'hold': await tap(cx, cy, (z.ms ?? 1300) + 400); break;
    case 'up': case 'swipe': {
      const k = Math.max(220, (dir === 'up' || dir === 'down' ? h : w) * 0.8);
      const [ux, uy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir];
      const x0 = cx - ux * Math.min(k / 2, w / 2 - 6), y0 = cy - uy * Math.min(k / 2, h / 2 - 6); // le doigt part dans la zone
      await path(line(x0, y0, x0 + ux * k, y0 + uy * k), 24);
      break;
    }
    case 'drag': {
      const [dx, dy] = z.to;
      fire('pointerdown', cx, cy); await sleep((z.hold ?? 0) + 500);
      for (const p of line(cx, cy, cx + dx, cy + dy, 30).slice(1)) { await sleep(28); fire('pointermove', ...p); }
      await sleep(200); fire('pointerup', cx + dx, cy + dy);
      break;
    }
    case 'pinch':
      fire('pointerdown', cx - 25, cy, 1); await sleep(40); fire('pointerdown', cx + 25, cy, 2);
      for (let i = 1; i <= 16; i++) { await sleep(30); fire('pointermove', cx - 25 - i * 6, cy, 1); fire('pointermove', cx + 25 + i * 6, cy, 2); }
      fire('pointerup', cx + 121, cy, 2); await sleep(30); fire('pointerup', cx - 121, cy, 1);
      break;
    case 'trace':
      await path([...line(106, 400, 106, 600, 20), ...line(106, 600, 300, 600, 20).slice(1)], 30);
      break;
    default: return false;
  }
  return true;
}

const NUMBER = '0612345678'; // numéro fictif de Figma
let digitN = 0;
const seen = new Set();

function choose(step) {
  if (step.hint === 'next' && step.bubble?.next) return null; // l'étape attend « Suivant »
  const zones = (step.zones || []).filter((z) => z.key !== 'del' && rectOf(z));
  if (!zones.length) return null;
  const keys = zones.filter((z) => /^\d$/.test(z.key || ''));
  if (/\.d1$/.test(tuto.id)) digitN = 0; // chaque clavier repart du début du numéro
  if (keys.length) { const want = NUMBER[digitN++ % NUMBER.length]; return keys.find((z) => z.key === want) || keys[0]; }
  if (step === tuto.steps.carte) return zones[0];
  const fresh = zones.filter((z) => z.go && !seen.has(z.go));
  return fresh.find((z) => z.go !== 'carte') || fresh[0] || zones.find((z) => z.go === 'carte') || zones[0];
}

export default async function play() {
  const log = [];
  const push = log.push.bind(log);
  log.push = (m) => { console.log(`${new Date().toISOString().slice(14, 19)} ${m}`); return push(m); };
  let stuck = 0, last = null;
  await idle();
  for (let n = 0; n < 900; n++) {
    await idle();
    const id = tuto.id;
    const step = tuto.step;
    seen.add(id);
    if (id === last) stuck++; else stuck = 0;
    last = id;
    if (stuck > 3) { log.push(`BLOQUÉ ${id}`); break; }
    // fin : carte avec toutes les leçons faites
    if (id === 'carte' && !tuto.host.cur.el.querySelector('.cr-now')) { log.push('carte complète'); await sleep(3500); break; }
    // temps de lecture de la bulle
    const txt = step.bubble ? `${step.bubble.title} ${step.bubble.text} ${step.bubble.why || ''}` : '';
    const isKey = (step.zones || []).some((z) => z.key && /^\d$/.test(z.key)) && !step.bubble?.why;
    await sleep(isKey && seen.size > 2 && log.at(-1)?.includes('key') ? 450 : Math.min(4200, 1100 + txt.length * 18));
    if (step.auto && !(step.zones || []).length) { await sleep(step.auto[1] + 300); continue; }
    const z = choose(step);
    if (z && stuck === 0) {
      log.push(`${id} → ${z.g}${z.key ? ` key ${z.key}` : ''}`);
      await gesture(z);
    } else {
      const next = L.querySelector('.tbtn-next');
      if (next) { log.push(`${id} → Suivant`); next.click(); }
      else if (z) { log.push(`${id} → ${z.g} (bis)`); await gesture(z); }
      else { log.push(`RIEN À FAIRE ${id}`); break; }
    }
    await sleep(300);
  }
  return log;
}

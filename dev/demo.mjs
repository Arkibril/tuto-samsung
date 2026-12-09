// usage : node dev/demo.mjs [sortie.mp4]   (serveur « tuto » lancé sur le port 8766)
// Filme le prototype joué en entier par dev/demo-pilot.js : Chrome headless + Page.startScreencast,
// puis ffmpeg assemble les images (chacune affichée jusqu'à la suivante) en MP4 30 i/s.
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const out = resolve(process.argv[2] || 'demo-prototype.mp4');
const port = 9300 + Math.floor(Math.random() * 600);
const dir = mkdtempSync(join(tmpdir(), 'demo-'));
const frames = join(dir, 'f');
mkdirSync(frames);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--hide-scrollbars', '--window-size=600,1100',
  `--remote-debugging-port=${port}`, `--user-data-dir=${join(dir, 'u')}`, '--no-first-run', '--no-default-browser-check', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
try {
  let tabs;
  for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
  ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let n = 0; const pend = new Map(); const shots = [];
  const cmd = (method, params = {}) => new Promise((r) => { const id = ++n; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
  ws.addEventListener('message', (m) => {
    const d = JSON.parse(m.data);
    if (pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); }
    if (d.method === 'Runtime.consoleAPICalled') console.log(d.params.args.map((a) => a.value).join(' '));
    if (d.method === 'Page.screencastFrame') {
      const f = join(frames, `${String(shots.length).padStart(6, '0')}.jpg`);
      writeFileSync(f, Buffer.from(d.params.data, 'base64'));
      shots.push([f, d.params.metadata.timestamp]);
      ws.send(JSON.stringify({ id: ++n, method: 'Page.screencastFrameAck', params: { sessionId: d.params.sessionId } }));
    }
  });
  await cmd('Page.enable');
  await cmd('Runtime.enable');
  // écran entier : fenêtre exactement à la taille du téléphone (412 × 917), en haute définition
  await cmd('Emulation.setDeviceMetricsOverride', { width: 412, height: 917, deviceScaleFactor: 2, mobile: false });
  await cmd('Page.navigate', { url: 'http://localhost:8766/index.html?fixed=1&reset' });
  await sleep(2500);
  if (process.env.CHECK) { // vérification rapide : une image puis on s'arrête
    const r = await cmd('Page.captureScreenshot', { format: 'png' });
    writeFileSync(process.env.CHECK, Buffer.from(r.result.data, 'base64'));
    process.exit(0);
  }
  await cmd('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 824, maxHeight: 1834, everyNthFrame: 1 });
  const t0 = Date.now();
  const r = await cmd('Runtime.evaluate', { expression: "import('/dev/demo-pilot.js').then((m) => m.default())", awaitPromise: true, returnByValue: true });
  await cmd('Page.stopScreencast');
  const log = r.result?.result?.value || [r.result?.exceptionDetails?.exception?.description];
  console.log(log.at(-1));
  console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s, ${shots.length} images)`);
  // liste ffmpeg : chaque image dure jusqu'à la suivante
  const list = shots.map(([f, t], i) => `file '${f}'\nduration ${((shots[i + 1]?.[1] ?? t + 1) - t).toFixed(3)}`).join('\n') + `\nfile '${shots.at(-1)[0]}'\n`;
  writeFileSync(join(dir, 'list.txt'), list);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(dir, 'list.txt'),
    '-vf', 'fps=30,scale=824:1834:force_original_aspect_ratio=decrease,pad=824:1834:(ow-iw)/2:(oh-ih)/2,format=yuv420p',
    '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart', join(dir, 'v.mp4')]);
  copyFileSync(join(dir, 'v.mp4'), out); // encodé hors OneDrive (l'écriture directe y expire)
  console.log(`vidéo : ${out}`);
} finally {
  try { ws?.close(); } catch {}
  chrome.kill('SIGKILL');
  await sleep(300);
  rmSync(dir, { recursive: true, force: true });
}

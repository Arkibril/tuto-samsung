// usage : node dev/gtest.mjs l5   (serveur « tuto » lancé sur le port 8766)
// Lance Chrome headless, ouvre dev/test.html?t=<nom>, attend « FIN » dans #out, affiche le résultat.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const name = process.argv[2] || 'l5';
const port = 9300 + Math.floor(Math.random() * 600);
const dir = mkdtempSync(join(tmpdir(), 'gt-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1100,917',
  `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--no-default-browser-check', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
try {
  let tabs;
  for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
  const page = tabs.find((t) => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let n = 0; const pend = new Map();
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } });
  const cmd = (method, params = {}) => new Promise((r) => { const id = ++n; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
  await cmd('Page.enable');
  await cmd('Page.navigate', { url: `http://localhost:8766/dev/test.html?fixed=1&t=${name}` });
  const t0 = Date.now();
  let txt = '';
  while (Date.now() - t0 < 240000) {
    await sleep(500);
    const r = await cmd('Runtime.evaluate', { expression: "document.getElementById('out')?.textContent || ''", returnByValue: true });
    txt = r.result?.result?.value || '';
    if (txt.includes('FIN')) break;
  }
  console.log(txt || 'PAS DE RÉSULTAT (délai dépassé)');
  console.log(`(${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} finally {
  try { ws?.close(); } catch {}
  chrome.kill('SIGKILL');
  await sleep(300);
  rmSync(dir, { recursive: true, force: true });
}

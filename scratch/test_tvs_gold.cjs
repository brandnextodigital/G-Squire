const http = require('http');
const fs = require('fs');
const path = require('path');

function sendCDP(ws, method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = Math.floor(Math.random() * 1000000);
    const handler = (evt) => {
      try {
        const raw = evt.data !== undefined ? evt.data : evt;
        const msg = JSON.parse(raw.toString());
        if (msg.id === id) {
          if (ws.removeEventListener) ws.removeEventListener('message', handler);
          else if (ws.removeListener) ws.removeListener('message', handler);
          if (msg.error) reject(msg.error);
          else resolve(msg.result);
        }
      } catch (e) {}
    };
    if (ws.addEventListener) ws.addEventListener('message', handler);
    else ws.on('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

(async () => {
  const version = await new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:9222/json/version', res => {
      let d = ''; res.on('data', c => d += c); res.on('end', () => resolve(JSON.parse(d)));
    }).on('error', reject);
  });
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  const targetRes = await sendCDP(ws, 'Target.createTarget', { url: 'http://localhost:5173/tvs' });
  const pageWs = new WebSocket(`ws://127.0.0.1:9222/devtools/page/${targetRes.targetId}`);
  await new Promise(r => pageWs.onopen = r);

  await sendCDP(pageWs, 'Page.enable');
  await sendCDP(pageWs, 'DOM.enable');

  await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
    width: 1280, height: 800, deviceScaleFactor: 1, mobile: false
  });
  await new Promise(r => setTimeout(r, 1500));

  // Override CSS variables directly to Gold to compare
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const root = document.querySelector('.template2-root');
      root.style.setProperty('--t2-brand-blue', '#c8963e');
      root.style.setProperty('--t2-blue', '#c8963e');
      root.style.setProperty('--color-gold', '#c8963e');
      document.querySelector('button[type="submit"]').style.backgroundColor = '#c8963e';
    `
  });
  await new Promise(r => setTimeout(r, 500));

  const artifactDir = 'C:\\Users\\madhe\\.gemini\\antigravity\\brain\\ac9df08d-8fd4-4834-b881-cfca9cae04ee';
  let shotGold = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'tvs_gold_test_desktop.png'), Buffer.from(shotGold.data, 'base64'));

  await sendCDP(ws, 'Target.closeTarget', { targetId: targetRes.targetId });
  console.log('Saved tvs_gold_test_desktop.png');
  process.exit(0);
})();

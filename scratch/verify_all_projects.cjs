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

async function verifyAllProjects() {
  const version = await new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:9222/json/version', res => {
      let d = ''; res.on('data', c => d += c); res.on('end', () => resolve(JSON.parse(d)));
    }).on('error', reject);
  });
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  const artifactDir = 'C:\\Users\\madhe\\.gemini\\antigravity\\brain\\ac9df08d-8fd4-4834-b881-cfca9cae04ee';

  const pagesToTest = [
    { url: 'http://localhost:5173/blue-hills', name: 'blue_hills_template2' },
    { url: 'http://localhost:5173/blue-hills-classic', name: 'blue_hills_template1_untouched' },
    { url: 'http://localhost:5173/tvs', name: 'tvs_template2' },
    { url: 'http://localhost:5173/vaigai-crest', name: 'vaigai_crest_template2' }
  ];

  for (const p of pagesToTest) {
    console.log(`Testing ${p.name} at ${p.url}...`);
    const targetRes = await sendCDP(ws, 'Target.createTarget', { url: p.url });
    const pageWs = new WebSocket(`ws://127.0.0.1:9222/devtools/page/${targetRes.targetId}`);
    await new Promise(r => pageWs.onopen = r);

    await sendCDP(pageWs, 'Page.enable');
    await sendCDP(pageWs, 'DOM.enable');

    // Desktop view (1280x800)
    await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
      width: 1280, height: 800, deviceScaleFactor: 1, mobile: false
    });
    await new Promise(r => setTimeout(r, 2000));

    let shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, `${p.name}_desktop.png`), Buffer.from(shot.data, 'base64'));
    console.log(`Saved ${p.name}_desktop.png`);

    // Mobile view (390x844)
    await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
      width: 390, height: 844, deviceScaleFactor: 2, mobile: true
    });
    await new Promise(r => setTimeout(r, 1000));

    let mobileShot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, `${p.name}_mobile.png`), Buffer.from(mobileShot.data, 'base64'));
    console.log(`Saved ${p.name}_mobile.png`);

    await sendCDP(ws, 'Target.closeTarget', { targetId: targetRes.targetId });
  }

  console.log('All project pages verified successfully!');
  process.exit(0);
}

verifyAllProjects().catch(err => {
  console.error(err);
  process.exit(1);
});

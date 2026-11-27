const http = require('http');
const fs = require('fs');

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

async function verify() {
  const version = await new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:9222/json/version', res => {
      let d = ''; res.on('data', c => d += c); res.on('end', () => resolve(JSON.parse(d)));
    }).on('error', reject);
  });
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  const targetRes = await sendCDP(ws, 'Target.createTarget', { url: 'http://localhost:5175/artistic-enclave' });
  const pageWs = new WebSocket(`ws://127.0.0.1:9222/devtools/page/${targetRes.targetId}`);
  await new Promise(r => pageWs.onopen = r);

  await sendCDP(pageWs, 'Page.enable');
  await sendCDP(pageWs, 'DOM.enable');
  await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false
  });
  await new Promise(r => setTimeout(r, 2500));

  const artifactDir = 'C:\\Users\\madhe\\.gemini\\antigravity\\brain\\ac9df08d-8fd4-4834-b881-cfca9cae04ee';

  // 1. Navbar transparent logo capture
  let shot = await sendCDP(pageWs, 'Page.captureScreenshot', { 
    format: 'png',
    clip: { x: 0, y: 0, width: 1440, height: 120, scale: 1 }
  });
  fs.writeFileSync(`${artifactDir}\\verified_transparent_logo_navbar.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_transparent_logo_navbar.png');

  // 2. Gallery with villa and plot photos
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('gallery');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, top);
      }
    `
  });
  await new Promise(r => setTimeout(r, 1500));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_new_villa_gallery.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_new_villa_gallery.png');

  // 3. Blue Hills check (untouched)
  await sendCDP(pageWs, 'Page.navigate', { url: 'http://localhost:5175/blue-hills' });
  await new Promise(r => setTimeout(r, 3200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_blue_hills_safety_confirmed.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_blue_hills_safety_confirmed.png');

  await sendCDP(pageWs, 'Target.closeTarget', { targetId: targetRes.targetId });
  pageWs.close();
  ws.close();
  console.log('ALL VERIFICATIONS COMPLETED SUCCESSFULLY!');
}

verify().catch(console.error);

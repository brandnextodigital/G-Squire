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
          if (msg.error) reject(msg.error);
          else resolve(msg.result);
        }
      } catch (e) {}
    };
    if (ws.addEventListener) ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function captureGalleryAndRooms() {
  const version = await new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:9222/json/version', res => {
      let d = ''; res.on('data', c => d += c); res.on('end', () => resolve(JSON.parse(d)));
    }).on('error', reject);
  });
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  const targetRes = await sendCDP(ws, 'Target.createTarget', { url: 'http://localhost:5174/artistic-enclave' });
  const pageWs = new WebSocket(`ws://127.0.0.1:9222/devtools/page/${targetRes.targetId}`);
  await new Promise(r => pageWs.onopen = r);

  await sendCDP(pageWs, 'Page.enable');
  await sendCDP(pageWs, 'DOM.enable');
  await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false
  });
  await new Promise(r => setTimeout(r, 2500));

  const artifactDir = 'C:\\Users\\madhe\\.gemini\\antigravity\\brain\\ac9df08d-8fd4-4834-b881-cfca9cae04ee';

  // Find position of gallery
  const galleryPos = await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('gallery');
      el ? el.offsetTop : 3000;
    `
  });
  console.log('Gallery pos:', galleryPos.result.value);
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `window.scrollTo(0, ${galleryPos.result.value});`
  });
  await new Promise(r => setTimeout(r, 1200));
  let shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_gallery_scroll.png`, Buffer.from(shot.data, 'base64'));

  // Find position of floor-plan
  const plansPos = await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('floor-plan');
      el ? el.offsetTop : 2000;
    `
  });
  console.log('Floor-plan pos:', plansPos.result.value);
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `window.scrollTo(0, ${plansPos.result.value});`
  });
  await new Promise(r => setTimeout(r, 1200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_floor_plans_scroll.png`, Buffer.from(shot.data, 'base64'));

  await sendCDP(pageWs, 'Target.closeTarget', { targetId: targetRes.targetId });
  pageWs.close();
  ws.close();
  console.log('Captured gallery and floor plans!');
}

captureGalleryAndRooms().catch(console.error);

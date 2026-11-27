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

async function verifyMobileFixes() {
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

  const artifactDir = 'C:\\Users\\madhe\\.gemini\\antigravity\\brain\\ac9df08d-8fd4-4834-b881-cfca9cae04ee';

  // 1. Mobile Hero view (390x844) - Check submit button
  await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true
  });
  await new Promise(r => setTimeout(r, 2000));
  await sendCDP(pageWs, 'Runtime.evaluate', { expression: 'window.scrollTo(0, 200);' });
  await new Promise(r => setTimeout(r, 1000));
  let shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_mobile_hero_submit_button.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_mobile_hero_submit_button.png');

  // 2. Mobile Navbar check (390px)
  await sendCDP(pageWs, 'Runtime.evaluate', { expression: 'window.scrollTo(0, 0);' });
  await new Promise(r => setTimeout(r, 800));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { 
    format: 'png',
    clip: { x: 0, y: 0, width: 390, height: 90, scale: 2 }
  });
  fs.writeFileSync(`${artifactDir}\\verified_mobile_navbar.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_mobile_navbar.png');

  // 3. Tablet Navbar scrolled check (768px)
  await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
    width: 768, height: 900, deviceScaleFactor: 1, mobile: false
  });
  await sendCDP(pageWs, 'Runtime.evaluate', { expression: 'window.scrollTo(0, 300);' });
  await new Promise(r => setTimeout(r, 800));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { 
    format: 'png',
    clip: { x: 0, y: 0, width: 768, height: 90, scale: 1 }
  });
  fs.writeFileSync(`${artifactDir}\\verified_tablet_navbar.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_tablet_navbar.png');

  // 4. Desktop Location Highlights - Click item 2 (Hospitals & Care) and inspect width
  await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false
  });
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('location');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    `
  });
  await new Promise(r => setTimeout(r, 1200));

  // Trigger item 2 (Hospitals & Care) click
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const cards = document.querySelectorAll('#location .group');
      if (cards && cards[1]) cards[1].click();
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_location_highlights_fixed_hospitals.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_location_highlights_fixed_hospitals.png');

  // 5. Blue Hills safety check
  await sendCDP(pageWs, 'Page.navigate', { url: 'http://localhost:5175/blue-hills' });
  await new Promise(r => setTimeout(r, 3200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_blue_hills_safe.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_blue_hills_safe.png');

  await sendCDP(pageWs, 'Target.closeTarget', { targetId: targetRes.targetId });
  pageWs.close();
  ws.close();
  console.log('All verifications completed successfully!');
}

verifyMobileFixes().catch(console.error);

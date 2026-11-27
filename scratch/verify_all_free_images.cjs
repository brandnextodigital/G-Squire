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

async function verifyAll() {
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

  // 1. Hero with free royalty-free villa
  await sendCDP(pageWs, 'Runtime.evaluate', { expression: 'window.scrollTo(0, 0);' });
  await new Promise(r => setTimeout(r, 1000));
  let shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_free_hero_villa.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_free_hero_villa.png');

  // 2. About Us with free villa & community images
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('about');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_free_about_us.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_free_about_us.png');

  // 3. Launch Offer with free villa
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('launch-offer');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_free_launch_offer.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_free_launch_offer.png');

  // 4. Location Highlights with free school/hospital/highway/shopping photos
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('location');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_free_location_highlights.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_free_location_highlights.png');

  // 5. Gallery with free villa & plotted land photos
  await sendCDP(pageWs, 'Runtime.evaluate', {
    expression: `
      const el = document.getElementById('gallery');
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    `
  });
  await new Promise(r => setTimeout(r, 1500));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_free_gallery.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_free_gallery.png');

  // 6. Blue Hills safety check
  await sendCDP(pageWs, 'Page.navigate', { url: 'http://localhost:5175/blue-hills' });
  await new Promise(r => setTimeout(r, 3200));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_blue_hills_safety_100.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_blue_hills_safety_100.png');

  await sendCDP(pageWs, 'Target.closeTarget', { targetId: targetRes.targetId });
  pageWs.close();
  ws.close();
  console.log('ALL VERIFICATIONS FINISHED!');
}

verifyAll().catch(console.error);

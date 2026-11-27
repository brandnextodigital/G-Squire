const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');

function getWebSocketDebuggerUrl() {
  return new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:9222/json/version', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(json.webSocketDebuggerUrl);
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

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

async function capture() {
  let wsUrl;
  try {
    wsUrl = await getWebSocketDebuggerUrl();
  } catch (e) {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    spawn(chromePath, [
      '--headless=new',
      '--remote-debugging-port=9222',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--user-data-dir=' + require('os').tmpdir() + '/chrome-test-' + Date.now()
    ], { detached: true, stdio: 'ignore' });
    
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 500));
      try {
        wsUrl = await getWebSocketDebuggerUrl();
        if (wsUrl) break;
      } catch (err) {}
    }
  }

  const WebSocket = globalThis.WebSocket;
  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  const targetRes = await sendCDP(ws, 'Target.createTarget', { url: 'about:blank' });
  const targetId = targetRes.targetId;
  const pageWs = new WebSocket(`ws://127.0.0.1:9222/devtools/page/${targetId}`);
  await new Promise(r => pageWs.onopen = r);

  await sendCDP(pageWs, 'Page.enable');
  await sendCDP(pageWs, 'DOM.enable');

  const artifactDir = 'C:\\Users\\madhe\\.gemini\\antigravity\\brain\\ac9df08d-8fd4-4834-b881-cfca9cae04ee';

  // Desktop Viewport
  await sendCDP(pageWs, 'Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await sendCDP(pageWs, 'Page.navigate', { url: 'http://localhost:5174/artistic-enclave' });
  await new Promise(r => setTimeout(r, 2500));

  // 1. Hero Banner without left content
  await sendCDP(pageWs, 'Runtime.evaluate', { expression: 'window.scrollTo(0, 0);' });
  await new Promise(r => setTimeout(r, 1000));
  let shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_hero_no_left_content.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_hero_no_left_content.png');

  // 2. Launch Offer section & bottom card
  await sendCDP(pageWs, 'Runtime.evaluate', { 
    expression: `
      const el = document.getElementById('launch-offer');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
    ` 
  });
  await new Promise(r => setTimeout(r, 1000));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_launch_offer_fixed.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_launch_offer_fixed.png');

  // 3. Gallery section
  await sendCDP(pageWs, 'Runtime.evaluate', { 
    expression: `
      const el = document.getElementById('gallery');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
    ` 
  });
  await new Promise(r => setTimeout(r, 1000));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_gallery_fixed.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_gallery_fixed.png');

  // 4. Floor plans / Rooms section buttons
  await sendCDP(pageWs, 'Runtime.evaluate', { 
    expression: `
      const el = document.getElementById('floor-plan');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    ` 
  });
  await new Promise(r => setTimeout(r, 1000));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_rooms_fixed.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_rooms_fixed.png');

  // 5. Pricing table
  await sendCDP(pageWs, 'Runtime.evaluate', { 
    expression: `
      const el = document.getElementById('pricing');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    ` 
  });
  await new Promise(r => setTimeout(r, 1000));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_pricing_fixed.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_pricing_fixed.png');

  // 6. Blue Hills check (untouched)
  await sendCDP(pageWs, 'Page.navigate', { url: 'http://localhost:5174/blue-hills' });
  await new Promise(r => setTimeout(r, 2000));
  shot = await sendCDP(pageWs, 'Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${artifactDir}\\verified_blue_hills_untouched.png`, Buffer.from(shot.data, 'base64'));
  console.log('Saved verified_blue_hills_untouched.png');

  await sendCDP(pageWs, 'Target.closeTarget', { targetId });
  pageWs.close();
  ws.close();
  console.log('ALL VERIFICATIONS COMPLETED!');
}

capture().catch(console.error);

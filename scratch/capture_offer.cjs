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

async function capture() {
  let wsUrl;
  let chromeProc;
  try {
    wsUrl = await getWebSocketDebuggerUrl();
    console.log('Found existing Chrome:', wsUrl);
  } catch (e) {
    console.log('Launching headless Chrome...');
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    chromeProc = spawn(chromePath, [
      '--headless=new',
      '--remote-debugging-port=9222',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--user-data-dir=' + require('os').tmpdir() + '/chrome-test-' + Date.now()
    ], { detached: true, stdio: 'ignore' });
    
    // Wait for Chrome to start
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 500));
      try {
        wsUrl = await getWebSocketDebuggerUrl();
        if (wsUrl) break;
      } catch (err) {}
    }
  }

  if (!wsUrl) {
    throw new Error('Could not connect to Chrome debugging port');
  }

  const WebSocket = require('ws');
  const ws = new WebSocket(wsUrl);

  await new Promise((resolve, reject) => {
    ws.on('open', resolve);
    ws.on('error', reject);
  });

  let id = 1;
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const msgId = id++;
      const handler = (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id === msgId) {
          ws.off('message', handler);
          if (msg.error) reject(msg.error);
          else resolve(msg.result);
        }
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  // Create target page
  const { targetId } = await send('Target.createTarget', { url: 'http://localhost:5173/blue-hills' });
  const pageWsUrl = `ws://127.0.0.1:9222/devtools/page/${targetId}`;
  const pageWs = new WebSocket(pageWsUrl);

  await new Promise(r => pageWs.on('open', r));

  let pageId = 1;
  function sendPage(method, params = {}) {
    return new Promise((resolve, reject) => {
      const msgId = pageId++;
      const handler = (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id === msgId) {
          pageWs.off('message', handler);
          if (msg.error) reject(msg.error);
          else resolve(msg.result);
        }
      };
      pageWs.on('message', handler);
      pageWs.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  await sendPage('Page.enable');
  await sendPage('Emulation.setDeviceMetricsOverride', {
    width: 1366,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  // Wait 3s for page and assets to render
  await new Promise(r => setTimeout(r, 3000));

  // Scroll to #offers
  await sendPage('Runtime.evaluate', {
    expression: `
      const el = document.getElementById('offers');
      if (el) {
        el.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
    `
  });

  await new Promise(r => setTimeout(r, 1500));

  const screenshot = await sendPage('Page.captureScreenshot', { format: 'png' });
  const outPath = 'C:\\Users\\madhe\\.gemini\\antigravity\\brain\\ac9df08d-8fd4-4834-b881-cfca9cae04ee\\verified_offer.png';
  fs.writeFileSync(outPath, Buffer.from(screenshot.data, 'base64'));
  console.log('Saved screenshot to:', outPath);

  await sendPage('Target.closeTarget', { targetId });
  pageWs.close();
  ws.close();
}

capture().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});

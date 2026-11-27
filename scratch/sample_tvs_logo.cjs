const http = require('http');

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
  await sendCDP(pageWs, 'Runtime.enable');

  const evalRes = await sendCDP(pageWs, 'Runtime.evaluate', {
    awaitPromise: true,
    expression: `
      new Promise(async (resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = '/projects/tvs/logo.webp';
        await new Promise(r => img.onload = r);

        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        // Sample Left Icon (x: 100, y: 150)
        // Sample "G SQUARE" (x: 450, y: 70)
        // Sample "TEMPLE VIEW" (x: 450, y: 170)
        const getHexAt = (x, y) => {
          const p = ctx.getImageData(x, y, 1, 1).data;
          return '#' + ((1 << 24) + (p[0] << 16) + (p[1] << 8) + p[2]).toString(16).slice(1);
        };

        // Scan regions
        const iconColors = {};
        for (let x = 20; x < canvas.width * 0.25; x += 5) {
          for (let y = 20; y < canvas.height - 20; y += 5) {
            const p = ctx.getImageData(x, y, 1, 1).data;
            if (p[0] < 230 || p[1] < 230 || p[2] < 230) {
              const hex = '#' + ((1 << 24) + (p[0] << 16) + (p[1] << 8) + p[2]).toString(16).slice(1);
              iconColors[hex] = (iconColors[hex] || 0) + 1;
            }
          }
        }

        const textColors = {};
        for (let x = canvas.width * 0.25; x < canvas.width - 20; x += 5) {
          for (let y = 20; y < canvas.height - 20; y += 5) {
            const p = ctx.getImageData(x, y, 1, 1).data;
            if (p[0] < 230 || p[1] < 230 || p[2] < 230) {
              const hex = '#' + ((1 << 24) + (p[0] << 16) + (p[1] << 8) + p[2]).toString(16).slice(1);
              textColors[hex] = (textColors[hex] || 0) + 1;
            }
          }
        }

        const topIcon = Object.entries(iconColors).sort((a,b) => b[1] - a[1]).slice(0, 5);
        const topText = Object.entries(textColors).sort((a,b) => b[1] - a[1]).slice(0, 10);

        resolve({ width: canvas.width, height: canvas.height, topIcon, topText });
      })
    `,
    returnByValue: true
  });

  console.log('Result:', JSON.stringify(evalRes.result.value, null, 2));

  await sendCDP(ws, 'Target.closeTarget', { targetId: targetRes.targetId });
  process.exit(0);
})();

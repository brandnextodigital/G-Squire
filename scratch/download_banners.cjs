const https = require('https');
const fs = require('fs');
const path = require('path');

const candidates = [
  // 1. Bright white modern luxury mansion with pool, clear blue sky (focal point left/center)
  {
    name: 'bright_luxury_mansion_pool.jpg',
    url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1920&q=85'
  },
  // 2. Ultra-luxury modern estate in sunny daylight with lush green lawn on left
  {
    name: 'sunny_modern_estate_lawn.jpg',
    url: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1920&q=85'
  },
  // 3. Spectacular contemporary luxury villa with expansive lawn and glass facade
  {
    name: 'contemporary_villa_daylight.jpg',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85'
  },
  // 4. Grand luxury villa with palms and bright blue sky
  {
    name: 'grand_luxury_villa_palms.jpg',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=85'
  },
  // 5. Elegant luxury villa with driveway and landscaped garden
  {
    name: 'elegant_villa_driveway.jpg',
    url: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1920&q=85'
  }
];

const targetDir = path.resolve(__dirname, '../public/projects/banners');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function download(item) {
  return new Promise((resolve, reject) => {
    const dest = path.join(targetDir, item.name);
    const file = fs.createWriteStream(dest);
    https.get(item.url, response => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        https.get(response.headers.location, redirectRes => {
          redirectRes.pipe(file);
          file.on('finish', () => file.close(() => {
            console.log(`Downloaded ${item.name}`);
            resolve();
          }));
        }).on('error', reject);
      } else {
        response.pipe(file);
        file.on('finish', () => file.close(() => {
          console.log(`Downloaded ${item.name}`);
          resolve();
        }));
      }
    }).on('error', reject);
  });
}

(async () => {
  for (const item of candidates) {
    await download(item);
  }
  console.log('All candidates downloaded successfully!');
})();

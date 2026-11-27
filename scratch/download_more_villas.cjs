const https = require('https');
const fs = require('fs');
const path = require('path');

const candidates = [
  {
    name: 'classic_luxury_manor.jpg',
    url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1920&q=85'
  },
  {
    name: 'modern_glass_villa_lawn.jpg',
    url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1920&q=85'
  },
  {
    name: 'sunny_california_luxury_villa.jpg',
    url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1920&q=85'
  },
  {
    name: 'modern_estate_avenue.jpg',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=85'
  }
];

const targetDir = path.resolve(__dirname, '../public/projects/banners');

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
  console.log('Done!');
})();

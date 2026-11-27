const fs = require('fs');
const path = require('path');

const targetDir = path.resolve(__dirname, '../public/projects/artistic-enclave/free');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const imagesToDownload = [
  {
    name: 'free_hero_villa.jpg',
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85'
  },
  {
    name: 'free_hero_mobile.jpg',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'free_launch_villa.jpg',
    url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85'
  },
  {
    name: 'free_about_villa.jpg',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_about_community.jpg',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_enquiry_villa.jpg',
    url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_enquiry_community.jpg',
    url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_school.jpg',
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_hospital.jpg',
    url: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_highway.jpg',
    url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_shopping.jpg',
    url: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'free_plotted_land.jpg',
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85'
  },
  {
    name: 'free_duplex_villa.jpg',
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85'
  },
  {
    name: 'free_clubhouse_pool.jpg',
    url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1400&q=85'
  },
  {
    name: 'free_community_avenue.jpg',
    url: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=1400&q=85'
  }
];

async function downloadAll() {
  console.log(`Starting download of ${imagesToDownload.length} royalty-free images...`);
  
  for (const item of imagesToDownload) {
    const dest = path.join(targetDir, item.name);
    try {
      console.log(`Downloading ${item.name}...`);
      const res = await fetch(item.url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const arrayBuffer = await res.arrayBuffer();
      fs.writeFileSync(dest, Buffer.from(arrayBuffer));
      console.log(`  ✓ Saved ${item.name} (${(arrayBuffer.byteLength / 1024).toFixed(1)} KB)`);
    } catch (err) {
      console.error(`  ✗ Error downloading ${item.name}:`, err.message);
    }
  }
  console.log('All downloads finished successfully!');
}

downloadAll().catch(console.error);

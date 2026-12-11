import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { projectsData } from '../src/data/projectsData.js';

const rootDir = process.cwd();
const exportDir = path.join(rootDir, 'LiveExports');
const tmpBase = path.join(rootDir, 'tmp_export');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');

const HTACCESS_CONTENT = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
`;

const SHARED_PUBLIC_FILES = [
  '/favicon.png',
  '/send-lead.php',
  '/GQuretransporetnLogo.png',
  '/projects/artistic-enclave/free/free_school.jpg',
  '/projects/artistic-enclave/free/free_hospital.jpg',
  '/projects/artistic-enclave/free/free_highway.jpg',
  '/projects/artistic-enclave/free/free_shopping.jpg',
  '/projects/artistic-enclave/free/free_hero_mobile.jpg',
  '/projects/artistic-enclave/free/free_about_villa.jpg',
  '/projects/artistic-enclave/free/free_launch_villa.jpg',
  '/projects/luxury_park_pathway.jpg',
  '/projects/artistic-enclave/layout-plan.webp',
  '/projects/partners/Logos_JSW.jpg',
  '/projects/partners/Logos_Loan.jpg',
  '/projects/partners/Logos_Yubi.jpg'
];

function copyPublicAsset(relWebPath, targetRoot) {
  if (!relWebPath || !relWebPath.startsWith('/')) return;
  const cleanRel = relWebPath.replace(/^\/+/, '');
  const srcPath = path.join(publicDir, cleanRel);
  const destPath = path.join(targetRoot, cleanRel);
  if (fs.existsSync(srcPath) && fs.statSync(srcPath).isFile()) {
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(srcPath, destPath);
  }
}

function collectProjectAssets(project) {
  const paths = new Set(SHARED_PUBLIC_FILES);
  const a = project.assets || {};
  for (const key of ['logo', 'heroBanner', 'mobileBanner', 'aboutImage', 'aboutImageSecondary', 'enquiryImage', 'enquiryImageSecondary', 'layoutPlan', 'brochure', 'flyerFull']) {
    if (a[key]) paths.add(a[key]);
  }
  if (Array.isArray(a.gallery)) {
    for (const item of a.gallery) {
      if (item?.src) paths.add(item.src);
    }
  }
  if (project.offer?.image) {
    paths.add(project.offer.image);
  }
  return Array.from(paths);
}

fs.mkdirSync(exportDir, { recursive: true });
fs.rmSync(tmpBase, { recursive: true, force: true });

const targetSlugs = process.argv.slice(2);
const entries = targetSlugs.length
  ? Object.entries(projectsData).filter(([slug]) => targetSlugs.includes(slug))
  : Object.entries(projectsData);

for (const [slug, project] of entries) {
  console.log(`\n=== Building standalone package for: ${project.name} (${slug}) ===`);
  execSync('npx vite build', {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, VITE_STANDALONE_PROJECT: slug }
  });

  const stageDir = path.join(tmpBase, slug);
  fs.mkdirSync(stageDir, { recursive: true });

  // Copy compiled index.html and assets/
  fs.copyFileSync(path.join(distDir, 'index.html'), path.join(stageDir, 'index.html'));
  fs.cpSync(path.join(distDir, 'assets'), path.join(stageDir, 'assets'), { recursive: true });

  // Write .htaccess for Apache/Hostinger/cPanel SPA routing
  fs.writeFileSync(path.join(stageDir, '.htaccess'), HTACCESS_CONTENT, 'utf-8');

  // Copy only the assets needed by this project
  const assetList = collectProjectAssets(project);
  for (const assetPath of assetList) {
    copyPublicAsset(assetPath, stageDir);
  }

  const zipPath = path.join(exportDir, `g-square-${slug}.zip`);
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

  execSync(
    `powershell -NoProfile -Command "Compress-Archive -Path '${stageDir}\\*' -DestinationPath '${zipPath}' -Force"`,
    { stdio: 'inherit' }
  );

  const sizeMB = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
  console.log(`Created ${zipPath} (${sizeMB} MB)`);
}

// Cleanup temp staging and restore combined dist build
fs.rmSync(tmpBase, { recursive: true, force: true });
console.log('\n=== Restoring standard combined dist build ===');
execSync('npx vite build', { cwd: rootDir, stdio: 'inherit' });
console.log('\nAll standalone ZIP packages created inside LiveExports/!');

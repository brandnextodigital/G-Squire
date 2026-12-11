import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { projectsData } from './src/data/projectsData.js'

const SITE_URL = 'https://grassy-darkgoldenrod-oyster-41.hostingersite.com';

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectProjectGtmHtml(html, gtmId) {
  if (!gtmId) return html;
  const safeId = escapeAttr(gtmId);
  const headScript = `
    <!-- Project Google Tag Manager (${safeId}) -->
    <script async src="https://www.googletagmanager.com/gtm.js?id=${safeId}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>`;
  const bodyNoscript = `\n    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${safeId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;
  return html
    .replace('</head>', `${headScript}\n  </head>`)
    .replace('<body>', `<body>${bodyNoscript}`);
}

function perProjectMetaPlugin() {
  return {
    name: 'per-project-meta-html',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      const standaloneSlug = process.env.VITE_STANDALONE_PROJECT;

      if (standaloneSlug && projectsData[standaloneSlug]) {
        const project = projectsData[standaloneSlug];
        const title = `${project.name} | ${project.approval || 'DTCP Approved'} Plots in ${project.city}`;
        const desc = `${project.heroDesc} Starting from ${project.startingPrice}.`;
        const imagePath = project.assets?.heroBanner || '/projects/artistic-enclave/free/free_hero_villa.jpg';
        const ogTags = `
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeAttr(title)}" />
    <meta property="og:description" content="${escapeAttr(desc)}" />
    <meta property="og:image" content="${escapeAttr(imagePath)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(title)}" />
    <meta name="twitter:description" content="${escapeAttr(desc)}" />
    <meta name="twitter:image" content="${escapeAttr(imagePath)}" />`;

        let customHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escapeAttr(desc)}" />${ogTags}`
          );
        customHtml = injectProjectGtmHtml(customHtml, project.gtmId);

        fs.writeFileSync(indexHtmlPath, customHtml, 'utf-8');
        console.log(`[per-project-meta-html] Updated standalone dist/index.html for ${standaloneSlug}.`);
        return;
      }

      let generatedCount = 0;

      for (const project of Object.values(projectsData)) {
        const slugs = [project.slug];
        if (project.slug === 'blue-hills') {
          slugs.push('blue-hills-classic');
        }

        const title = `${project.name} | ${project.approval || 'DTCP Approved'} Plots in ${project.city}`;
        const desc = `${project.heroDesc} Starting from ${project.startingPrice}.`;
        const imagePath = project.assets?.heroBanner || '/projects/artistic-enclave/free/free_hero_villa.jpg';
        const ogImage = imagePath.startsWith('http') ? imagePath : `${SITE_URL}${imagePath}`;

        const ogTags = `
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeAttr(title)}" />
    <meta property="og:description" content="${escapeAttr(desc)}" />
    <meta property="og:image" content="${escapeAttr(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(title)}" />
    <meta name="twitter:description" content="${escapeAttr(desc)}" />
    <meta name="twitter:image" content="${escapeAttr(ogImage)}" />`;

        for (const s of new Set(slugs)) {
          const pageUrl = `${SITE_URL}/${s}`;
          let customHtml = baseHtml
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
            .replace(
              /<meta name="description" content="[^"]*"\s*\/>/,
              `<meta name="description" content="${escapeAttr(desc)}" />\n    <meta property="og:url" content="${escapeAttr(pageUrl)}" />${ogTags}`
            );
          customHtml = injectProjectGtmHtml(customHtml, project.gtmId);

          const targetDir = path.join(distDir, s);
          fs.mkdirSync(targetDir, { recursive: true });
          fs.writeFileSync(path.join(targetDir, 'index.html'), customHtml, 'utf-8');
          generatedCount++;
        }
      }
      console.log(`[per-project-meta-html] Generated ${generatedCount} route HTML files with custom OG/SEO meta tags.`);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), perProjectMetaPlugin()],
})

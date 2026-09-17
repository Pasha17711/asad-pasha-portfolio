import { mkdir, copyFile, readFile, writeFile, rm } from 'node:fs/promises';
const raw = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
const url = raw ? new URL(raw) : null;
if (url && (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/')) throw new Error('SITE_URL must be an HTTPS origin, without a path or credentials.');
const origin = url?.origin;
await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
let html = await readFile('index.html', 'utf8');
if (origin) {
  html = html.replace('</head>', `<link rel="canonical" href="${origin}/"><meta property="og:url" content="${origin}/"></head>`)
    .replaceAll('content="/assets/social-card.png"', `content="${origin}/assets/social-card.png"`);
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`);
}
await writeFile('dist/index.html', html);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
for (const file of ['styles.css', 'script.js', 'Asad-Pasha-Chaudhry-Resume.pdf', 'assets/favicon.svg', 'assets/social-card.png']) await copyFile(file, `dist/${file}`);
console.log(`Static build complete: dist/${origin ? ` (canonical: ${origin})` : ' — set SITE_URL for canonical and sitemap generation.'}`);

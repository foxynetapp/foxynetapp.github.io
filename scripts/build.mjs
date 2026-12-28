import { mkdir, writeFile } from 'node:fs/promises';
import { documentFor, projectData } from '../src/project.mjs';
import { directory, markdown } from '../src/guides.mjs';
import { page } from '../src/page.mjs';

const baseURL = new URL(process.env.SITE_URL || 'https://foxynetapp.github.io');
if (baseURL.protocol !== 'https:' || baseURL.pathname !== '/' || baseURL.search || baseURL.hash) {
  throw Error('SITE_URL must be an HTTPS origin without a path, query or fragment.');
}
const origin = baseURL.origin;
await mkdir('docs/en', { recursive: true });
const fa = documentFor('fa', origin);
const en = documentFor('en', origin);
for (const doc of [fa, en]) {
  const dir = 'docs' + new URL(doc.url).pathname;
  await writeFile(dir + 'index.html', page(doc));
  await writeFile(dir + 'index.md', markdown(doc));
}
await writeFile('docs/llms.txt', directory(en));
await writeFile('docs/foxy.json', JSON.stringify(projectData(en), null, 2) + '\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['/', '/en/']
  .map(
    (path) => `  <url>
    <loc>${origin}${path}</loc>
    <xhtml:link rel="alternate" hreflang="fa" href="${origin}/"/>
    <xhtml:link rel="alternate" hreflang="en" href="${origin}/en/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/"/>
  </url>`,
  )
  .join('\n')}
</urlset>`;
await writeFile('docs/sitemap.xml', sitemap + '\n');
await writeFile('docs/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log('Built Persian and English pages for ' + origin);

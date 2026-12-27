// Derleme sonrası: dist/ içindeki tüm HTML sayfalarından sitemap.xml üretir.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://orbenio.agency';
const DIST = 'dist';
const SKIP = new Set(['404.html', 'dukkan/index.html', 'shop/index.html', 'tienda/index.html']);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}

const urls = walk(DIST)
  .filter((f) => !/<meta name="robots" content="noindex/.test(readFileSync(f, 'utf8')))
  .map((f) => relative(DIST, f).split('\\').join('/'))
  .filter((f) => !SKIP.has(f) && !/^google[0-9a-f]+\.html$/.test(f) && !f.startsWith('pinterest-'))
  .map((f) => (f === 'index.html' ? '/' : '/' + f.replace(/index\.html$/, '').replace(/\.html$/, '')))
  .sort();

const today = new Date().toISOString().slice(0, 10);
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  '\n</urlset>\n';
writeFileSync(join(DIST, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${urls.length} adres`);

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_DIR = path.resolve(__dirname, '..');

const HOST = 'retrowin.de5.net';
const KEY = 'd84a91f3c62e4b70a51e9c0384f27d6b';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemapPath = path.join(WEBSITE_DIR, 'docs/public/sitemap.xml');
const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(m => m[1].trim())
  .filter(u => u.startsWith(`https://${HOST}/`));

if (urlList.length === 0) {
  console.log('No canonical URLs found in sitemap.xml; skipping IndexNow ping.');
  process.exit(0);
}

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });
  console.log(`IndexNow notified (${urlList.length} URLs): HTTP ${res.status}`);
} catch (err) {
  console.warn('IndexNow ping warning (non-fatal):', err instanceof Error ? err.message : String(err));
}

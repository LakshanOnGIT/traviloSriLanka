// Tells Bing, Yandex and other IndexNow search engines that pages changed, so new guides are
// crawled within minutes. Bing's index also feeds ChatGPT search and Copilot.
// Run after each deploy:  node scripts/indexnow.mjs
// The key file public/5d25492ad791696ec20b6e15779ca5ae.txt must be live on the site first.
import { readFileSync } from 'node:fs';

const HOST = 'www.travilosrilanka.com';
const KEY = '5d25492ad791696ec20b6e15779ca5ae';

const xml = readFileSync(new URL('../public/sitemap-0.xml', import.meta.url), 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: sent ${urlList.length} URLs, status ${res.status}`);

// Checks every built page against Bing Webmaster Tools' SEO rules, so its "SEO/GEO issues" stay at zero:
// a title of at most 70 characters, a meta description of 25 to 160, and alt text on every image.
// Run after `npm run build`:  node scripts/seo-check.mjs   (exits 1 when a page breaks a rule)
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('../.next/server/app/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

let problems = 0;
let pages = 0;
for (const file of htmlFiles(ROOT)) {
  const html = readFileSync(file, 'utf8');
  // 404 pages (including /de/privacy and other English-only pages in another language) are not indexed.
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  pages++;
  const title = decode(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? '');
  const desc = decode(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '');
  const noAlt = (html.match(/<img\b[^>]*>/g) ?? []).filter((img) => !/\balt="[^"]+"/.test(img)).length;
  const issues = [];
  // Pages are built under /en, /de, /ru, /fr, /pl: the <html lang> must match the folder.
  const folder = relative(ROOT, file).replace(/\\/g, '/').split('/')[0].replace(/\.html$/, '');
  const lang = /<html[^>]*\blang="([^"]+)"/.exec(html)?.[1];
  if (/^(en|de|ru|fr|pl)$/.test(folder) && lang !== folder) issues.push(`<html lang="${lang}"> on a ${folder} page`);
  if (title.length > 70) issues.push(`title is ${title.length} characters (max 70): ${title}`);
  if (desc.length < 25 || desc.length > 160) issues.push(`description is ${desc.length} characters (25 to 160)`);
  if (noAlt) issues.push(`${noAlt} image(s) without alt text`);
  if (issues.length) {
    problems += issues.length;
    console.log(`${relative(ROOT, file)}\n  - ${issues.join('\n  - ')}`);
  }
}
console.log(problems ? `\n${problems} problem(s) on ${pages} pages.` : `All ${pages} pages pass.`);
process.exit(problems ? 1 : 0);

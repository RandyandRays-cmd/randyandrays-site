// Checks the built site in web/dist. No dependencies: run `node web/check.mjs`
// after `node web/build.mjs`. It exits with an error if anything is wrong, so a
// pull request shows a red mark instead of publishing a broken page.
//
//   1. Every link and image on every page points to something that exists.
//   2. No image is larger than 400 KB.
//   3. Every page has the basic HTML a browser and Google expect.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { REDIRECTS } from './src/site.mjs';

const dist = join(dirname(fileURLToPath(import.meta.url)), 'dist');
const MAX_IMAGE_KB = 400;
const problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
if (!existsSync(dist)) { console.error('web/dist is missing. Run `node web/build.mjs` first.'); process.exit(1); }
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));

// Paths the backend or the host answers, so there is no file for them in dist.
const redirected = new Set((REDIRECTS || []).map((r) => r.from || r.source || r[0]).filter(Boolean));
const served = (p) => p.startsWith('/api/') || p.startsWith('/__/') || redirected.has(p);

// A site path resolves the way Firebase Hosting serves it (clean URLs).
function resolves(path) {
  const p = decodeURIComponent(path);
  const base = join(dist, p);
  return [base, `${base}.html`, join(base, 'index.html')].some((f) => existsSync(f) && statSync(f).isFile());
}

// 1 and 3: links, images and basic HTML, page by page.
for (const file of pages) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  const isAdmin = name.startsWith('admin');

  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const url = m[1];
    if (!url) { bad(name, 'an empty link or image address'); continue; }
    if (/^(https?:|mailto:|tel:|sms:|data:|#)/.test(url)) continue;
    if (!url.startsWith('/')) { bad(name, `"${url}" should start with / so it works from every page`); continue; }
    const path = url.split('#')[0].split('?')[0];
    if (path === '/' || served(path)) continue;
    if (!resolves(path)) bad(name, `broken link or missing file: ${url}`);
  }

  if (!/^\s*<!doctype html>/i.test(html)) bad(name, 'missing <!doctype html> at the top');
  if (!/<html[^>]*\slang="[a-z-]+"/i.test(html)) bad(name, 'missing the page language (<html lang="en">)');
  if ((html.match(/<title>[^<]+<\/title>/g) || []).length !== 1) bad(name, 'needs exactly one <title>');
  if (!/<meta name="viewport"/.test(html)) bad(name, 'missing the mobile viewport tag');
  for (const img of html.match(/<img\b[^>]*>/g) || []) if (!/\salt="/.test(img)) bad(name, `image without a description (alt): ${img.slice(0, 80)}`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) bad(name, `the id "${id}" is used more than once`);
  if (!isAdmin) {
    const h1 = (html.match(/<h1\b/g) || []).length;
    if (h1 !== 1) bad(name, `needs exactly one main heading (h1), found ${h1}`);
    if (!/<meta name="description" content="[^"]+"/.test(html)) bad(name, 'missing the description Google shows in search results');
  }
}

// 2: image size.
for (const file of files.filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))) {
  const kb = Math.round(statSync(file).size / 1024);
  if (kb > MAX_IMAGE_KB) bad(relative(dist, file), `image is ${kb} KB, the limit is ${MAX_IMAGE_KB} KB. Shrink it before adding it.`);
}

if (problems.length) {
  console.error(`Site check failed with ${problems.length} problem${problems.length === 1 ? '' : 's'}:\n`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`Site check passed: ${pages.length} pages, links, images under ${MAX_IMAGE_KB} KB and basic HTML are all good.`);

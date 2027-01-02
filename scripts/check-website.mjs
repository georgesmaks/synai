import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const websiteDir = path.join(root, 'website');
const failures = [];
let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) {
    failures.push(message);
  }
}

function readText(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

function exists(relPath) {
  return fs.existsSync(path.join(root, relPath));
}

// 1. Required files
const requiredFiles = [
  'wrangler.jsonc',
  'brand/tokens.css',
  'website/index.html',
  'website/404.html',
  'website/styles.css',
  'website/tokens.css',
  'website/robots.txt',
  'website/sitemap.xml',
  'website/assets/Syn_logo.png',
  'website/assets/syn-mark.svg',
];
for (const file of requiredFiles) {
  check(exists(file), `Missing required file: ${file}`);
}

if (failures.length > 0) {
  console.error('FAIL:', failures.join('\nFAIL: '));
  process.exit(1);
}

// 2. Wrangler config (Cloudflare Workers Static Assets)
const wranglerRaw = readText('wrangler.jsonc')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '');
let wrangler;
try {
  wrangler = JSON.parse(wranglerRaw);
  check(true, 'wrangler.jsonc parses as valid JSON');
} catch (err) {
  check(false, `wrangler.jsonc parse error: ${err.message}`);
}
if (wrangler) {
  check(typeof wrangler.name === 'string' && wrangler.name.length > 0, 'wrangler.jsonc must define name');
  check(/^\d{4}-\d{2}-\d{2}$/.test(wrangler.compatibility_date || ''), 'wrangler.jsonc compatibility_date must be YYYY-MM-DD');
  check(wrangler.assets?.directory === './website', 'wrangler.jsonc assets.directory must be "./website"');
  check(wrangler.assets?.not_found_handling === '404-page', 'wrangler.jsonc assets.not_found_handling must be "404-page"');
}

// 3. Index HTML checks (SEO, a11y, links, images, JSON-LD)
const indexHtml = readText('website/index.html');
check(/^<!doctype html>/i.test(indexHtml.trimStart()), 'index.html must start with <!doctype html>');
check(/<html\s+lang="en">/i.test(indexHtml), 'index.html must declare lang="en"');
check(/<meta\s+charset="utf-8">/i.test(indexHtml), 'index.html must declare UTF-8 charset');
check(/<meta\s+name="viewport"\s+content="[^"]*width=device-width/i.test(indexHtml), 'index.html must include responsive viewport meta');
check(/<title>[^<]+<\/title>/i.test(indexHtml), 'index.html must have a non-empty <title>');
check(/<meta\s+name="description"\s+content="[^"]+"/i.test(indexHtml), 'index.html must have meta description');
check(/<link\s+rel="canonical"\s+href="https:\/\/synai\.loc\.cc\/"/i.test(indexHtml), 'index.html canonical must point to https://synai.loc.cc/');

const requiredMeta = [
  'og:type',
  'og:site_name',
  'og:title',
  'og:description',
  'og:url',
  'og:image',
  'og:image:alt',
  'twitter:card',
  'twitter:title',
  'twitter:description',
  'twitter:image',
  'twitter:image:alt',
];
for (const meta of requiredMeta) {
  const re = new RegExp(`<meta\\s+(?:property|name)="${meta}"\\s+content="[^"]+"`, 'i');
  check(re.test(indexHtml), `index.html missing meta tag: ${meta}`);
}

// JSON-LD check
const jsonLdMatch = indexHtml.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
check(Boolean(jsonLdMatch), 'index.html must contain Organization JSON-LD');
if (jsonLdMatch) {
  try {
    const ld = JSON.parse(jsonLdMatch[1]);
    check(ld['@context'] === 'https://schema.org', 'JSON-LD @context must be https://schema.org');
    check(ld['@type'] === 'Organization', 'JSON-LD @type must be Organization');
    check(ld.url === 'https://synai.loc.cc/', 'JSON-LD url must be https://synai.loc.cc/');
  } catch (err) {
    check(false, `index.html JSON-LD parse error: ${err.message}`);
  }
}

// Landmarks & accessibility
check(/<a[^>]+class="skip-link"[^>]+href="#main"/i.test(indexHtml), 'index.html must include skip link to #main');
check(/<main\s+id="main">/i.test(indexHtml), 'index.html must include <main id="main">');
const h1Count = (indexHtml.match(/<h1[\s>]/gi) || []).length;
check(h1Count === 1, `index.html must have exactly one <h1>, found ${h1Count}`);

// Duplicate ID check
const ids = [...indexHtml.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const idSet = new Set();
const duplicateIds = new Set();
for (const id of ids) {
  if (idSet.has(id)) duplicateIds.add(id);
  idSet.add(id);
}
check(duplicateIds.size === 0, `index.html has duplicate ids: ${[...duplicateIds].join(', ')}`);

// Image checks
const imgs = [...indexHtml.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
check(imgs.length > 0, 'index.html should contain image tags');
for (const img of imgs) {
  check(/\balt="[^"]+"/i.test(img), `Image missing non-empty alt: ${img}`);
  check(/\bwidth="\d+"/i.test(img), `Image missing width: ${img}`);
  check(/\bheight="\d+"/i.test(img), `Image missing height: ${img}`);
}

// Logo PNG dimensions vs favicon sizes
const pngBuf = fs.readFileSync(path.join(websiteDir, 'assets/Syn_logo.png'));
const pngWidth = pngBuf.readUInt32BE(16);
const pngHeight = pngBuf.readUInt32BE(20);
const iconSizesMatch = indexHtml.match(/<link[^>]+rel="icon"[^>]+sizes="(\d+)x(\d+)"/i);
if (iconSizesMatch) {
  check(
    Number(iconSizesMatch[1]) === pngWidth && Number(iconSizesMatch[2]) === pngHeight,
    `Favicon sizes (${iconSizesMatch[1]}x${iconSizesMatch[2]}) do not match Syn_logo.png (${pngWidth}x${pngHeight})`
  );
}

// Internal href/src checks
const refs = [...indexHtml.matchAll(/\b(?:href|src)="([^"]+)"/gi)].map((m) => m[1]);
for (const ref of refs) {
  if (ref.startsWith('#')) {
    const targetId = ref.slice(1);
    check(idSet.has(targetId), `Broken hash link in index.html: ${ref}`);
  } else if (ref.startsWith('/') && !ref.startsWith('//')) {
    const clean = ref.split(/[?#]/)[0];
    const targetPath = path.join(websiteDir, clean.replace(/^\/+/, ''));
    check(fs.existsSync(targetPath), `Broken root-relative reference in index.html: ${ref}`);
  }
}

// 4. 404.html checks
const notFoundHtml = readText('website/404.html');
check(/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(notFoundHtml), '404.html must include noindex robots meta');
check(/href="\/"/i.test(notFoundHtml), '404.html must link back to "/"');
for (const ref of [...notFoundHtml.matchAll(/\b(?:href|src)="(\/[^"]+)"/gi)].map((m) => m[1])) {
  const targetPath = ref === '/' ? path.join(websiteDir, 'index.html') : path.join(websiteDir, ref.slice(1));
  check(fs.existsSync(targetPath), `Broken reference in 404.html: ${ref}`);
}

// 5. robots.txt and sitemap.xml checks
const robotsTxt = readText('website/robots.txt');
check(/Sitemap:\s*https:\/\/synai\.loc\.cc\/sitemap\.xml/i.test(robotsTxt), 'robots.txt must declare sitemap URL');
const sitemapXml = readText('website/sitemap.xml');
check(/<loc>https:\/\/synai\.loc\.cc\/<\/loc>/i.test(sitemapXml), 'sitemap.xml must include root canonical URL');

// 6. Token drift check (brand/tokens.css vs website/tokens.css color tokens)
function parseColorTokens(css) {
  const map = new Map();
  for (const m of css.matchAll(/(--syn-[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*;/g)) {
    map.set(m[1], m[2].toUpperCase());
  }
  return map;
}
const brandColors = parseColorTokens(readText('brand/tokens.css'));
const websiteColors = parseColorTokens(readText('website/tokens.css'));
check(brandColors.size > 0, 'brand/tokens.css must define --syn-* color tokens');
for (const [token, hex] of brandColors.entries()) {
  check(
    websiteColors.get(token) === hex,
    `Token drift for ${token}: brand=${hex}, website=${websiteColors.get(token) || 'MISSING'}`
  );
}

// 7. Reduced motion checks
check(/prefers-reduced-motion\s*:\s*reduce/i.test(readText('website/tokens.css')), 'website/tokens.css must respect prefers-reduced-motion');
check(/prefers-reduced-motion\s*:\s*reduce/i.test(readText('website/styles.css')), 'website/styles.css must respect prefers-reduced-motion');

// 8. Secret & duplicate analytics scan
const textFiles = ['website/index.html', 'website/404.html', 'website/styles.css', 'website/tokens.css', 'website/robots.txt', 'website/sitemap.xml'];
const secretPatterns = [
  /ghp_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /AIza[0-9A-Za-z_-]{30,}/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
];
let gtagCount = 0;
for (const file of textFiles) {
  const content = readText(file);
  for (const pattern of secretPatterns) {
    check(!pattern.test(content), `Potential secret detected in ${file}`);
  }
  gtagCount += (content.match(/gtag\s*\(/gi) || []).length;
}
check(gtagCount <= 1, `Duplicate analytics tags detected (gtag count: ${gtagCount})`);

if (failures.length > 0) {
  console.error(`Website QA FAILED (${failures.length} failure(s) out of ${checks} checks):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(`Website QA PASSED (${checks}/${checks} checks).`);
console.log(`Syn_logo.png: ${pngWidth}x${pngHeight} (${pngBuf.length} bytes)`);
console.log(`Synced color tokens verified: ${brandColors.size}`);

// Run from any folder: node path/to/web/scripts/get-images.mjs
// Saves random Wikimedia Commons photos (Wikipedia's media library) and their credits.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';

// Each picture has several searches, tried in order.
const wanted = {
  'r1-1': ['concrete slab pouring', 'concrete pour'], 'r1-2': ['concrete slump test', 'concrete testing'],
  'r2-1': ['Category:Bulldozers', 'bulldozer'],
  'r2-2': ['Category:Road rollers', 'road roller'],
  'r3-1': ['rebar foundation', 'rebar'], 'r4-1': ['construction site drainage', 'drainage ditch'],
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const headers = { 'User-Agent': 'report-dash-sample/1.0 (local development)' };

const used = new Set();
const out = new URL('../public/images/', import.meta.url); // always web/public/images

/** Searches Commons and reports API errors instead of hiding them. */
async function search(query) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', prop: 'imageinfo',
    // "Category:..." lists that category's files; anything else is a text search.
    ...(query.startsWith('Category:')
      ? { generator: 'categorymembers', gcmtitle: query, gcmtype: 'file', gcmlimit: '50' }
      : { generator: 'search', gsrnamespace: '6', gsrlimit: '20', gsrsearch: `${query} filetype:bitmap` }),
    iiprop: 'url|mime|extmetadata', iiurlwidth: '960',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers });
  const body = await res.text();
  let data;
  try { data = JSON.parse(body); } catch { /* not JSON: handled below */ }
  if (!res.ok || !data || data.error) {
    throw new Error(`HTTP ${res.status}: ${data?.error?.info ?? body.slice(0, 200)}`);
  }
  return Object.values(data.query?.pages ?? {})
    .filter(p => p.imageinfo?.[0].mime === 'image/jpeg' && !used.has(p.title));
}
await mkdir(out, { recursive: true });
// Keep the credits of pictures downloaded earlier.
let credits = [];
try { credits = JSON.parse(await readFile(new URL('credits.json', out), 'utf8')); } catch { /* first run */ }

for (const [file, queries] of Object.entries(wanted)) {
  const target = new URL(`${file}.jpg`, out);
  if (await access(target).then(() => true, () => false)) continue; // already there
  try {
    let pages = [];
    for (const query of queries) {
      await sleep(2000); // go gently to avoid rate limits
      // A failed query moves on to the next one.
      pages = await search(query).catch(e => (console.warn(`${query}: ${e.message}`), []));
      if (pages.length) break;
    }
    const pick = pages[Math.floor(Math.random() * pages.length)];
    if (!pick) throw new Error('no results');
    const info = pick.imageinfo[0];
    const img = await fetch(info.thumburl, { headers });
    if (!img.ok) throw new Error(`HTTP ${img.status}`);
    await writeFile(target, Buffer.from(await img.arrayBuffer()));
    used.add(pick.title);
    credits = credits.filter(c => c.file !== file);
    credits.push({ file, source: info.descriptionurl,
      author: info.extmetadata?.Artist?.value, license: info.extmetadata?.LicenseShortName?.value });
    console.log(`saved ${file}.jpg: ${pick.title}`);
  } catch (e) {
    console.error(`skipped ${file}: ${e.message}`);
  }
}
await writeFile(new URL('credits.json', out), JSON.stringify(credits, null, 2));

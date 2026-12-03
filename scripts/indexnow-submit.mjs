// Submits new and changed URLs to IndexNow (Bing, Yandex, Seznam, Naver…) so they are crawled within hours. Bing's
// index also feeds DuckDuckGo, Yahoo, Ecosia and Copilot.
//
//   npm run indexnow -- /path/ /other-path/   submit only these paths (after a weekly snippet fix, for example)
//   node scripts/indexnow-submit.mjs --postbuild
//                                             last step of `npm run build`: on a Vercel production build, submit
//                                             only the URLs in dist/sitemap.xml that are new or whose lastmod
//                                             differs from the live sitemap; anywhere else do nothing. Never fails
//                                             the build.
//   npm run indexnow -- --urls-file <f>       submit the paths/URLs listed in f, one per line (e.g. the removed URLs
//                                             in docs/indexnow-removed-2026-12-03.txt)
//
// Dead links (Dec 3, 2026): Bing Webmaster asked to "Notify IndexNow of dead links". A postbuild run also submits the
// URLs the live sitemap has but the new build dropped (deleted or redirected pages): they 308/404 now, are never in the
// sitemap again, and Bing keeps recrawling them until told.
//
// IndexNow verifies ownership by fetching https://<host>/<key>.txt, which lives in /public.
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://www.besthometheaterreview.com').replace(/\/$/, '');
const KEY = process.env.INDEXNOW_KEY || '02e52e4ff57642149b896959813aefcc';
const host = new URL(SITE_URL).host;
const postbuild = process.argv.includes('--postbuild');
const DIST = path.resolve(import.meta.dirname, '..', 'dist');

if (postbuild && process.env.VERCEL_ENV !== 'production' && !process.argv.includes('--dry-run')) {
  console.log(`IndexNow: skipped (not a Vercel production build; VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'})`);
  process.exit(0);
}
const fail = (msg) => {
  console.error(msg);
  // A failed ping must never block a deploy; Bing still recrawls from the sitemap.
  process.exit(postbuild ? 0 : 1);
};

// Bing Playbook (28 Nov 2026): "IndexNow on every deploy with only the changed URLs. No daily-quota bulk URL
// submission." So a build submits only the URLs that are new, or whose <lastmod> changed, compared with the sitemap
// that is live right now (the previous deploy). Manual runs take explicit paths.
const entries = (xml) => new Map([...xml.matchAll(/<url>[\s\S]*?<loc>([^<]+)<\/loc>(?:[\s\S]*?<lastmod>([^<]+)<\/lastmod>)?[\s\S]*?<\/url>/g)].map((m) => [m[1], m[2] ?? '']));
const paths = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--urls-file');
let urlList = [];
try {
  if (postbuild) {
    const built = entries(fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8'));
    let live = null;
    try {
      const res = await fetch(`${SITE_URL}/sitemap.xml`);
      if (res.ok) live = entries(await res.text());
    } catch {}
    if (live && live.size) {
      urlList = [...built].filter(([u, lm]) => live.get(u) !== lm).map(([u]) => u);
      const removed = [...live.keys()].filter((u) => !built.has(u));
      console.log(`IndexNow: ${urlList.length} of ${built.size} URLs are new or changed since the live sitemap, ${removed.length} removed`);
      urlList.push(...removed);
    } else {
      // Live sitemap unreachable: fall back to pages whose lastmod is today or yesterday (UTC).
      const since = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      urlList = [...built].filter(([, lm]) => lm && lm.slice(0, 10) >= since).map(([u]) => u);
      console.log(`IndexNow: live sitemap unreachable; ${urlList.length} URLs with lastmod since ${since}`);
    }
  } else if (process.argv.includes('--urls-file')) {
    const file = process.argv[process.argv.indexOf('--urls-file') + 1];
    urlList = fs.readFileSync(file, 'utf8').split('\n').map((l) => l.trim().replace(SITE_URL, '')).filter((p) => p.startsWith('/')).map((p) => `${SITE_URL}${p}`);
    console.log(`IndexNow: ${urlList.length} URLs from ${file}`);
  } else {
    if (!paths.length) fail('IndexNow: pass the changed paths, e.g. npm run indexnow -- /best-sound-bars-for-tv/ /gear/hisense-u7sg/ (no bulk submission).');
    urlList = paths.map((p) => (p.startsWith('http') ? p : `${SITE_URL}${p.startsWith('/') ? '' : '/'}${p}`));
  }
} catch (e) {
  fail(`IndexNow: could not read the sitemaps (${e.message})`);
}
urlList = [...new Set(urlList)].slice(0, 10000);
if (!urlList.length) { console.log('IndexNow: nothing changed, nothing to submit'); process.exit(0); }
if (process.argv.includes('--dry-run')) { console.log(urlList.join('\n')); process.exit(0); }

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow: ${res.status} ${res.statusText} — submitted ${urlList.length} URLs`);
  if (!res.ok) fail(await res.text().catch(() => ''));
} catch (e) {
  fail(`IndexNow: request failed (${e.message})`);
}

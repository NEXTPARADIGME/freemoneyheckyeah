// Tells search engines and Bluesky about an update, once it is live. Run by .github/workflows/update-feed.yml.
// Usage: node tools/announce.mjs <file listing the changed files, one per line>
// Bluesky needs the repository secrets BSKY_HANDLE and BSKY_APP_PASSWORD. Without them that part is skipped.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const SITE = 'https://freemoneyheckyeah.net';
// IndexNow keys are public by design: the same text is served at /<key>.txt to prove who owns the site.
const INDEXNOW_KEY = 'ebf33e25ce2192d51be567d7b5fd193a';
const PDS = process.env.BSKY_PDS || 'https://bsky.social';

/** Addresses of the pages among the changed files. */
export function changedUrls(files) {
  return files.map((f) => f.trim()).filter((f) => /^([a-z0-9-]+\/)?index\.html$/.test(f))
    .map((f) => `${SITE}/${f.replace(/index\.html$/, '')}`);
}

/** Text of the Bluesky post for one update: 300 characters at most. */
export function postText(update) {
  const list = (names, room) => {
    for (let n = names.length; n > 0; n--) {
      const more = names.length - n;
      const s = names.slice(0, n).join(', ') + (more ? ` and ${more} more` : '');
      if (s.length <= room) return s;
    }
    return `${names.length} sites`;
  };
  const parts = [];
  if (update.added.length) parts.push(`New in the directory: ${list(update.added.map((x) => x.name), 150)}.`);
  if (update.removed.length) parts.push(`Removed: ${list(update.removed.map((x) => x.name), 80)}.`);
  return parts.join('\n\n');
}

async function api(method, body, token, query = '') {
  const res = await fetch(`${PDS}/xrpc/${method}${query}`, {
    method: body ? 'POST' : 'GET',
    headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw Object.assign(new Error(`${method}: ${res.status} ${(await res.text()).slice(0, 200)}`), { status: res.status });
  return res.json();
}

/** Posts the newest update once. Returns what happened, in words. */
export async function bluesky(feed, { handle, password, now = new Date() }) {
  if (!handle || !password) return 'Bluesky: not set up, skipped.';
  const update = feed.updates[0];
  if (!update || now - new Date(update.date) > 3 * 864e5) return 'Bluesky: nothing recent to post.';
  const { accessJwt: jwt, did } = await api('com.atproto.server.createSession', { identifier: handle, password });

  // Bluesky asks automated accounts to carry the "bot" label on their profile.
  const where = `?repo=${did}&collection=app.bsky.actor.profile&rkey=self`;
  let profile = null;
  try { profile = await api('com.atproto.repo.getRecord', null, jwt, where); } catch (e) { if (e.status !== 400 && e.status !== 404) throw e; }
  const values = profile?.value?.labels?.values || [];
  if (!values.some((v) => v.val === 'bot')) {
    await api('com.atproto.repo.putRecord', {
      repo: did, collection: 'app.bsky.actor.profile', rkey: 'self', swapRecord: profile?.cid ?? null,
      record: { $type: 'app.bsky.actor.profile', ...profile?.value, labels: { $type: 'com.atproto.label.defs#selfLabels', values: [...values, { val: 'bot' }] } },
    }, jwt);
  }

  // The posts themselves are the memory: one post per day of updates, even if the job runs again.
  const uri = `${SITE}/whats-new/?from=bluesky&day=${update.date}`;
  const { records } = await api('com.atproto.repo.listRecords', null, jwt, `?repo=${did}&collection=app.bsky.feed.post&limit=50`);
  if (records.some((r) => r.value.embed?.external?.uri === uri)) return `Bluesky: ${update.date} is already posted.`;
  await api('com.atproto.repo.createRecord', {
    repo: did, collection: 'app.bsky.feed.post',
    record: {
      $type: 'app.bsky.feed.post', text: postText(update), createdAt: now.toISOString(), langs: ['en'],
      embed: { $type: 'app.bsky.embed.external', external: { uri, title: "What's new on FreeMoneyHeckYeah", description: 'A free index of legit ways to earn money, save money and get things for free. No scams.' } },
    },
  }, jwt);
  return `Bluesky: posted ${update.date}.`;
}

async function indexNow(urls) {
  if (!urls.length) return 'IndexNow: no page changed.';
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'freemoneyheckyeah.net', key: INDEXNOW_KEY, urlList: urls }),
  });
  if (!res.ok) throw new Error(`IndexNow: ${res.status} ${(await res.text()).slice(0, 200)}`);
  return `IndexNow: ${urls.length} pages sent (${res.status}).`;
}

async function waitUntilLive() {
  const want = fs.readFileSync('sitemap.xml', 'utf8'), news = fs.readFileSync('feed.xml', 'utf8');
  for (let i = 0; i < 30; i++) {
    const get = (f) => fetch(`${SITE}/${f}?t=${Date.now()}`).then((r) => (r.ok ? r.text() : ''), () => '');
    if (await get('sitemap.xml') === want && await get('feed.xml') === news) return;
    await new Promise((r) => setTimeout(r, 20000));
  }
  throw new Error('The new version is still not live after 10 minutes: nothing announced.');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = fs.readFileSync(process.argv[2], 'utf8').split('\n');
  const feed = JSON.parse(fs.readFileSync('feed/changes.json', 'utf8'));
  await waitUntilLive();
  let failed = false;
  for (const job of [() => indexNow(changedUrls(files)), () => bluesky(feed, { handle: process.env.BSKY_HANDLE, password: process.env.BSKY_APP_PASSWORD })]) {
    try { console.log(await job()); } catch (e) { failed = true; console.error(e.message); }
  }
  if (failed) process.exitCode = 1;
}

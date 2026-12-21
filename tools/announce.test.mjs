// Run with: node --test tools/announce.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const update = (date, added = ['A'], removed = []) => ({ date, added: added.map((name) => ({ name })), removed: removed.map((name) => ({ name })) });

// A small stand-in for Bluesky that keeps records in memory.
const posts = []; let profile = null, down = false;
const server = http.createServer(async (req, res) => {
  let body = ''; for await (const c of req) body += c;
  const send = (code, o) => { res.writeHead(code); res.end(JSON.stringify(o)); };
  const m = req.url.match(/xrpc\/([\w.]+)/)[1];
  if (down) return send(500, {});
  if (m.endsWith('createSession')) return send(200, { accessJwt: 'j', did: 'did:x' });
  if (m.endsWith('getRecord')) return profile ? send(200, profile) : send(400, { error: 'RecordNotFound' });
  if (m.endsWith('putRecord')) { profile = { cid: 'c', value: JSON.parse(body).record }; return send(200, {}); }
  if (m.endsWith('listRecords')) return send(200, { records: posts.map((value) => ({ value })) });
  if (m.endsWith('createRecord')) { posts.push(JSON.parse(body).record); return send(200, {}); }
});
await new Promise((r) => server.listen(0, r));
process.env.BSKY_PDS = `http://127.0.0.1:${server.address().port}`;
const { bluesky, changedUrls, postText } = await import('./announce.mjs');
test.after(() => server.close());

const now = new Date('2026-12-21T07:00:00Z'), login = { handle: 'h', password: 'p', now };

test('posts an update once, and labels the account as a bot without losing its profile', async () => {
  profile = { cid: 'c', value: { displayName: 'FMHY' } };
  const feed = { updates: [update('2026-12-21')] };
  assert.match(await bluesky(feed, login), /posted/);
  assert.match(await bluesky(feed, login), /already posted/);
  assert.equal(posts.length, 1);
  assert.equal(profile.value.displayName, 'FMHY');
  assert.equal(profile.value.labels.values[0].val, 'bot');
});
test('labels an account that has no profile yet', async () => {
  profile = null;
  await bluesky({ updates: [update('2026-12-20')] }, login);
  assert.equal(profile.value.labels.values[0].val, 'bot');
});
test('stays silent without a login or without recent news', async () => {
  const n = posts.length;
  assert.match(await bluesky({ updates: [update('2026-12-21')] }, { now }), /not set up/);
  assert.match(await bluesky({ updates: [update('2026-12-01')] }, login), /nothing recent/);
  assert.equal(posts.length, n);
});
test('reports an outage instead of posting', async () => {
  down = true;
  await assert.rejects(bluesky({ updates: [update('2026-12-19')] }, login), /500/);
  down = false;
});
test('a post never passes 300 characters', () => {
  const many = Array.from({ length: 40 }, (_, i) => `Some long site name ${i}`);
  const t = postText(update('2026-12-21', many, many));
  assert.ok(t.length <= 300, String(t.length));
  assert.match(t, /and \d+ more/);
});
test('only pages are sent to search engines', () => {
  assert.deepEqual(changedUrls(['index.html', 'canada/index.html', 'data.js', 'reddit-bot/src/index.html', '']),
    ['https://freemoneyheckyeah.net/', 'https://freemoneyheckyeah.net/canada/']);
});

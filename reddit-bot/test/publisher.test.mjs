import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './load.mjs';

const { publishPending, MIN_GAP_MS } = await load('src/publisher.ts');

const START = Date.parse('2026-12-21T20:00:00Z');
const WELCOME = 'Welcome to r/freemoneyheckyeah: start here';

const update = (day, name) => ({
  id: `2026-12-${day}T06-52-50-688Z`, date: `2026-12-${day}`, removed: [],
  added: [{ name, url: `https://${name}.example`, desc: 'd', regions: 'WW', star: false, page: 'P', section: 'S', link: 'https://freemoneyheckyeah.net/p/' }],
});
const feed = { updates: [update(18, 'c'), update(17, 'b'), update(16, 'a')] };

let posts, store, refuse;

const reddit = {
  getNewPosts: () => ({ all: async () => [...posts] }),
  getPostById: async (id) => posts.find((p) => p.id === id) ?? Promise.reject(new Error(`no post ${id}`)),
  submitPost: async ({ title }) => {
    if (refuse?.(title)) throw new Error('refused by Reddit');
    posts.unshift(post(title));
    return posts[0];
  },
};
function post(title, stickied = false) {
  const p = { id: `t3_${posts.length}`, title, permalink: `/r/x/${posts.length}`, removed: false, spam: false, stickied, pins: 0, edits: [], sticky: async () => { p.pins++; }, edit: async ({ text }) => { p.edits.push(text); } };
  return p;
}
const redis = {
  get: async (k) => store.get(k),
  mGet: async (keys) => keys.map((k) => store.get(k) ?? null),
  set: async (k, v, o) => { if (!o?.nx || !store.has(k)) store.set(k, v); },
  incrBy: async (k, n) => { store.set(k, String(Number(store.get(k) ?? 0) + n)); return Number(store.get(k)); },
  del: async (...keys) => { for (const k of keys) store.delete(k); },
};
const publish = (now = START, f = feed) => publishPending({ feed: f, reddit, redis, subredditName: 'x', now });
const titles = () => posts.map((p) => p.title).reverse();

beforeEach(() => { posts = []; store = new Map(); refuse = undefined; });

test('the first run pins the welcome post and posts the newest update', async () => {
  assert.equal((await publish()).length, 2);
  assert.deepEqual(titles(), [WELCOME, 'New: c (2026-12-18)']);
  assert.equal(posts.at(-1).pins, 1);
});

test('older updates follow, one every 3 hours, then nothing more', async () => {
  await publish();
  assert.deepEqual(await publish(START + MIN_GAP_MS - 1), []);
  for (let i = 1; i <= 5; i++) await publish(START + i * MIN_GAP_MS);
  assert.deepEqual(titles().slice(1), ['New: c (2026-12-18)', 'New: a (2026-12-16)', 'New: b (2026-12-17)']);
});

test('a fresh update does not wait behind the older ones', async () => {
  await publish();
  await publish(START + 60_000, { updates: [update(19, 'd'), ...feed.updates] });
  assert.equal(titles().at(-1), 'New: d (2026-12-19)');
});

test('posts published by hand are not repeated', async () => {
  posts = [post('New:  C (2026-12-18) '), post('New: a (2026-12-16)'), post(WELCOME)];
  await publish();
  assert.deepEqual(titles().slice(3), ['New: b (2026-12-17)']);
});

test('a welcome post published by hand is pinned once, unless it already is', async () => {
  posts = [post(WELCOME)];
  const welcome = posts[0];
  await publish();
  await publish(START + MIN_GAP_MS);
  assert.equal(welcome.pins, 1);
  posts = [post(WELCOME, true)];
  store.clear();
  const pinned = posts[0];
  await publish();
  assert.equal(pinned.pins, 0);
});

test('a deleted welcome post is not published again', async () => {
  await publish();
  posts = [];
  await publish(START + MIN_GAP_MS);
  assert.deepEqual(titles(), ['New: a (2026-12-16)']);
});

test('two runs at the same time post once', async () => {
  const [one, two] = await Promise.all([publish(), publish()]);
  assert.equal(one.length + two.length, 2);
  assert.equal(posts.length, 2);
});

test('an update refused 3 times is skipped', async () => {
  refuse = (title) => title.includes('New: c ');
  for (let i = 0; i < 3; i++) await assert.rejects(publish(START + i), /refused by Reddit/);
  await publish(START + 3);
  assert.deepEqual(titles(), [WELCOME, 'New: a (2026-12-16)']);
});

test('a post is rewritten once when its text changes, and never without a reason', async () => {
  await publish();
  await publish(START + 1);
  assert.deepEqual(posts[0].edits, []);
  store.set(`text:${feed.updates[0].id}`, 'the old layout');
  await publish(START + 2);
  await publish(START + 3);
  assert.equal(posts[0].edits.length, 1);
  assert.match(posts[0].edits[0], /^## Added to /);
});

test('a deleted post is not rewritten and stops nothing', async () => {
  await publish();
  posts = [];
  store.delete(`text:${feed.updates[0].id}`);
  await publish(START + MIN_GAP_MS);
  assert.deepEqual(titles(), ['New: a (2026-12-16)']);
});

test('a failure releases the lock', async () => {
  refuse = () => true;
  await assert.rejects(publish());
  assert.equal(store.has('lock'), false);
});

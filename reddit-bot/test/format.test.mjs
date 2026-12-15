import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const out = await build({ entryPoints: ['src/format.ts'], bundle: true, format: 'esm', write: false, platform: 'node' });
const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));

const update = {
  id: 'x', date: '2026-12-16',
  added: [
    { name: 'Prolific', url: 'https://www.prolific.com', desc: 'Research studies.', regions: 'WW', star: true, page: 'Surveys', section: 'Survey panels', link: 'https://freemoneyheckyeah.net/#surveys' },
    { name: 'A', url: 'https://a.example', desc: 'a', regions: 'US UK', star: false, page: 'Surveys', section: 'Apps', link: 'https://freemoneyheckyeah.net/#surveys' },
    { name: 'B', url: 'https://b.example', desc: 'b', regions: 'FR', star: false, page: 'Surveys', section: 'Apps', link: 'https://freemoneyheckyeah.net/#surveys' },
    { name: 'C', url: 'https://c.example', desc: 'c', regions: 'FR', star: false, page: 'Surveys', section: 'Apps', link: 'https://freemoneyheckyeah.net/#surveys' },
  ],
  removed: [{ name: 'Shopkick', page: 'Cashback', reason: 'Closed in March 2026.' }],
};

test('title lists names and the date', () => {
  assert.equal(mod.postTitle(update), 'New: Prolific, A, B and 1 more | Removed: Shopkick (2026-12-16)');
});

test('body has both sections and a link to the site', () => {
  const body = mod.postBody(update);
  assert.match(body, /## Added to the directory \(4\)/);
  assert.match(body, /\*\*\[Prolific\]\(https:\/\/www\.prolific\.com\)\*\* ⭐ top pick/);
  assert.match(body, /US, UK/);
  assert.match(body, /## Removed from the directory \(1\)/);
  assert.match(body, /\*\*Shopkick\*\*: Closed in March 2026\./);
  assert.match(body, /freemoneyheckyeah\.net/);
});

test('removal-only title', () => {
  assert.equal(mod.postTitle({ ...update, added: [] }), 'Removed: Shopkick (2026-12-16)');
});

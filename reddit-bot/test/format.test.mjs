import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './load.mjs';

const { postTitle, postBody } = await load('src/format.ts');

const surveys = { page: 'Surveys', link: 'https://freemoneyheckyeah.net/paid-surveys/' };
const update = {
  id: 'x', date: '2026-12-16',
  added: [
    { ...surveys, name: 'Prolific', url: 'https://www.prolific.com', desc: 'Research studies.', regions: 'WW', star: true, section: 'Survey panels' },
    { ...surveys, name: 'A', url: 'https://a.example', desc: 'a', regions: 'US UK', star: false, section: 'Apps' },
    { ...surveys, name: 'B_b', url: 'https://b.example/x_(y)', desc: 'b', regions: 'FR', star: false, section: 'Apps' },
    { name: 'C', url: 'https://c.example', desc: 'c', regions: 'FR', star: false, page: 'Gigs', section: 'Local gigs', link: 'https://freemoneyheckyeah.net/gigs/' },
  ],
  removed: [{ name: 'Shopkick', page: 'Cashback', reason: 'Closed in March 2026.' }],
};
const renamed = {
  id: 'y', date: '2026-12-20',
  added: [
    { name: 'Evidation', url: 'https://my.evidation.com', desc: 'Formerly Achievement.', regions: 'US', star: true, page: 'Move and earn', section: 'Health and research', link: 'https://freemoneyheckyeah.net/walk-and-earn/' },
    { ...surveys, name: 'Uswitch', url: 'https://www.uswitch.com', desc: 'Compare.', regions: 'UK', star: false, section: 'Bills' },
  ],
  removed: [{ name: 'Achievement by Evidation', page: 'Move and earn', reason: '' }],
};

test('title lists names and the date', () => {
  assert.equal(postTitle(update), 'New: Prolific, A, B_b and 1 more | Removed: Shopkick (2026-12-16)');
});

test('removal-only title', () => {
  assert.equal(postTitle({ ...update, added: [] }), 'Removed: Shopkick (2026-12-16)');
});

test('body groups new sites by page, with description, section and countries', () => {
  const body = postBody(update);
  assert.match(body, /^## Added to \[Surveys\]\(https:\/\/freemoneyheckyeah\.net\/paid-surveys\/\)$/m);
  assert.match(body, /^\* \*\*\[Prolific\]\(https:\/\/www\.prolific\.com\)\*\* ⭐ top pick: Research studies\. \*Survey panels · Worldwide\*$/m);
  assert.match(body, /\*Apps · US, UK\*/);
  assert.equal(body.match(/^## Added to /gm).length, 2);
});

test('every title is followed by a list', () => {
  for (const u of [update, renamed]) {
    const lines = postBody(u).split('\n').filter(Boolean);
    lines.forEach((line, i) => { if (line.startsWith('#')) assert.match(lines[i + 1], /^\* /); });
  }
});

test('body gives the reason of a removal', () => {
  assert.match(postBody(update), /^\* \*\*Shopkick\*\* \(Cashback\): Closed in March 2026\.$/m);
});

test('special characters do not break links', () => {
  assert.match(postBody(update), /\[B\\_b\]\(https:\/\/b\.example\/x_%28y%29\)/);
});

test('a renamed site is not announced as removed', () => {
  assert.equal(postTitle(renamed), 'New: Uswitch (2026-12-20)');
  const body = postBody(renamed);
  assert.doesNotMatch(body, /Removed/);
  assert.match(body, /^\* Achievement by Evidation is now \*\*\[Evidation\]\(https:\/\/my\.evidation\.com\)\*\*: Formerly Achievement\.$/m);
  assert.equal(postTitle({ ...renamed, added: [renamed.added[0]] }), 'Achievement by Evidation is now Evidation (2026-12-20)');
});

test('a very long body stays under the Reddit limit', () => {
  const many = { ...update, added: Array.from({ length: 300 }, () => ({ ...update.added[0], desc: 'long '.repeat(40) })) };
  assert.ok(postBody(many).length < 40000);
});

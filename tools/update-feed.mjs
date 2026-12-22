// Builds feed/changes.json: what was added to and removed from the directory.
// Usage: node tools/update-feed.mjs <old data.js> <new data.js> [feed file]
// Run by .github/workflows/update-feed.yml after every push that changes data.js.
// The Reddit bot (reddit-bot/) reads the feed and posts each new update.
import fs from 'node:fs';
import vm from 'node:vm';

const SITE = 'https://freemoneyheckyeah.net';
const KEEP = 60; // updates kept in the feed

// Address of each theme's page, as listed in index.html: surveys -> /paid-surveys/.
const table = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').match(/const SLUGS = (\{[^}]*\})/);
if (!table) console.warn('No SLUGS table in index.html: links will use the page ids.');
const SLUGS = table ? vm.runInNewContext(`(${table[1]})`) : {};
const pageLink = (id) => `${SITE}/${SLUGS[id] ?? id}/`;

function load(file) {
  const window = {};
  if (!fs.existsSync(file)) return window;
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window }, { timeout: 2000 });
  return window;
}

function entries(win) {
  const map = new Map();
  for (const page of win.FMHY_PAGES || []) {
    for (const section of page.sections || []) {
      for (const it of section.items || []) {
        const [name, url, desc, regions, star] = it;
        map.set(name.trim().toLowerCase(), {
          name, url, desc, regions: regions || '', star: !!star,
          page: page.title, section: section.h, link: pageLink(page.id),
        });
      }
    }
  }
  return map;
}

function graveyardReason(win, name) {
  const g = (win.FMHY_AVOID && win.FMHY_AVOID.graveyard) || [];
  const n = name.toLowerCase();
  const hit = g.find(([gName]) => {
    const k = gName.toLowerCase();
    const esc = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return k === n || new RegExp(`(^|[\\s(])${esc}($|[\\s),])`).test(k);
  });
  return hit ? hit[1] : '';
}

const [oldFile, newFile, feedFile = 'feed/changes.json'] = process.argv.slice(2);
if (!oldFile || !newFile) {
  console.error('Usage: node tools/update-feed.mjs <old data.js> <new data.js> [feed file]');
  process.exit(2);
}
const oldWin = load(oldFile), newWin = load(newFile);
const before = entries(oldWin), after = entries(newWin);
// A first run with no old file would list the whole directory: skip it.
if (before.size === 0) { console.log('No previous data.js: nothing to compare.'); process.exit(0); }

const added = [...after].filter(([k]) => !before.has(k)).map(([, v]) => v);
const removed = [...before].filter(([k]) => !after.has(k)).map(([, v]) => ({
  name: v.name, page: v.page, reason: graveyardReason(newWin, v.name),
}));

if (!added.length && !removed.length) { console.log('No entries added or removed.'); process.exit(0); }

const feed = fs.existsSync(feedFile)
  ? JSON.parse(fs.readFileSync(feedFile, 'utf8'))
  : { site: SITE, updates: [] };
const now = new Date();
const update = {
  id: now.toISOString().replace(/[:.]/g, '-'),
  date: now.toISOString().slice(0, 10),
  added, removed,
};
feed.updates.unshift(update);
feed.updates = feed.updates.slice(0, KEEP);
fs.mkdirSync(feedFile.replace(/\/[^/]*$/, '') || '.', { recursive: true });
fs.writeFileSync(feedFile, JSON.stringify(feed, null, 1) + '\n');
console.log(`Feed updated: ${added.length} added, ${removed.length} removed.`);

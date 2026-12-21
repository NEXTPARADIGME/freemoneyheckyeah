// Bundles the server and the site's change feed into one CommonJS file, as Devvit requires.
// The feed is feed.json when release.mjs has just downloaded it, otherwise the copy in this repository.
import fs from 'node:fs';
import { build } from 'esbuild';

const file = fs.existsSync('feed.json') ? 'feed.json' : '../feed/changes.json';
const feed = JSON.parse(fs.readFileSync(file, 'utf8'));
const valid = Array.isArray(feed.updates)
  && feed.updates.every((u) => u.id && u.date && Array.isArray(u.added) && Array.isArray(u.removed));
if (!valid) throw new Error(`${file} is not a change feed`);

await build({
  entryPoints: ['src/server.ts'],
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  define: { BUNDLED_FEED: JSON.stringify(feed) },
  outfile: 'dist/server/index.cjs',
  logLevel: 'info',
});
console.log(`Bundled ${feed.updates.length} update(s) from ${file}, latest ${feed.updates[0]?.id}`);

// Sends new site changes to Reddit. When the site's change feed is different, this puts the feed inside
// the app, uploads a new version and installs it on the subreddit; the app then posts the update.
// Runs every hour on the owner's computer (see windows/schedule.ps1), where Devvit is logged in.
// Usage: node release.mjs [--force]     --force releases even when the feed has nothing new
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FEED_URL = process.env.FEED_URL ?? 'https://freemoneyheckyeah.net/feed/changes.json';
const SUBREDDIT = 'freemoneyheckyeah';
const OWNER = 'u/FREEMONEYHECKYEAH'; // the only account that can update the app
const HOUR = 60 * 60 * 1000;

const dir = path.dirname(fileURLToPath(import.meta.url));
const file = (name) => path.join(dir, name);
// Windows starts scheduled tasks with a short PATH, and the Devvit CLI calls "node" itself.
process.env.PATH = path.dirname(process.execPath) + path.delimiter + process.env.PATH;

function log(text) {
  console.log(text);
  const old = fs.existsSync(file('release.log')) ? fs.readFileSync(file('release.log'), 'utf8').slice(-100_000) : '';
  fs.writeFileSync(file('release.log'), `${old}[${new Date().toISOString()}] ${text}\n`);
}

function readState() {
  try {
    return JSON.parse(fs.readFileSync(file('release-state.json'), 'utf8'));
  } catch {
    return {}; // first run
  }
}

const writeState = (state) => fs.writeFileSync(file('release-state.json'), JSON.stringify(state, null, 1) + '\n');

async function downloadFeed() {
  const res = await fetch(`${FEED_URL}?t=${Date.now()}`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`The change feed answered HTTP ${res.status}`);
  const feed = await res.json();
  if (!feed.updates?.[0]?.id) throw new Error('The change feed is empty');
  return feed;
}

function devvit(...args) {
  const res = spawnSync(process.execPath, [file('node_modules/devvit/bin/devvit.js'), ...args], {
    cwd: dir,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 8 * 60_000,
    windowsHide: true,
  });
  const output = `${res.stdout ?? ''}${res.stderr ?? ''}`.trim();
  log(`devvit ${args.join(' ')}: ${res.error?.message ?? `exit ${res.status}`}\n${output}`);
  if (res.status !== 0) throw new Error(`"devvit ${args[0]}" failed`);
  return output;
}

function release(feed) {
  // With no login, "upload" would open a browser window and wait, so check first.
  const account = devvit('whoami');
  if (!account.toLowerCase().includes(OWNER.toLowerCase())) throw new Error(`Devvit is not logged in as ${OWNER}`);
  fs.writeFileSync(file('feed.json'), JSON.stringify(feed, null, 1));
  devvit('upload'); // runs build.mjs, which bundles feed.json
  devvit('install', SUBREDDIT);
}

// Once a day, when nothing has worked for two days, tell the owner in a small window.
function warnOwner(state) {
  if (process.platform !== 'win32') return;
  if (Date.now() - state.failingSince < 48 * HOUR || Date.now() - (state.warnedAt ?? 0) < 24 * HOUR) return;
  writeState({ ...state, warnedAt: Date.now() });
  const text = 'Le bot Reddit ne publie plus depuis 2 jours. Écris à Claude : « répare le bot Reddit ».';
  const popup = `(New-Object -ComObject WScript.Shell).Popup('${text}', 600, 'FreeMoneyHeckYeah', 48)`;
  spawnSync('powershell.exe', ['-NoProfile', '-Command', popup], { windowsHide: true });
}

const state = readState();
try {
  const feed = await downloadFeed();
  const latest = feed.updates[0].id;
  // Covers the whole feed, so a correction to an older update is sent too.
  const releasedFeed = createHash('sha256').update(JSON.stringify(feed)).digest('hex');
  if (releasedFeed === state.releasedFeed && !process.argv.includes('--force')) {
    log(`Nothing new (latest update: ${latest})`);
  } else {
    release(feed);
    log(`Released update ${latest}`);
  }
  writeState({ releasedFeed });
} catch (err) {
  log(`Failed, next try in an hour: ${err.message}`);
  const failing = { ...state, failingSince: state.failingSince ?? Date.now() };
  writeState(failing);
  warnOwner(failing);
  process.exitCode = 1;
}

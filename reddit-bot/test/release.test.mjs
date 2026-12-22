// Runs release.mjs in a temporary folder, with a fake feed and a fake Devvit CLI.
import { after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'release bot '));
let dir, latest, date, account, status;

const server = http.createServer((_, res) => {
  res.writeHead(status);
  res.end(JSON.stringify({ updates: [{ id: latest, date, added: [], removed: [] }] }));
}).listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
after(() => { server.close(); fs.rmSync(root, { recursive: true }); });

// The fake CLI writes down its arguments, and fails when FAKE_FAIL names the command.
const CLI = `import fs from 'node:fs';
fs.appendFileSync('calls.txt', process.argv.slice(2).join(' ') + '\\n');
if (process.argv[2] === process.env.FAKE_FAIL) { console.error('boom'); process.exit(1); }
if (process.argv[2] === 'whoami') console.log('Logged in as ' + process.env.FAKE_ACCOUNT);`;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(root, 'run-'));
  fs.copyFileSync('release.mjs', path.join(dir, 'release.mjs'));
  fs.mkdirSync(path.join(dir, 'node_modules/devvit/bin'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'node_modules/devvit/package.json'), '{"type":"module"}');
  fs.writeFileSync(path.join(dir, 'node_modules/devvit/bin/devvit.js'), CLI);
  [latest, date, account, status] = ['u1', '2026-12-21', 'u/FREEMONEYHECKYEAH', 200];
});

const read = (name) => fs.existsSync(path.join(dir, name)) ? fs.readFileSync(path.join(dir, name), 'utf8') : '';
const calls = () => read('calls.txt').trim().split('\n').filter(Boolean);
const state = () => JSON.parse(read('release-state.json'));

function release({ args = [], fail = '' } = {}) {
  const env = { ...process.env, FEED_URL: `http://127.0.0.1:${server.address().port}/feed`, FAKE_ACCOUNT: account, FAKE_FAIL: fail };
  return new Promise((resolve) => {
    execFile(process.execPath, [path.join(dir, 'release.mjs'), ...args], { env, cwd: root }, (err) => resolve(err?.code ?? 0));
  });
}

test('a new update is uploaded, then installed', async () => {
  assert.equal(await release(), 0);
  assert.deepEqual(calls(), ['whoami', 'upload', 'install freemoneyheckyeah']);
  assert.equal(JSON.parse(read('feed.json')).updates[0].id, 'u1');
  assert.deepEqual(Object.keys(state()), ['releasedFeed']);
});

test('nothing happens until the feed changes, unless forced', async () => {
  await release();
  await release();
  assert.equal(calls().length, 3);
  assert.match(read('release.log'), /Nothing new/);
  await release({ args: ['--force'] });
  assert.equal(calls().length, 6);
  latest = 'u2';
  await release();
  assert.equal(calls().length, 9);
  date = '2026-12-22'; // a correction to an update already sent
  await release();
  assert.equal(calls().length, 12);
});

test('another Reddit account stops the release before the upload', async () => {
  account = 'u/someone-else';
  assert.equal(await release(), 1);
  assert.deepEqual(calls(), ['whoami']);
  assert.match(read('release.log'), /not logged in as u\/FREEMONEYHECKYEAH/);
});

test('a failed install is tried again, and the start of the failure is kept', async () => {
  assert.equal(await release({ fail: 'install' }), 1);
  const since = state().failingSince;
  assert.ok(since > 0);
  assert.equal(await release({ fail: 'upload' }), 1);
  assert.equal(state().failingSince, since);
  assert.equal(await release(), 0);
  assert.deepEqual(Object.keys(state()), ['releasedFeed']);
});

test('an unreachable feed changes nothing', async () => {
  status = 503;
  assert.equal(await release(), 1);
  assert.deepEqual(calls(), []);
  assert.match(read('release.log'), /HTTP 503/);
});

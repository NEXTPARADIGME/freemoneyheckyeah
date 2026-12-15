// Devvit server: every hour, reads the site's change feed and posts each new update.
import type { IncomingMessage, ServerResponse } from 'node:http';
import { context, createServer, getServerPort, reddit, redis } from '@devvit/web/server';
import { type Feed, postBody, postTitle, SITE } from './format.js';

const FEED_URL = `${SITE}/feed/changes.json`;
const MAX_POSTS_PER_RUN = 2; // never flood the subreddit, even after a pause
const postedKey = (id: string) => `posted:${id}`;

async function readFeed(): Promise<Feed> {
  const res = await fetch(`${FEED_URL}?t=${Date.now()}`, { headers: { accept: 'application/json' } });
  if (!res.ok) throw new Error(`Feed returned HTTP ${res.status}`);
  const feed = (await res.json()) as Feed;
  if (!Array.isArray(feed.updates)) throw new Error('Feed has no updates list');
  return feed;
}

async function subredditName(): Promise<string> {
  return context.subredditName ?? (await reddit.getCurrentSubreddit()).name;
}

// On install, mark what is already in the feed as done, so only later updates get posted.
// If the feed can't be read yet (domain still under Reddit review), install anyway:
// the feed is short, so at worst a few older updates get posted later, 2 per hour.
async function markAllPosted(): Promise<number> {
  let feed: Feed;
  try {
    feed = await readFeed();
  } catch (err) {
    console.warn('install: could not read the feed yet:', err);
    return 0;
  }
  for (const u of feed.updates) await redis.set(postedKey(u.id), 'skipped-on-install');
  return feed.updates.length;
}

async function postNewUpdates(): Promise<string[]> {
  const feed = await readFeed();
  const sub = await subredditName();
  const posted: string[] = [];
  // Oldest first, so the subreddit reads in order.
  for (const u of [...feed.updates].reverse()) {
    if (posted.length >= MAX_POSTS_PER_RUN) break;
    if (await redis.get(postedKey(u.id))) continue;
    if (!u.added.length && !u.removed.length) continue;
    const post = await reddit.submitPost({ subredditName: sub, title: postTitle(u), text: postBody(u) });
    await redis.set(postedKey(u.id), post.id);
    posted.push(post.id);
  }
  return posted;
}

function send(res: ServerResponse, status: number, body: unknown): void {
  const json = JSON.stringify(body);
  // Devvit rejects responses without a Content-Length.
  res.writeHead(status, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(json) });
  res.end(json);
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    switch (req.url) {
      case '/internal/cron/check-feed': {
        const posts = await postNewUpdates();
        console.log(`check-feed: ${posts.length} new post(s)`);
        return send(res, 200, { posts });
      }
      case '/internal/triggers/install': {
        const n = await markAllPosted();
        console.log(`install: ${n} existing update(s) marked as already posted`);
        return send(res, 200, {});
      }
      default:
        return send(res, 404, { error: 'not found' });
    }
  } catch (err) {
    console.error(`${req.url} failed:`, err);
    return send(res, 500, { error: String(err) });
  }
}

const server = createServer((req, res) => { void handle(req, res); });
server.listen(getServerPort());

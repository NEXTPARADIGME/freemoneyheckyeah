// Devvit server: posts the updates bundled in the app, on install, on upgrade and every hour.
import type { IncomingMessage, ServerResponse } from 'node:http';
import { context, createServer, getServerPort, reddit, redis } from '@devvit/web/server';
import type { Feed } from './format.js';
import { publishPending } from './publisher.js';

// The site's change feed. build.mjs copies it here, because Reddit does not let apps read personal domains.
declare const BUNDLED_FEED: Feed;

async function run(reason: string): Promise<string[]> {
  const subredditName = context.subredditName ?? (await reddit.getCurrentSubreddit()).name;
  const posts = await publishPending({ feed: BUNDLED_FEED, reddit, redis, subredditName, now: Date.now() });
  console.log(`${reason}: ${posts.length} new post(s), latest update in this version: ${BUNDLED_FEED.updates[0]?.id}`);
  return posts;
}

function send(res: ServerResponse, status: number, body: unknown): void {
  const json = JSON.stringify(body);
  // Devvit rejects responses without a Content-Length.
  res.writeHead(status, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(json) });
  res.end(json);
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  switch (req.url) {
    case '/internal/cron/check-feed':
      try {
        return send(res, 200, { posts: await run('hourly check') });
      } catch (err) {
        console.error('hourly check failed:', err);
        return send(res, 500, { error: String(err) });
      }
    case '/internal/triggers/install':
    case '/internal/triggers/upgrade':
      // An error here would cancel the installation, so log it and let the hourly check try again.
      await run('install').catch((err: unknown) => console.error('posting at install failed:', err));
      return send(res, 200, {});
    default:
      return send(res, 404, { error: 'not found' });
  }
}

const server = createServer((req, res) => { void handle(req, res); });
server.listen(getServerPort());

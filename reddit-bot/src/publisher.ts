// Decides what to publish on the subreddit, and publishes it once.
import { type Feed, postBody, postTitle, type Update } from './format.js';
import { WELCOME_BODY, WELCOME_TITLE } from './welcome.js';

// Pause between two older updates, so a backlog never floods the subreddit.
export const MIN_GAP_MS = 3 * 60 * 60 * 1000;
const LOCK_MS = 2 * 60 * 1000;
const MAX_TRIES = 3;
const MAX_REWRITES = 10;

type Post = {
  id: string; title: string; permalink: string; removed: boolean; spam: boolean; stickied: boolean;
  sticky(): Promise<void>;
  edit(options: { text: string }): Promise<void>;
};
type PostId = `t3_${string}`;
export type RedditApi = {
  getNewPosts(options: { subredditName: string; limit: number; pageSize: number }): { all(): Promise<Post[]> };
  getPostById(id: PostId): Promise<Post>;
  submitPost(options: { subredditName: string; title: string; text: string }): Promise<Post>;
};
export type RedisApi = {
  get(key: string): Promise<string | undefined>;
  mGet(keys: string[]): Promise<(string | null)[]>;
  set(key: string, value: string, options?: { nx?: boolean; expiration?: Date }): Promise<unknown>;
  incrBy(key: string, value: number): Promise<number>;
  del(...keys: string[]): Promise<void>;
};
export type Deps = { feed: Feed; reddit: RedditApi; redis: RedisApi; subredditName: string; now: number };

const postedKey = (id: string) => `posted:${id}`;
const textKey = (id: string) => `text:${id}`;
const WELCOME_KEY = 'welcome-post';
const sameTitle = (title: string) => title.toLowerCase().replace(/\s+/g, ' ').trim();

// Pins the welcome post, publishing it first if the subreddit has none, then posts one pending update.
// Returns the links of the new posts.
export async function publishPending(deps: Deps): Promise<string[]> {
  const { redis, now } = deps;
  // Reddit may deliver a trigger twice, or start the hourly task during an install: only one run may post.
  const token = `${now}-${Math.random()}`;
  await redis.set('lock', token, { nx: true, expiration: new Date(now + LOCK_MS) });
  if ((await redis.get('lock')) !== token) {
    console.log('another run is already posting');
    return [];
  }
  try {
    return await publish(deps);
  } finally {
    await redis.del('lock');
  }
}

async function publish({ feed, reddit, redis, subredditName, now }: Deps): Promise<string[]> {
  const links: string[] = [];
  // From oldest to newest.
  const updates = feed.updates.filter((u) => u.added.length || u.removed.length).reverse();
  const postIds = updates.length ? await redis.mGet(updates.map((u) => postedKey(u.id))) : [];
  await rewrite(updates.map((update, i) => ({ update, postId: postIds[i] })).slice(-MAX_REWRITES), reddit, redis);
  const pending = updates.filter((_, i) => !postIds[i]);
  const welcomed = await redis.get(WELCOME_KEY);
  if (!pending.length && welcomed) return links;

  // Some posts may already be there, published by hand: never repeat them.
  const recent = await reddit.getNewPosts({ subredditName, limit: 100, pageSize: 100 }).all();
  const titles = new Set(recent.map((p) => sameTitle(p.title)));

  async function submit(title: string, text: string): Promise<Post> {
    const post = await reddit.submitPost({ subredditName, title, text });
    const link = `https://www.reddit.com${post.permalink}`;
    console.log(`published "${title}" ${link} (removed: ${post.removed}, spam: ${post.spam})`);
    links.push(link);
    return post;
  }

  if (!welcomed) {
    const existing = recent.find((p) => sameTitle(p.title) === sameTitle(WELCOME_TITLE));
    const post = existing ?? (await submit(WELCOME_TITLE, WELCOME_BODY));
    await redis.set(WELCOME_KEY, post.id);
    if (!post.stickied) {
      await post.sticky().then(
        () => console.log('pinned the welcome post'),
        (err: unknown) => console.error('could not pin the welcome post:', err),
      );
    }
  }

  // The newest update goes out at once. Older ones, left over from a pause, wait for their turn.
  const newest = updates.at(-1);
  const queue = pending.filter((u) => u === newest);
  const lastPost = Number((await redis.get('last-post-at')) ?? 0);
  if (now - lastPost >= MIN_GAP_MS) queue.push(...pending.filter((u) => u !== newest));

  for (const u of queue) {
    const title = postTitle(u);
    if (titles.has(sameTitle(title))) {
      await redis.set(postedKey(u.id), 'already there');
      continue;
    }
    try {
      const text = postBody(u);
      const post = await submit(title, text);
      await redis.set(postedKey(u.id), post.id);
      await redis.set(textKey(u.id), text);
      await redis.set('last-post-at', String(now));
    } catch (err) {
      // After a few refusals, skip this update instead of blocking the next ones.
      if ((await redis.incrBy(`tries:${u.id}`, 1)) >= MAX_TRIES) await redis.set(postedKey(u.id), 'refused');
      throw err;
    }
    break;
  }
  return links;
}

// Rewrites recent posts whose text is different now, for example after a layout fix.
async function rewrite(posts: { update: Update; postId: string | null }[], reddit: RedditApi, redis: RedisApi): Promise<void> {
  for (const { update, postId } of posts) {
    if (!postId?.startsWith('t3_')) continue; // not published by the bot
    const text = postBody(update);
    if ((await redis.get(textKey(update.id))) === text) continue;
    // Saved first, so a post that can't be edited any more is not tried again every hour.
    await redis.set(textKey(update.id), text);
    try {
      const post = await reddit.getPostById(postId as PostId);
      await post.edit({ text });
      console.log(`rewrote "${post.title}"`);
    } catch (err) {
      console.error(`could not rewrite ${postId}:`, err);
    }
  }
}

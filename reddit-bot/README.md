# FreeMoneyHeckYeah bot

This bot runs r/freemoneyheckyeah, the community of [FreeMoneyHeckYeah](https://freemoneyheckyeah.net),
a free directory of legit ways to earn a bit of extra money, save money and get things for free.

When sites are added to the directory, it posts their names, what they do and the countries where they work.
When a site is removed, it posts the reason. It also publishes and pins the welcome post, once.

It collects nothing about you, sends nothing outside Reddit, and only posts on r/freemoneyheckyeah.

---

## For developers

A [Devvit](https://developers.reddit.com) app. Reddit does not let apps download from personal domains
([HTTP fetch policy](https://developers.reddit.com/docs/capabilities/server/http-fetch-policy)),
so the site's change feed travels inside the app:

1. The daily watch edits `data.js` and pushes it to `main`.
2. `.github/workflows/update-feed.yml` adds the difference to `feed/changes.json`,
   served at https://freemoneyheckyeah.net/feed/changes.json.
3. `release.mjs` runs every hour on the owner's computer. When the feed has changed, it uploads a new
   version of the app with the feed inside and installs it on the subreddit.
4. The app posts the newest update as soon as it is installed. If older ones are still waiting, they follow,
   one every 3 hours. It compares titles with the last 100 posts, so an update posted by hand is not posted twice.
   When the layout or the feed's text changes, it rewrites its 10 latest updates.

### Set up on a Windows computer

Needs Node.js 22 or later and the Reddit account that owns the app.

```sh
npm ci --omit=dev
npx devvit login
node release.mjs
powershell -NoProfile -ExecutionPolicy Bypass -File windows\schedule.ps1
```

`release.log` lists every run. `npx devvit logs freemoneyheckyeah --since 1h` shows what the app did on Reddit.

### Tests

`npm ci`, then `npm run check` for types and `npm test`.

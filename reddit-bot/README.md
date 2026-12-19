# freemoneyheckyeahbot: the r/freemoneyheckyeah bot

A small [Devvit](https://developers.reddit.com) app (Reddit's official platform for subreddit apps).
Installed on r/freemoneyheckyeah, it checks the site's change feed every hour and posts each new update:
the sites that were added and the ones that were removed, with the reason.

How the pieces fit:

1. The daily watch edits `data.js` and pushes it to `main`.
2. `.github/workflows/update-feed.yml` compares the old and new `data.js` and adds an update to
   `feed/changes.json` (served at https://freemoneyheckyeah.net/feed/changes.json).
3. This app reads that feed at minute 17 of every hour, and posts any update it has not posted yet
   (at most 2 per run). Posts come from the app's own account and carry Reddit's "App" label.
   When the app is first installed it skips what is already in the feed.

## Deploy (needs a Reddit account that moderates the subreddit)

```sh
cd reddit-bot
npm install
npx devvit login          # opens Reddit in the browser: click Allow
npm run deploy            # builds and uploads the app
npx devvit install freemoneyheckyeah
```

Reddit reviews the request to fetch `freemoneyheckyeah.net` before the app can read the feed.
Logs: `npx devvit logs freemoneyheckyeah`.

## Develop

`npm test` checks the post format. `npm run check` type-checks.

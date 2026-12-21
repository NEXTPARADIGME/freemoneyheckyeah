# FreeMoneyHeckYeah

A free, scam-free index of legit ways to earn money, save money and get things for free.

- `index.html`: the page.
- `data.js`: every listed site, the closed-sites list and the changelog. Edit this file to add or remove entries.

Live at https://freemoneyheckyeah.net — updated daily.
- `paid-surveys/`, `canada/`, ... , `sitemap.xml`, `robots.txt`, `feed.xml`: written by `tools/build-pages.mjs` from the two files above. Never edit them by hand.
- `tools/announce.mjs`: tells search engines (IndexNow) and Bluesky about each update. Bluesky needs the repository secrets `BSKY_HANDLE` and `BSKY_APP_PASSWORD`.
- `feed/changes.json`: what was added and removed, written automatically after each `data.js` change.
- `reddit-bot/`: the bot that posts those updates to r/freemoneyheckyeah.

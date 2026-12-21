// Writes one real page per theme and per country (paid-surveys/index.html, canada/index.html...),
// the sitemap and the RSS feed, so that search engines and feed readers can read the directory.
// Usage: node tools/build-pages.mjs   (from the repository root)
// The pages come from index.html and data.js: edit those two, never the generated files.
// Run by .github/workflows/update-feed.yml. Safe to run twice: same input, same output.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const SITE = 'https://freemoneyheckyeah.net';
const template = fs.readFileSync('index.html', 'utf8');
const data = fs.readFileSync('data.js', 'utf8');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

if (!template.includes('<!--main-->') || !template.includes('const SLUGS')) {
  console.error('index.html is an old version without the page markers: nothing built.');
  process.exit(1);
}

const app = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((s) => s.includes('const SLUGS'));

// Runs the page's own script without a browser, so a page is drawn by one code only.
function render(id) {
  const els = {};
  const el = (sel) => (els[sel] ??= {
    innerHTML: '', textContent: '', value: '', dataset: {}, classList: { toggle() {}, remove() {} },
    setAttribute() {}, addEventListener() {},
  });
  const ctx = {
    window: { FMHY_PAGE: id }, document: { querySelector: el, getElementById: el },
    location: { hostname: 'freemoneyheckyeah.net', hash: '', replace() {} },
    localStorage: { getItem: () => null, setItem() {} }, addEventListener() {}, scrollTo() {},
  };
  vm.createContext(ctx);
  vm.runInContext(data, ctx, { timeout: 2000 });
  // Block-scoped names are not visible outside, so the script hands them over at its end.
  const end = app.lastIndexOf('}');
  vm.runInContext(app.slice(0, end) + ';window.OUT = {P, C, N, slug, all};}', ctx, { timeout: 2000 });
  return { main: els['#main'].innerHTML, nav: els['#nav'].innerHTML, upd: els['#upd'].textContent, ...ctx.window.OUT };
}

const fill = (html, name, value) => {
  const re = new RegExp(`<!--${name}-->[\\s\\S]*?<!--/${name}-->`);
  if (!re.test(html)) throw new Error(`Marker ${name} missing in index.html`);
  return html.replace(re, () => `<!--${name}-->${value}<!--/${name}-->`);
};

const { P, C, N, slug, all } = render('');

const TITLES = {
  surveys: 'Legit paid survey sites and apps', tasks: 'Paid microtasks, AI training and website testing',
  rewards: 'Legit get-paid-to and reward sites', games: 'Legit apps that pay you to play games',
  cashback: 'Cashback sites, receipt apps and coupons', fitness: 'Apps that pay you to walk and stay active',
  passive: 'Small passive income: unclaimed money, bandwidth, panels', sell: 'Where to sell second-hand, photos and rent things out',
  gigs: 'Gig apps and freelance sites', deals: 'Deal sites and price trackers', food: 'Cheap food apps and grocery savings',
  travel: 'Cheap flights, fuel and transport', aid: 'Benefit checkers and lower bills', freestuff: 'Free stuff, samples and product testing',
  freegames: 'Free PC, console and mobile games', media: 'Free legal films, music, books and software',
  learn: 'Free online courses', tools: 'Beermoney safety, payment and tax guides',
};

const pages = [
  { id: '', title: 'FreeMoneyHeckYeah: legit ways to earn, save and get things free', desc: `A free, scam-free index of ${all.length} legit ways to earn money, save money and get things for free.` },
  ...P.map((p) => ({ id: p.id, title: `${TITLES[p.id] || p.title} | FreeMoneyHeckYeah`, desc: p.intro })),
  ...C.map((c) => ({ id: c.id, title: `Legit ways to make and save money in ${c.name} | FreeMoneyHeckYeah`, desc: `Surveys, cashback, gigs, deals and free stuff that work in ${c.name}. Legal sites only, nothing to pay first.` })),
  { id: 'avoid', title: 'Money-making scams to avoid and closed sites | FreeMoneyHeckYeah', desc: 'How to spot fake survey, task and reward offers, and a list of money sites that closed or were removed.' },
  { id: 'news', title: "What's new: sites added and removed | FreeMoneyHeckYeah", desc: 'Every site added to or removed from the FreeMoneyHeckYeah directory, day by day.' },
].map((p) => ({ ...p, path: p.id ? `/${slug(p.id)}/` : '/' }));

const slugs = pages.map((p) => p.path);
if (new Set(slugs).size !== slugs.length) throw new Error('Two pages share the same address.');
for (const p of pages) if (!/^\/([a-z0-9-]+\/)?$/.test(p.path) || ['/tools/', '/feed/', '/reddit-bot/'].includes(p.path)) throw new Error(`Bad page address: ${p.path}`);

const old = fs.existsSync('sitemap.xml') ? fs.readFileSync('sitemap.xml', 'utf8') : '';
const oldDates = new Map([...old.matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
const mainOf = (html) => html.match(/<!--main-->([\s\S]*?)<!--\/main-->/)?.[1];
const today = new Date().toISOString().slice(0, 10);
const entries = [];
const out = new Map(); // written all at once at the end: a failure leaves the site as it was

for (const p of pages) {
  const r = render(p.id);
  if (!r.main.includes('<h1>')) throw new Error(`Page ${p.path} came out empty`);
  const loc = SITE + p.path;
  const crumbs = p.id ? { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'FreeMoneyHeckYeah', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: p.title.split(' | ')[0], item: loc }] }
    : { '@context': 'https://schema.org', '@type': 'WebSite', name: 'FreeMoneyHeckYeah', url: loc };
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(p.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(p.desc)}">`)
    .replace(/(<span id="upd">)[^<]*/, (_, a) => a + esc(r.upd))
    .replace(/(id="brand" href=")[^"]*/, (_, a) => a + '/')
    .replace(/href="[^"]*" id="gone"/, () => `href="/${slug('avoid')}/" id="gone"`);
  html = fill(html, 'seo', [
    '', `<link rel="canonical" href="${loc}">`,
    '<link rel="alternate" type="application/rss+xml" title="FreeMoneyHeckYeah updates" href="/feed.xml">',
    '<meta property="og:type" content="website">', '<meta property="og:site_name" content="FreeMoneyHeckYeah">',
    `<meta property="og:title" content="${esc(p.title)}">`, `<meta property="og:description" content="${esc(p.desc)}">`,
    `<meta property="og:url" content="${loc}">`,
    `<script type="application/ld+json">${JSON.stringify(crumbs).replace(/</g, '\\u003c')}</script>`, ''].join('\n'));
  html = fill(html, 'nav', r.nav);
  html = fill(html, 'main', r.main);
  let file = 'index.html';
  if (p.id) {
    html = html.replace(/<script src="data\.js/, () => `<script>window.FMHY_PAGE = ${JSON.stringify(p.id)};</script>\n<script src="/data.js`);
    file = `${slug(p.id)}/index.html`;
  }
  const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  // The date moves only when the page's own content does: search engines ignore dates that always change.
  const date = mainOf(before) === r.main && oldDates.get(loc) ? oldDates.get(loc) : today;
  out.set(file, html);
  entries.push(`<url><loc>${loc}</loc><lastmod>${date}</lastmod></url>`);
}

out.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`);
out.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

const news = `${SITE}/${slug('news')}/`;
const items = N.slice(0, 30).map(([date, text], i) => {
  const nth = N.slice(i + 1).filter(([d]) => d === date).length; // two entries can share a date
  return `<item><title>${esc(`Directory update, ${date}`)}</title><link>${news}</link><guid isPermaLink="false">fmhy-${date}-${nth}</guid><pubDate>${new Date(date + 'T07:00:00Z').toUTCString()}</pubDate><description>${esc(text)}</description></item>`;
});
out.set('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>FreeMoneyHeckYeah updates</title><link>${SITE}/</link><description>Legit money sites added to and removed from the directory.</description><language>en</language><atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>\n${items.join('\n')}\n</channel></rss>\n`);
for (const [file, text] of out) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}
console.log(`${pages.length} pages built.`);

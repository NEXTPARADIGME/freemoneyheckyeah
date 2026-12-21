// Turns one update from feed/changes.json into a Reddit post (title + Markdown body).

export type Added = {
  name: string; url: string; desc: string; regions: string; star: boolean;
  page: string; section: string; link: string;
};
export type Removed = { name: string; page: string; reason: string };
export type Renamed = { from: string; to: Added };
export type Update = { id: string; date: string; added: Added[]; removed: Removed[] };
export type Feed = { site?: string; updates: Update[] };

export const SITE = 'https://freemoneyheckyeah.net';

const REGION_NAMES: Record<string, string> = {
  WW: 'Worldwide', US: 'US', UK: 'UK', CA: 'Canada', AU: 'Australia',
  EU: 'Europe', FR: 'France', DE: 'Germany', AS: 'Asia',
};

function regions(code: string): string {
  return code.split(/\s+/).filter(Boolean).map((c) => REGION_NAMES[c] ?? c).join(', ');
}

// Reddit Markdown: keep names from breaking links or lists.
function md(text: string): string {
  return text.replace(/([\\[\]*_`~>#|])/g, '\\$1');
}

function link(text: string, url: string): string {
  return `[${md(text)}](${url.replace(/\(/g, '%28').replace(/\)/g, '%29')})`;
}

function listNames(names: string[], max: number): string {
  if (names.length <= max) {
    return names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
  }
  return `${names.slice(0, max).join(', ')} and ${names.length - max} more`;
}

// The feed shows a renamed site as one removal without a reason plus one addition.
// Pair them up, so the bot never announces that a living site was removed.
export function splitRenames(u: Update): { added: Added[]; renamed: Renamed[]; removed: Removed[] } {
  const added = [...u.added];
  const renamed: Renamed[] = [];
  const removed = u.removed.filter((r) => {
    if (r.reason) return true;
    const from = r.name.toLowerCase();
    const i = added.findIndex((a) => {
      const to = a.name.toLowerCase();
      return a.page === r.page && (from.includes(to) || to.includes(from));
    });
    if (i < 0) return true;
    renamed.push({ from: r.name, to: added.splice(i, 1)[0] });
    return false;
  });
  return { added, renamed, removed };
}

// The publisher compares titles with the posts already on the subreddit: keep this format stable.
export function postTitle(u: Update): string {
  const { added, renamed, removed } = splitRenames(u);
  const parts: string[] = [];
  if (added.length) parts.push(`New: ${listNames(added.map((a) => a.name), 3)}`);
  if (removed.length) parts.push(`Removed: ${listNames(removed.map((r) => r.name), 3)}`);
  if (!parts.length) parts.push(renamed.map((r) => `${r.from} is now ${r.to.name}`).join(', '));
  const title = `${parts.join(' | ')} (${u.date})`;
  return title.length <= 300 ? title : `${title.slice(0, 297)}...`;
}

export function postBody(u: Update): string {
  const { added, renamed, removed } = splitRenames(u);
  const out: string[] = [];
  if (added.length) {
    out.push(`## Added to the directory (${added.length})`, '');
    const pages = new Map<string, Added[]>();
    for (const a of added) pages.set(a.page, [...(pages.get(a.page) ?? []), a]);
    for (const [page, items] of pages) {
      out.push(`### ${link(page, items[0].link)}`, '');
      for (const a of items) {
        out.push(`* **${link(a.name, a.url)}**${a.star ? ' ⭐ top pick' : ''}: ${md(a.desc)} *${md(a.section)} · ${regions(a.regions)}*`);
      }
      out.push('');
    }
  }
  if (removed.length) {
    out.push(`## Removed from the directory (${removed.length})`, '');
    for (const r of removed) out.push(`* **${md(r.name)}** (${md(r.page)})${r.reason ? `: ${md(r.reason)}` : ''}`);
    out.push('');
  }
  if (renamed.length) {
    out.push('## New name', '');
    for (const r of renamed) out.push(`* ${md(r.from)} is now **${link(r.to.name, r.to.url)}**: ${md(r.to.desc)}`);
    out.push('');
  }
  out.push(
    '---',
    '',
    `Every listed site is legal, never asks you to pay or deposit, and has paid real users for months or is run by a known company. Browse everything at **${link('freemoneyheckyeah.net', SITE)}**.`,
    '',
    'Used one of these? Tell us in the comments how it went. Spotted a closure or a site we missed? Comment too.',
  );
  let body = out.join('\n');
  // Reddit caps self posts at 40,000 characters.
  if (body.length > 39000) body = `${body.slice(0, 38900)}\n\n…list cut, see the full update on ${link('the site', `${SITE}/#news`)}.`;
  return body;
}

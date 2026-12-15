// Turns one update from feed/changes.json into a Reddit post (title + Markdown body).

export type Added = {
  name: string; url: string; desc: string; regions: string; star: boolean;
  page: string; section: string; link: string;
};
export type Removed = { name: string; page: string; reason: string };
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

function listNames(names: string[], max: number): string {
  if (names.length <= max) {
    return names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
  }
  return `${names.slice(0, max).join(', ')} and ${names.length - max} more`;
}

export function postTitle(u: Update): string {
  const parts: string[] = [];
  if (u.added.length) parts.push(`New: ${listNames(u.added.map((a) => a.name), 3)}`);
  if (u.removed.length) parts.push(`Removed: ${listNames(u.removed.map((r) => r.name), 3)}`);
  const title = `${parts.join(' | ')} (${u.date})`;
  return title.length <= 300 ? title : `${title.slice(0, 297)}...`;
}

export function postBody(u: Update): string {
  const out: string[] = [];
  if (u.added.length) {
    out.push(`## Added to the directory (${u.added.length})`, '');
    for (const a of u.added) {
      const star = a.star ? ' ⭐ top pick' : '';
      out.push(`* **[${md(a.name)}](${a.url})**${star}: ${md(a.desc)}`);
      out.push(`  *${md(a.page)} › ${md(a.section)} · ${regions(a.regions)} · [see the full list](${a.link})*`);
    }
    out.push('');
  }
  if (u.removed.length) {
    out.push(`## Removed from the directory (${u.removed.length})`, '');
    for (const r of u.removed) {
      out.push(`* **${md(r.name)}**${r.reason ? `: ${md(r.reason)}` : ''}`);
    }
    out.push('', 'Removed sites go to the "closed and not listed" list on the site so nobody wastes time on them.', '');
  }
  out.push(
    '---',
    '',
    `Every site is checked before it is listed: legal, never asks you to pay, and has a record of paying users. Browse everything at **[freemoneyheckyeah.net](${SITE})**.`,
    '',
    'Used one of these? Tell us in the comments if it paid, how much and how fast. Spotted a closure or a site we missed? Comment too.',
  );
  let body = out.join('\n');
  // Reddit caps self posts at 40,000 characters.
  if (body.length > 39000) body = `${body.slice(0, 38900)}\n\n…list cut, see the full update on [the site](${SITE}/#news).`;
  return body;
}

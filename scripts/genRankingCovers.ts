/**
 * Share images for the rankings pages: npx tsx scripts/genRankingCovers.ts
 *
 *   rankings-2026-canada      the main page
 *   rankings-2026-<slug>      one per place (province, territory or board city)
 *
 * Each is a news data card from brandCovers.mjs. newsCover throws when a text
 * does not fit, so the headline is wrapped here at the largest size that fits.
 */
import { newsCover } from './brandCovers.mjs';
import { measure } from '../lib/brand/type.mjs';
import { takeHomeTables } from '../lib/takeHomeRanking';
import {
  DEFAULT_BRACKET, PLACES, buildBoards, findingRank, formatMoney, leadFinding, placeFindings, usage,
  type Finding, type Place, type ProvinceCode, type TakeHomeTable,
} from '../lib/usageRanking';

const MAX_W = 1200 - 72 - 64;
const SIZES = [60, 56, 52, 48, 44];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const shortDate = (d: string) => {
  const [, m, day] = d.split('-').map(Number);
  return `${MONTHS[m - 1]} ${day}`;
};
const VISITORS = `calculator visits ${shortDate(usage.window.from)} to ${shortDate(usage.window.to)}, ${usage.window.to.slice(0, 4)}`;

const tables = takeHomeTables();
const T60: TakeHomeTable = tables[DEFAULT_BRACKET]; // $60,000
const T40: TakeHomeTable = tables['30-50k']; // $40,000
const T100: TakeHomeTable = tables['90-120k']; // $100,000
const boards = buildBoards(usage);

type Tok = { text: string; hi: boolean };

/** Tokens to a rich line: even items ink, odd items red; spaces stay on the ink side. */
function toLine(toks: Tok[]): string[] {
  const items: string[] = [''];
  toks.forEach((t, i) => {
    const last = items.length - 1;
    const lastHi = last % 2 === 1;
    if (t.hi === lastHi) items[last] += (i ? ' ' : '') + t.text;
    else if (t.hi) {
      if (i) items[last] += ' ';
      items.push(t.text);
    } else items.push((i ? ' ' : '') + t.text);
  });
  return items;
}

const width = (items: string[], size: number) => measure(items.join(''), 'display', size);

function wrapTokens(toks: Tok[], size: number): Tok[][] {
  const lines: Tok[][] = [];
  let cur: Tok[] = [];
  for (const t of toks) {
    const next = [...cur, t];
    if (cur.length && width(toLine(next), size) > MAX_W) {
      lines.push(cur);
      cur = [t];
    } else cur = next;
  }
  if (cur.length) lines.push(cur);
  return lines;
}

/** Name on line one, then prefix + red rank + suffix on at most two lines. */
function buildHead(name: string, prefix: string, hi: string, suffix: string): string[][] {
  const words = (s: string): Tok[] => s.split(' ').filter(Boolean).map((text) => ({ text, hi: false }));
  const toks = [...words(prefix), { text: hi, hi: true }, ...words(suffix)];
  for (const s of SIZES) {
    if (width([name], s) > MAX_W) continue;
    const lines = wrapTokens(toks, s);
    if (lines.length <= 2 && lines.every((l) => width(toLine(l), s) <= MAX_W)) return [[name], ...lines.map(toLine)];
  }
  throw new Error(`headline does not fit in 3 lines: ${name} / ${prefix}${hi}${suffix}`);
}

function takeHomeTile(t: TakeHomeTable, code: ProvinceCode): [string, string] {
  const row = t.rows.find((r) => r.code === code);
  if (!row) throw new Error(`no take-home row for ${code}`);
  return [
    `Keep ${formatMoney(row.net)} of ${formatMoney(t.salary)}`,
    `After tax, CPP or QPP and EI in ${row.name}, #${row.rank} of ${t.rows.length}`,
  ];
}

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const findingTile = (f: Finding): [string, string] => [
  `${f.display}${f.id === 'provinces' ? ' residents' : ''}, #${f.rank} of ${f.of}`,
  `${f.who}: ${f.note}`,
];

async function placeCover(place: Place) {
  const findings = placeFindings(boards, place);
  const top = leadFinding(findings);
  let head: string[][];
  let sub: string;
  if (top) {
    const prefix = top.who === place.name ? 'Ranks ' : `${top.who} ranks `;
    head = buildHead(place.name, prefix, findingRank(top), ` ${top.unit} ${top.what}`);
    sub = `${top.display}. ${capital(top.note)}, among our pay calculator visitors.`;
  } else {
    const row = T60.rows.find((r) => r.code === place.code);
    if (!row) throw new Error(`no take-home row for ${place.code}`);
    const where = row.name === place.name ? '' : ` in ${row.name}`;
    head = buildHead(place.name, `On ${formatMoney(T60.salary)} you keep`, formatMoney(row.net), where);
    sub = `#${row.rank} of ${T60.rows.length} provinces and territories, after income tax, CPP or QPP, and EI. 2026 rates.`;
  }
  // Take-home tiles are engine figures; usage tiles only join in pairs, and the label says which is which.
  const extra = findings.filter((f) => f !== top).slice(0, 2);
  const withUsage = extra.length === 2;
  const tiles: [string, string][] = [
    takeHomeTile(top ? T60 : T40, place.code),
    takeHomeTile(T100, place.code),
    ...(withUsage ? extra.map(findingTile) : []),
  ];
  const slug = `rankings-2026-${place.slug}`;
  await newsCover(slug, { head, sub, label: withUsage ? `Take-home pay, and ${VISITORS}` : 'Take-home pay, 2026 rates', tiles });
  console.log(`public/blog/covers/${slug}.png`);
}

async function mainCover() {
  const row = (id: string) => {
    const r = boards.find((d) => d.id === id)?.rows[0];
    if (!r) throw new Error(`no leader for ${id}`);
    return r;
  };
  const first = T60.rows[0];
  const last = T60.rows[T60.rows.length - 1];
  const slug = 'rankings-2026-canada';
  await newsCover(slug, {
    head: [['How does your pay'], ['', 'stack up?']],
    sub: 'Take-home pay, overtime and more, ranked by province and city.',
    label: `Take-home pay, and ${VISITORS}`,
    tiles: [
      [`Most kept: ${first.name}`, `${formatMoney(first.net)} of a ${formatMoney(T60.salary)} salary`],
      [`Least kept: ${last.name}`, `${formatMoney(last.net)} of a ${formatMoney(T60.salary)} salary`],
      [`Most overtime: ${row('overtime').label}`, `${row('overtime').display} of hourly visits`],
      [`Checked pay most: ${row('provinces').label}`, `${row('provinces').display} residents`],
    ],
  });
  console.log(`public/blog/covers/${slug}.png`);
}

await mainCover();
for (const place of PLACES) await placeCover(place);
console.log(PLACES.length + 1, 'covers');

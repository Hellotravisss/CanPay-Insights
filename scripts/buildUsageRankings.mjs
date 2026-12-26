#!/usr/bin/env node
/**
 * Builds public/data/rankings/canada-usage-2026.json: the year-end leaderboards
 * drawn from how people used the calculator. Aggregates only; nothing in the
 * output can be traced to a visit.
 *
 *   node scripts/buildUsageRankings.mjs [--to YYYY-MM-DD]
 *
 * Reads production D1 through wrangler (needs ~/.canpay-secrets/cf-api-token).
 * The output is a dated snapshot: the page renders the file, never the database,
 * so a number a journalist quotes on Monday is still there on Friday.
 *
 * Rules, each one learnt from a default value that once posed as a choice:
 *  - One VISIT counts once (its last calculation holds its inputs, its first
 *    holds the time it started). Counting calculations lets one person who
 *    clicks forty times move a city.
 *  - Province defaults to Ontario in the form. A visitor in BC "calculating
 *    Ontario" is mostly someone who never touched the menu, so every
 *    per-province behaviour is measured on visits that are IN the province and
 *    calculating THAT province.
 *  - There is no "priced a move" board. The first draft had one, led by BC to
 *    Alberta (68 visits); 44 of the 54 with a clock were on Alberta time. They
 *    were Albertans whose provider resolves to Vancouver. So a visit whose
 *    device clock contradicts its province is left out of everything here.
 *  - Shift start (9), days (5), hours (7.5) and RRSP (none) are form defaults
 *    and are not ranked. The default week has no overtime and no
 *    weekend day, so either one means the visitor changed the schedule: those
 *    two are ranked. Overtime is derived from hours by each province's rule.
 *  - Income is only read from visits that changed the opening wage
 *    (wage_edited = 1), which is recorded from INCOME_FROM on.
 *  - Location comes from the network connection (city level, approximate).
 *    A city whose visits are crowded into a burst (BURST_SHARE of them inside
 *    any BURST_DAYS window) is dropped and named on the page. Rivière-Rouge QC
 *    (Nov 29 on) and Lloydminster AB (Dec 9 on) were the first two: the
 *    signature of an internet provider whose addresses resolve to one point,
 *    not of a town discovering payroll in a week.
 *  - A row is published only if it rests on MIN_SHARE visits or more.
 *  - Rows too close to call share a rank (see rank()): the first draft ranked
 *    five cities 1 to 5 on incomes when chance alone could have reordered them.
 *  - No board counts visits (cities by visits, visits per resident): those say
 *    how known this site is somewhere, not anything about pay there.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';

const MIN_BURST = 20;
const MIN_SHARE = 50;
// The "where does my pay sit" comparison splits a group seven ways, so it needs a bigger group.
const MIN_COMPARE = 100;
// The 2026 pages (NextYear.tsx) promise that a calculation made after the 2026 boards closed counts
// toward 2027, so the 2027 boards must start on the day after the published 2026 window ends.
const FROM = '2026-08-07';
// wage_edited exists from this date. Earlier hourly visits cannot be told from the untouched
// default, and keeping only their annual-salary neighbours would tilt the income boards upward.
const INCOME_FROM = '2026-11-02';
const MIN_CLOCK = 20;
const arg = process.argv.indexOf('--to');
const vancouver = (d) => d.toLocaleDateString('en-CA', { timeZone: 'America/Vancouver' });
const TO = arg > 0 ? process.argv[arg + 1] : vancouver(new Date(Date.now() - 864e5));

const NAME = { NL: 'Newfoundland and Labrador', PE: 'Prince Edward Island', NS: 'Nova Scotia', NB: 'New Brunswick', QC: 'Quebec', ON: 'Ontario', MB: 'Manitoba', SK: 'Saskatchewan', AB: 'Alberta', BC: 'British Columbia', YT: 'Yukon', NT: 'Northwest Territories', NU: 'Nunavut' };
const CODE = Object.fromEntries(Object.entries(NAME).map(([c, n]) => [n, c]));
// Former municipalities of Toronto that the network database names on their own.
const TORONTO = new Set(['Willowdale', 'North York', 'Scarborough', 'Etobicoke', 'East York', 'York']);
const BURST_DAYS = 14;
const BURST_SHARE = 0.75;
const BRACKETS = ['under-30k', '30-50k', '50-70k', '70-90k', '90-120k', '120-160k', '160k-plus'];
const HIGH = new Set(['90-120k', '120-160k', '160k-plus']);
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// ── read ────────────────────────────────────────────────────────────────────
const env = { ...process.env, CLOUDFLARE_API_TOKEN: readFileSync(`${homedir()}/.canpay-secrets/cf-api-token`, 'utf8').trim(), CLOUDFLARE_ACCOUNT_ID: '57c07cd8dc7cb3f2feb1cbafb4c351b8' };
const d1 = (sql) => {
  const out = JSON.parse(execFileSync('npx', ['wrangler', 'd1', 'execute', 'canpay', '--remote', '--json', '--command', sql], { env, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }));
  if (!Array.isArray(out)) throw new Error(JSON.stringify(out).slice(0, 500));
  return out[0].results;
};
const COLS = 'id,created_at,session_id,mode,province,income_bracket,region,city,local_hour,local_dow,wage_edited,ot_hours_bucket,works_weekend';
// created_at is UTC; the window is Vancouver dates, so pad and filter after.
const rows = [];
for (let last = 0; ;) {
  const page = d1(`SELECT ${COLS} FROM events WHERE excluded IS NOT 1 AND product_interest IS NULL AND source='web' AND country='CA' AND session_id IS NOT NULL AND created_at >= '${FROM}' AND id > ${last} ORDER BY id LIMIT 5000`);
  if (!page.length) break;
  rows.push(...page); last = page.at(-1).id;
}
const inWindow = rows.filter((r) => { const d = vancouver(new Date(r.created_at)); return d >= FROM && d <= TO; });

// ── visits ──────────────────────────────────────────────────────────────────
const byVisit = new Map();
for (const r of inWindow) {
  const v = byVisit.get(r.session_id);
  if (!v) byVisit.set(r.session_id, { first: r, last: r });
  else v.last = r; // rows arrive in id order
}
const place = (r) => (r.region === 'ON' && TORONTO.has(r.city) ? 'Toronto' : r.city);
// Burst check, per city: the most visits any BURST_DAYS window holds, against the city's total.
const dayNo = (iso) => Math.floor(new Date(`${vancouver(new Date(iso))}T00:00:00Z`).getTime() / 864e5);
const cityDays = new Map();
for (const { first } of byVisit.values()) {
  if (!first.city || !(first.region in NAME)) continue;
  const k = `${place(first)}|${first.region}`;
  (cityDays.get(k) ?? cityDays.set(k, []).get(k)).push(dayNo(first.created_at));
}
const dropped = [];
for (const [k, ds] of cityDays) {
  if (ds.length < MIN_BURST) continue;
  ds.sort((a, b) => a - b);
  let best = 0;
  for (let i = 0, j = 0; j < ds.length; j++) { while (ds[j] - ds[i] >= BURST_DAYS) i++; best = Math.max(best, j - i + 1); }
  if (best / ds.length >= BURST_SHARE) { const [city, code] = k.split('|'); dropped.push({ city, code, n: ds.length, inBurst: best }); }
}
// Clock check: a province's usual UTC offset is the most common one among its own visits,
// taken separately on each side of the autumn clock change. Too few visits: no check.
const offset = (r) => (r.local_hour === null ? null : ((r.local_hour - Number(r.created_at.slice(11, 13)) + 36) % 24) - 12);
const clockKey = (r) => `${r.region}|${r.created_at < '2026-11-01T06' ? 'summer' : 'winter'}`;
const offsets = new Map();
for (const { first } of byVisit.values()) {
  const o = offset(first);
  if (o === null || !(first.region in NAME) || first.region === 'NL') continue; // NL runs on a half hour
  const m = offsets.get(clockKey(first)) ?? offsets.set(clockKey(first), new Map()).get(clockKey(first));
  m.set(o, (m.get(o) ?? 0) + 1);
}
const usualOffset = new Map([...offsets].filter(([, m]) => [...m.values()].reduce((a, b) => a + b, 0) >= MIN_CLOCK)
  .map(([k, m]) => [k, [...m].sort((a, b) => b[1] - a[1])[0][0]]));
const clockDisagrees = (r) => offset(r) !== null && usualOffset.has(clockKey(r)) && offset(r) !== usualOffset.get(clockKey(r));
const isDropped = (r) => dropped.some((d) => d.city === place(r) && d.code === r.region);
const located = [...byVisit.values()].filter(({ last }) => last.region in NAME && !isDropped(last));
const visits = located
  .filter(({ first }) => !clockDisagrees(first))
  .map(({ first, last }) => ({ ...last, city: place(last), startHour: first.local_hour, startDow: first.local_dow }));
const clockDropped = located.length - visits.length;
const typedIncome = (v) => v.wage_edited === 1 && vancouver(new Date(v.created_at)) >= INCOME_FROM;
const home = (v) => CODE[v.province] === v.region;

const pct = (a, b) => Math.round((1000 * a) / b) / 10;
const count = (xs, key) => xs.reduce((m, x) => m.set(key(x), (m.get(key(x)) ?? 0) + 1), new Map());
const median = (vs) => {
  const c = count(vs, (v) => v.income_bracket);
  let acc = 0;
  for (const b of BRACKETS) { acc += c.get(b) ?? 0; if (acc >= vs.length / 2) return b; }
  return null;
};
// Rows sort by share. A row shares the rank of the group above it unless its gap to the first row
// of that group is at least 1.96 standard errors: 1, 2, 2, 2, 5. With `total` the rows split one
// group (days of the week); without it each row is a sample of its own.
const gapSE = (a, b, total) => {
  const p = a.share / 100, q = b.share / 100;
  return 100 * Math.sqrt(total ? (p + q - (p - q) ** 2) / total : (p * (1 - p)) / a.n + (q * (1 - q)) / b.n);
};
const rank = (rs, total) => {
  let head = 0;
  return rs.sort((a, b) => b.share - a.share || b.n - a.n).map((r, i, all) => {
    if (i && all[head].share - r.share >= 1.96 * gapSE(all[head], r, total)) head = i;
    return { rank: head + 1, ...r };
  });
};
const cityLabel = (c, p) => `${c}, ${p}`;

// ── boards ──────────────────────────────────────────────────────────────────
const byCity = count(visits.filter((v) => v.city), (v) => `${v.city}|${v.region}`);
const cityRows = [...byCity.keys()].map((k) => { const [city, code] = k.split('|'); return { city, code, label: cityLabel(city, code) }; });

const cityBoard = (filter, measure) => rank(cityRows.map((c) => {
  const vs = visits.filter((v) => v.city === c.city && v.region === c.code && filter(v));
  return vs.length >= MIN_SHARE ? { label: c.label, code: c.code, n: vs.length, ...measure(vs) } : null;
}).filter(Boolean));
const cityHighIncome = cityBoard(typedIncome, (vs) => ({ share: pct(vs.filter((v) => HIGH.has(v.income_bracket)).length, vs.length), median: median(vs) }));
const citySalaried = cityBoard(() => true, (vs) => ({ share: pct(vs.filter((v) => v.mode === 'annual').length, vs.length) }));

const provinceBoard = (field, isYes) => rank(Object.keys(NAME).map((code) => {
  const vs = visits.filter((v) => v.region === code && home(v) && v[field] !== null && v[field] !== undefined);
  return vs.length >= MIN_SHARE ? { code, name: NAME[code], n: vs.length, share: pct(vs.filter(isYes).length, vs.length) } : null;
}).filter(Boolean));
const provinceOvertime = provinceBoard('ot_hours_bucket', (v) => v.ot_hours_bucket !== '0');
const provinceWeekend = provinceBoard('works_weekend', (v) => v.works_weekend === 1);

// For each bracket, the share of typed incomes strictly above it: what a reader who picks
// that bracket is shown. Only cumulative shares are published, never a bracket's own count.
const above = (vs) => BRACKETS.map((b, i) => ({ bracket: b, abovePct: pct(vs.filter((v) => BRACKETS.indexOf(v.income_bracket) > i).length, vs.length) }));
const typedAll = visits.filter(typedIncome);
const incomeCompare = {
  all: { n: typedAll.length, above: above(typedAll) },
  provinces: Object.keys(NAME).map((code) => {
    const vs = typedAll.filter((v) => v.region === code && home(v));
    return vs.length >= MIN_COMPARE ? { code, name: NAME[code], n: vs.length, above: above(vs) } : null;
  }).filter(Boolean),
};

const timed = visits.filter((v) => v.startDow !== null && v.startHour !== null);
const days = rank(DAYS.map((day, i) => { const n = timed.filter((v) => v.startDow === i).length; return { day, n, share: pct(n, timed.length) }; }), timed.length);
const hours = Array.from({ length: 24 }, (_, h) => ({ hour: h, n: timed.filter((v) => v.startHour === h).length }));
const peak = hours.reduce((a, b) => (b.n > a.n ? b : a));

const out = {
  updated: vancouver(new Date()),
  window: { from: FROM, to: TO },
  visits: visits.length,
  calculations: (() => { const kept = new Set(visits.map((v) => v.session_id)); return inWindow.filter((r) => kept.has(r.session_id)).length; })(),
  sample: 'People who chose to use the CanPay Insights calculator on the web, not a random sample of Canadians. It leans Ontario, Alberta and BC, and toward people who are checking a job offer, a raise or a paycheque. Read every board as "among visitors", never as "Canadians".',
  rules: {
    visit: 'One visit (one page load) counts once, whatever number of calculations it made. Inputs are read from its last calculation, time from its first.',
    minimums: `A row needs ${MIN_SHARE} visits or more; the pay comparison needs ${MIN_COMPARE} typed incomes in a province, otherwise it uses all provinces together. Rows below that are left out, not rounded up.`,
    ties: 'Places share a rank when the gap between them is small enough to be chance: less than 1.96 standard errors from the first place in the group. When a whole board is that close, it shows no ranks.',
    location: `Location is the approximate city of the network connection, resolved at the edge and never stored as an address. Toronto includes Willowdale, North York, Scarborough, Etobicoke, East York and York. A city is left out when ${BURST_SHARE * 100}% or more of its visits fall inside any ${BURST_DAYS} days: that is the pattern of an internet provider whose addresses resolve to one point, not of local interest. Left out this time: ${dropped.map((d) => `${d.city} (${d.code}, ${d.inBurst} of ${d.n} visits)`).join('; ') || 'none'}. A visit is also left out when its device clock disagrees with its province (${clockDropped} visits), because some providers place Alberta customers in Vancouver. The same slip between two provinces on one clock, such as Ontario and Quebec, cannot be seen this way.`,
    income: 'Income figures use visits from November 2, 2026 on, when the calculator began to record whether the opening wage had been changed, and only visits that changed it.',
    defaults: 'The province menu starts on Ontario, so behaviour by province uses only visits located in that province and calculating it. Shift start time, days per week and hours per day start on common defaults and are not ranked.',
  },
  droppedPlaces: dropped,
  incomeCompare,
  boards: { cityHighIncome, citySalaried, provinceOvertime, provinceWeekend, days, peakHour: peak.hour, hours },
};
writeFileSync('public/data/rankings/canada-usage-2026.json', JSON.stringify(out, null, 2) + '\n');
console.log(`visits ${out.visits} · calculations ${out.calculations} · ${FROM}..${TO}`);
for (const [k, b] of Object.entries(out.boards)) if (Array.isArray(b)) console.log(k.padEnd(20), b.length, 'rows ·', JSON.stringify(b[0]));

import data from '../public/data/rankings/canada-usage-2026.json';

/**
 * The year-end usage leaderboards as the page reads them. Every figure comes
 * from the published file; the page adds no number of its own beyond sums of
 * the rows it shows. The take-home board is the one exception: its numbers
 * come from the tax engine (lib/takeHomeRanking.ts, server side) and only its
 * types and the pure board builder live here.
 *
 * Board definitions (order, anchors, headlines, notes) live here as pure data
 * so the server render and the client explorer build exactly the same boards.
 */

export type Bracket = 'under-30k' | '30-50k' | '50-70k' | '70-90k' | '90-120k' | '120-160k' | '160k-plus';

export type CityIncomeRow = { rank: number; label: string; code: string; n: number; share: number; median: Bracket };
export type CityShareRow = { rank: number; label: string; code: string; n: number; share: number };
export type ProvinceShareRow = { rank: number; code: string; name: string; n: number; share: number };
export type DayRow = { rank: number; day: string; n: number; share: number };
export type HourRow = { hour: number; n: number };
export type DroppedPlace = { city: string; code: string; n: number; inBurst: number };

export type IncomeAbove = { bracket: Bracket; abovePct: number };
export type IncomeCompareGroup = { n: number; above: IncomeAbove[] };
export type IncomeCompareProvince = IncomeCompareGroup & { code: string; name: string };

export type UsageRules = {
  visit: string;
  minimums: string;
  location: string;
  income: string;
  defaults: string;
  ties: string;
};

export type Usage = {
  updated: string;
  window: { from: string; to: string };
  visits: number;
  calculations: number;
  sample: string;
  rules: UsageRules;
  droppedPlaces: DroppedPlace[];
  incomeCompare: {
    all: IncomeCompareGroup;
    provinces: IncomeCompareProvince[];
  };
  boards: {
    cityHighIncome: CityIncomeRow[];
    citySalaried: CityShareRow[];
    provinceOvertime: ProvinceShareRow[];
    provinceWeekend: ProvinceShareRow[];
    days: DayRow[];
    peakHour: number;
    hours: HourRow[];
  };
};

export const usage = data as unknown as Usage;

export const DATA_PATH = '/data/rankings/canada-usage-2026.json';

/* ------------------------------------------------------------------ */
/* Provinces, territories and calculator pages                         */
/* ------------------------------------------------------------------ */

export type ProvinceCode =
  | 'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NT' | 'NS' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT';

/** The 13 provinces and territories, alphabetical by name. */
export const PROVINCES: { code: ProvinceCode; name: string }[] = [
  { code: 'AB', name: 'Alberta' },
  { code: 'BC', name: 'British Columbia' },
  { code: 'MB', name: 'Manitoba' },
  { code: 'NB', name: 'New Brunswick' },
  { code: 'NL', name: 'Newfoundland and Labrador' },
  { code: 'NT', name: 'Northwest Territories' },
  { code: 'NS', name: 'Nova Scotia' },
  { code: 'NU', name: 'Nunavut' },
  { code: 'ON', name: 'Ontario' },
  { code: 'PE', name: 'Prince Edward Island' },
  { code: 'QC', name: 'Quebec' },
  { code: 'SK', name: 'Saskatchewan' },
  { code: 'YT', name: 'Yukon' },
];

/** Calculator page slug per province, used as `/${slug}`. */
export const CALCULATOR_SLUG: Record<ProvinceCode, string> = {
  ON: 'ontario-paycheck-calculator',
  BC: 'bc-paycheck-calculator',
  AB: 'alberta-paycheck-calculator',
  QC: 'quebec-paycheck-calculator',
  MB: 'manitoba-paycheck-calculator',
  SK: 'saskatchewan-paycheck-calculator',
  NS: 'nova-scotia-paycheck-calculator',
  NB: 'new-brunswick-paycheck-calculator',
  NL: 'newfoundland-paycheck-calculator',
  PE: 'pei-paycheck-calculator',
  YT: 'yukon-paycheck-calculator',
  NT: 'northwest-territories-paycheck-calculator',
  NU: 'nunavut-paycheck-calculator',
};

export const isProvinceCode = (v: string): v is ProvinceCode => PROVINCES.some((p) => p.code === v);

export const provinceName = (code: ProvinceCode): string =>
  PROVINCES.find((p) => p.code === code)?.name ?? code;

/* ------------------------------------------------------------------ */
/* Pay brackets                                                        */
/* ------------------------------------------------------------------ */

export const BRACKETS: Bracket[] = ['under-30k', '30-50k', '50-70k', '70-90k', '90-120k', '120-160k', '160k-plus'];

export const DEFAULT_BRACKET: Bracket = '50-70k';

export const isBracket = (v: string): v is Bracket => (BRACKETS as string[]).includes(v);

const BRACKET_LABEL: Record<Bracket, string> = {
  'under-30k': 'under $30k',
  '30-50k': '$30k to $50k',
  '50-70k': '$50k to $70k',
  '70-90k': '$70k to $90k',
  '90-120k': '$90k to $120k',
  '120-160k': '$120k to $160k',
  '160k-plus': '$160k+',
};

/** "70-90k" to "$70k to $90k"; an unknown key is returned as is rather than hidden. */
export const formatBracket = (b: Bracket | string): string => BRACKET_LABEL[b as Bracket] ?? b;

/* ------------------------------------------------------------------ */
/* Take-home tables (built server side by lib/takeHomeRanking.ts)      */
/* ------------------------------------------------------------------ */

export type TakeHomeRow = { rank: number; code: ProvinceCode; name: string; net: number; keptPct: number };
export type TakeHomeTable = { salary: number; rows: TakeHomeRow[] };
export type TakeHomeTables = Record<Bracket, TakeHomeTable>;

/* ------------------------------------------------------------------ */
/* Formatting                                                          */
/* ------------------------------------------------------------------ */

const intFormat = new Intl.NumberFormat('en-CA');
export const formatInt = (n: number): string => intFormat.format(n);

/** 47123 to "$47,123" */
export const formatMoney = (n: number): string => `$${formatInt(Math.round(n))}`;

/** 37 to "37.0%", 45.8 to "45.8%" */
export const formatPct = (v: number): string => `${v.toFixed(1)}%`;

/** 25 to "1 in 4", 41.3 to "4 in 10": the nearest simple fraction, always said with "about". */
export function plainShare(v: number): string {
  const steps: [number, string][] = [
    [5, '1 in 20'], [10, '1 in 10'], [100 / 6, '1 in 6'], [20, '1 in 5'], [25, '1 in 4'], [30, '3 in 10'],
    [100 / 3, '1 in 3'], [40, '4 in 10'], [50, 'half'], [60, '6 in 10'], [200 / 3, '2 in 3'], [75, '3 in 4'],
  ];
  return steps.reduce((a, b) => (Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a))[1];
}

/** 16 to "4 p.m.", 0 to "12 a.m.", 12 to "12 p.m." */
export const formatHour = (h: number): string => {
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12} ${h < 12 ? 'a.m.' : 'p.m.'}`;
};

/** "2026-12-17" to "December 17, 2026" */
export const longDate = (d: string): string =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const sumN = (rows: { n: number }[]): number => rows.reduce((s, r) => s + r.n, 0);

/* ------------------------------------------------------------------ */
/* Cities                                                              */
/* ------------------------------------------------------------------ */

export type CityOption = { city: string; code: string; label: string };

/** Lower case, accents and extra spaces removed: "Montréal" and "montreal" match. */
export const foldName = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

/** Parts of Toronto counted as Toronto, as stated in rules.location. */
const TORONTO_PARTS = ['willowdale', 'north york', 'scarborough', 'etobicoke', 'east york', 'york'];

const stripCode = (label: string, code: string): string =>
  label.endsWith(`, ${code}`) ? label.slice(0, label.length - code.length - 2) : label;

/** Every city that appears in at least one city board, sorted by name (deterministic). */
export function cityOptions(u: Usage): CityOption[] {
  const seen = new Map<string, CityOption>();
  const add = (label: string, code: string) => {
    if (seen.has(label)) return;
    seen.set(label, { city: stripCode(label, code), code, label });
  };
  u.boards.cityHighIncome.forEach((r) => add(r.label, r.code));
  u.boards.citySalaried.forEach((r) => add(r.label, r.code));
  return Array.from(seen.values()).sort((a, b) => {
    const x = foldName(a.city);
    const y = foldName(b.city);
    if (x !== y) return x < y ? -1 : 1;
    return a.code < b.code ? -1 : a.code > b.code ? 1 : 0;
  });
}

/** Finds a board city by name inside one province; undefined when it is not on any board. */
export function findCity(options: CityOption[], code: string, name: string | null | undefined): CityOption | undefined {
  if (!name) return undefined;
  let key = foldName(name);
  if (code === 'ON' && TORONTO_PARTS.includes(key)) key = 'toronto';
  return options.find((o) => o.code === code && foldName(o.city) === key);
}

/* ------------------------------------------------------------------ */
/* Board definitions                                                   */
/* ------------------------------------------------------------------ */

export type BoardRow = {
  key: string;
  rank: number;
  label: string;
  value: number;
  display: string;
  sub?: string;
  /** visits behind the value, for boards built from visits */
  n?: number;
};

/** What a board's row keys refer to: province code, city label, or day name. */
export type BoardScope = 'province' | 'city' | 'days';

export type BoardDef = {
  id: string;
  nav: string;
  short: string;
  scope: BoardScope;
  kicker: string;
  headline: string;
  measure: string;
  rows: BoardRow[];
  note: string;
};

/** Share across every row, weighted by visits. Used where the top rows are too close to name a leader. */
const overallShare = (rows: { n: number; share: number }[]): number =>
  rows.reduce((t, r) => t + r.n * r.share, 0) / sumN(rows);

/** Days and hours are a close race at the top, so the headline names the part of the week, not one day or hour. */
function whenHeadline(b: Usage['boards']): string {
  const lowest = b.days.slice(-2).map((d) => d.day);
  const block = (from: number) => sumN(b.hours.filter((h) => h.hour >= from && h.hour < from + 6));
  const weekday = lowest.includes('Saturday') && lowest.includes('Sunday');
  const afternoon = [0, 6, 18].every((h) => block(12) > block(h));
  return weekday && afternoon
    ? 'Pay gets checked most on weekdays and in the afternoon'
    : `${b.days[0].day} and ${formatHour(b.peakHour)} are when pay gets checked most`;
}

/** Too close to call from first to last: such a board shows its shares but no ranks. */
export const allTied = (rows: { rank: number }[]): boolean => rows.length > 1 && rows.every((r) => r.rank === 1);

/** Usage boards in page order: overtime, weekends, salary, incomes, when. */
export function buildBoards(u: Usage): BoardDef[] {
  const b = u.boards;
  const rules = u.rules;
  const out: BoardDef[] = [];

  const o1 = b.provinceOvertime[0];
  if (o1) out.push({
    id: 'overtime',
    nav: 'Overtime',
    short: 'Hours with overtime',
    scope: 'province',
    kicker: 'Whose hours run into overtime',
    headline: b.provinceOvertime[1]?.rank === 1
      ? `About ${plainShare(overallShare(b.provinceOvertime))} visitors paid by the hour had overtime`
      : `About ${plainShare(o1.share)} ${o1.name} visitors paid by the hour had overtime`,
    measure: 'Share of hourly visits whose schedule reached overtime.',
    rows: b.provinceOvertime.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`, n: r.n,
    })),
    note: `${formatInt(sumN(b.provinceOvertime))} visits, each located in the province it calculated. Overtime is worked out from the hours entered, by each province's own rule, so a province that counts it by the day shows more than one that counts only by the week.`,
  });

  const w1 = b.provinceWeekend[0];
  if (w1) out.push({
    id: 'weekends',
    nav: 'Weekends',
    short: 'Scheduled a weekend',
    scope: 'province',
    kicker: 'Who works weekends',
    headline: `About ${plainShare(overallShare(b.provinceWeekend))} visitors scheduled a weekend day`,
    measure: 'Share of visits whose work schedule included Saturday or Sunday.',
    rows: b.provinceWeekend.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`, n: r.n,
    })),
    note: `${formatInt(sumN(b.provinceWeekend))} visits, each located in the province it calculated.`,
  });

  const s1 = b.citySalaried[0];
  if (s1) out.push({
    id: 'salary',
    nav: 'Salary or hourly',
    short: 'On a yearly salary',
    scope: 'city',
    kicker: 'Salary or hourly',
    headline: `About ${plainShare(overallShare(b.citySalaried))} visitors entered a yearly salary, the rest hourly pay`,
    measure: 'Share of visits that used annual salary; the rest worked from an hourly wage or a timesheet.',
    rows: b.citySalaried.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`, n: r.n,
    })),
    note: `${formatInt(sumN(b.citySalaried))} visits across the ${b.citySalaried.length} listed cities.`,
  });

  const i1 = b.cityHighIncome[0];
  const above70 = u.incomeCompare.all.above.find((a) => a.bracket === '70-90k');
  if (i1) out.push({
    id: 'incomes',
    nav: 'Incomes',
    short: 'Incomes of $90,000+',
    scope: 'city',
    kicker: 'Where visitors typed the highest incomes',
    headline: above70
      ? `About ${plainShare(above70.abovePct)} visitors who typed their pay typed $90,000 or more`
      : `${i1.label}: ${formatPct(i1.share)} of typed incomes were $90,000 or more`,
    measure: 'Share of income entries that came to $90,000 a year or more, with the median bracket under each city.',
    rows: b.cityHighIncome.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.share, display: formatPct(r.share),
      sub: `Median ${formatBracket(r.median)}, ${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.cityHighIncome))} visits with a typed income. ${rules.income}`,
  });

  const d1 = b.days[0];
  if (d1) out.push({
    id: 'when',
    nav: 'When',
    short: 'When',
    scope: 'days',
    kicker: 'When visitors check their pay',
    headline: whenHeadline(b),
    measure: "Share of visits by day of the week, in local time, from each visit's first calculation.",
    rows: b.days.map((r) => ({
      key: r.day, rank: r.rank, label: r.day, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`, n: r.n,
    })),
    note: `${formatInt(sumN(b.days))} visits.`,
  });

  return out;
}

/** The take-home board for one salary; the explorer puts it first. */
export function takeHomeBoard(table: TakeHomeTable): BoardDef {
  const s = formatMoney(table.salary);
  const first = table.rows[0];
  const last = table.rows[table.rows.length - 1];
  return {
    id: 'take-home',
    nav: 'Take-home',
    short: `Take-home on ${s}`,
    scope: 'province',
    kicker: 'Same pay, different province',
    headline: first
      ? `Same ${s} salary: ${formatMoney(first.net - last.net)} more a year in ${first.name} than in ${last.name}`
      : `Take-home on ${s}`,
    measure: 'A year of pay after income tax, CPP or QPP, EI, and QPIP in Quebec, for a single employee with no other deductions. 2026 rates. Darker tiles keep more.',
    rows: table.rows.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.net, display: formatMoney(r.net),
      sub: `keeps ${formatPct(r.keptPct)}`,
    })),
    note: 'Calculated with our tax engine, so this board does not depend on who visited. Your own credits and deductions change the result.',
  };
}

/** The take-home rank of one province, in the same parts as findingParts. */
export function takeHomeParts(table: TakeHomeTable, code: ProvinceCode): RankParts | undefined {
  const row = table.rows.find((r) => r.code === code);
  if (!row) return undefined;
  return {
    who: row.name, rank: row.rank, caption: `of ${table.rows.length} in take-home pay`,
    figure: formatMoney(row.net), rest: `of a ${formatMoney(table.salary)} salary`,
  };
}

/** The gap that makes the rank matter: "$1,433 less than in Nunavut", or for the top place what the last one loses. */
export function takeHomeGap(table: TakeHomeTable, code: ProvinceCode): string {
  const first = table.rows[0];
  const last = table.rows[table.rows.length - 1];
  const row = table.rows.find((r) => r.code === code);
  if (!row) return '';
  return row.net === first.net
    ? `${formatMoney(row.net - last.net)} more than in ${last.name}`
    : `${formatMoney(first.net - row.net)} less than in ${first.name}`;
}

/** "On $60,000 you keep $47,123 in Alberta, #3 of 13" */
export function takeHomeSentence(table: TakeHomeTable, code: ProvinceCode): string {
  const row = table.rows.find((r) => r.code === code);
  const s = formatMoney(table.salary);
  if (!row) return `Take-home on ${s} in ${provinceName(code)}`;
  return `On ${s} you keep ${formatMoney(row.net)} in ${row.name}, #${row.rank} of ${table.rows.length}`;
}

/* ------------------------------------------------------------------ */
/* Findings for one place                                              */
/* ------------------------------------------------------------------ */

export type Finding = {
  id: string;
  who: string;
  rank: number;
  of: number;
  what: string;
  display: string;
  note: string;
  unit: 'provinces' | 'cities';
  /** another place shares the rank */
  tied: boolean;
  /** every place on the board is tied: no rank is shown */
  noRank: boolean;
  /** first or last by more than chance: the only findings allowed in a headline */
  lead: boolean;
};

/**
 * True when the row is first or last and its gap to the next row is at least
 * 1.96 standard errors, and no other row shares its rank.
 */
function leads(def: BoardDef, i: number): boolean {
  const rows = def.rows;
  const j = i === 0 ? 1 : i === rows.length - 1 ? i - 1 : -1;
  const a = rows[i];
  const b = rows[j];
  if (!a?.n || !b?.n || rows.some((r, k) => k !== i && r.rank === a.rank)) return false;
  const variance = (r: BoardRow) => (r.value * (100 - r.value)) / r.n!;
  return Math.abs(a.value - b.value) / Math.sqrt(variance(a) + variance(b)) >= 1.96;
}

/** Boards that can give a place a finding, in tie-break order. */
const FINDING_ORDER = ['overtime', 'weekends', 'salary', 'incomes'];

const FINDING_META: Record<string, { what: string; note: string }> = {
  overtime: { what: 'for hours that run into overtime', note: 'share of hourly visits with overtime' },
  weekends: { what: 'for weekend work', note: 'share of visits with a weekend day' },
  salary: { what: 'for yearly salaries over hourly pay', note: 'share of visits that entered a yearly salary' },
  incomes: { what: 'for typed incomes of $90,000 or more', note: 'share of typed incomes of $90,000+' },
};

/**
 * Where a place stands on each usage board. Province boards always report the
 * province (never credited to a city); city boards report the city. Clear
 * leaders and clear last places first, then board order.
 */
export function placeFindings(boards: BoardDef[], place: Place): Finding[] {
  const found: (Finding & { order: number })[] = [];
  FINDING_ORDER.forEach((id, order) => {
    const def = boards.find((d) => d.id === id);
    const meta = FINDING_META[id];
    if (!def || !meta) return;
    let key: string;
    let who: string;
    if (def.scope === 'province') {
      key = place.code;
      who = provinceName(place.code);
    } else if (def.scope === 'city') {
      if (!place.cityLabel) return;
      key = place.cityLabel;
      who = place.name;
    } else {
      return;
    }
    const i = def.rows.findIndex((r) => r.key === key);
    const row = def.rows[i];
    if (!row) return;
    found.push({
      id, who, rank: row.rank, of: def.rows.length, what: meta.what, display: row.display, note: meta.note,
      unit: def.scope === 'city' ? 'cities' : 'provinces', lead: leads(def, i), order,
      tied: def.rows.some((r, k) => k !== i && r.rank === row.rank), noRank: allTied(def.rows),
    });
  });
  return found
    .sort((a, b) => Number(b.lead) - Number(a.lead) || a.order - b.order)
    .map(({ order: _order, ...f }) => f);
}

/** The finding fit for a headline, if any; otherwise the take-home sentence is used. */
export const leadFinding = (findings: Finding[]): Finding | undefined => findings.find((f) => f.lead);

/** The rank part alone: "first of 5", "last of 7" or "#3 of 13". */
export function findingRank(f: Finding): string {
  if (f.rank === 1) return `first of ${f.of}`;
  if (f.rank === f.of) return `last of ${f.of}`;
  return `#${f.rank} of ${f.of}`;
}

export function findingSentence(f: Finding): string {
  return `${f.who} ranks ${findingRank(f)} ${f.unit} ${f.what}`;
}

/**
 * The same finding set as a very large rank: "Alberta ranks" / 1 / "of 5 provinces for overtime",
 * then one sentence on the figure. Used by the first card and the share images.
 */
const FINDING_PARTS: Record<string, { topic: string; rest: (who: string) => string }> = {
  overtime: { topic: 'for overtime', rest: (w) => `of hourly visits in ${w} ran into overtime` },
  weekends: { topic: 'for weekend work', rest: (w) => `of visits in ${w} scheduled a weekend day` },
  salary: { topic: 'for yearly salaries', rest: (w) => `of visits in ${w} entered a yearly salary` },
  incomes: { topic: 'for incomes of $90,000+', rest: (w) => `of incomes typed in ${w} were $90,000+` },
};

export type RankParts = { who: string; rank: number; caption: string; figure: string; rest: string };

export function findingParts(f: Finding): RankParts {
  const p = FINDING_PARTS[f.id];
  if (!p) throw new Error(`no rank wording for board ${f.id}`);
  return {
    who: f.who, rank: f.rank, caption: `of ${f.of} ${f.unit} ${p.topic}`,
    figure: f.display, rest: p.rest(f.who),
  };
}

/** The lead finding as a sentence, or the take-home sentence when nothing stands out. */
export function placeHeadline(boards: BoardDef[], place: Place, table: TakeHomeTable): string {
  const f = leadFinding(placeFindings(boards, place));
  return f ? findingSentence(f) : takeHomeSentence(table, place.code);
}

/* ------------------------------------------------------------------ */
/* Places with their own page                                          */
/* ------------------------------------------------------------------ */

export type Place = { slug: string; name: string; label: string; code: ProvinceCode; cityLabel?: string };

const slugify = (s: string): string => foldName(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function buildPlaces(): Place[] {
  const out: Place[] = [];
  const taken = new Set<string>();
  for (const p of PROVINCES) {
    const slug = slugify(p.name);
    taken.add(slug);
    out.push({ slug, name: p.name, label: p.name, code: p.code });
  }
  for (const c of cityOptions(usage)) {
    if (!isProvinceCode(c.code)) continue;
    let slug = slugify(c.city);
    if (taken.has(slug)) slug = `${slug}-${c.code.toLowerCase()}`;
    taken.add(slug);
    out.push({ slug, name: c.city, label: c.label, code: c.code, cityLabel: c.label });
  }
  return out;
}

/** The 13 provinces and territories, then every board city. */
export const PLACES: Place[] = buildPlaces();

export const placeBySlug = (slug: string): Place | undefined => PLACES.find((p) => p.slug === slug);

/** The city place when cityLabel matches one, else the province place. */
export function placeFor(code: ProvinceCode, cityLabel?: string): Place | undefined {
  if (cityLabel) {
    const c = PLACES.find((p) => p.code === code && p.cityLabel === cityLabel);
    if (c) return c;
  }
  return PLACES.find((p) => p.code === code && !p.cityLabel);
}

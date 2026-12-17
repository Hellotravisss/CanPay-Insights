import data from '../public/data/rankings/canada-usage-2026.json';

/**
 * The year-end usage leaderboards as the page reads them. Every figure comes
 * from the published file; the page adds no number of its own beyond sums of
 * the rows it shows.
 *
 * Board definitions (order, anchors, headlines, notes) live here as pure data
 * so the server render and the client explorer build exactly the same boards.
 */

export type Bracket = 'under-30k' | '30-50k' | '50-70k' | '70-90k' | '90-120k' | '120-160k' | '160k-plus';

export type ProvinceRateRow = { rank: number; code: string; name: string; n: number; perMillion: number };
export type CityVisitsRow = { rank: number; city: string; code: string; label: string; n: number };
export type CityIncomeRow = { rank: number; label: string; code: string; n: number; share: number; median: Bracket };
export type CityShareRow = { rank: number; label: string; code: string; n: number; share: number };
export type ProvinceShareRow = { rank: number; code: string; name: string; n: number; share: number };
export type MoveRow = { rank: number; from: string; to: string; label: string; n: number };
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
  population: string;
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
    provincesPerMillion: ProvinceRateRow[];
    citiesByVisits: CityVisitsRow[];
    cityHighIncome: CityIncomeRow[];
    citySalaried: CityShareRow[];
    provinceOvertime: ProvinceShareRow[];
    provinceWeekend: ProvinceShareRow[];
    moves: MoveRow[];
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
/* Formatting                                                          */
/* ------------------------------------------------------------------ */

const intFormat = new Intl.NumberFormat('en-CA');
export const formatInt = (n: number): string => intFormat.format(n);

/** 37 to "37.0%", 45.8 to "45.8%" */
export const formatPct = (v: number): string => `${v.toFixed(1)}%`;

/** 163.5 to "163.5" */
export const formatRate = (v: number): string => v.toFixed(1);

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
  const add = (label: string, code: string, city?: string) => {
    if (seen.has(label)) return;
    seen.set(label, { city: city ?? stripCode(label, code), code, label });
  };
  u.boards.citiesByVisits.forEach((r) => add(r.label, r.code, r.city));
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
};

/** What a board's row keys refer to: province code, city label, "from>to", or day name. */
export type BoardScope = 'province' | 'city' | 'moves' | 'days';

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

export const moveKey = (from: string, to: string): string => `${from}>${to}`;

/** True when a moves row key has the province as origin or destination. */
export const moveTouches = (key: string, code: string): boolean => key.split('>').includes(code);

export function buildBoards(u: Usage): BoardDef[] {
  const b = u.boards;
  const rules = u.rules;
  const out: BoardDef[] = [];

  const p1 = b.provincesPerMillion[0];
  if (p1) out.push({
    id: 'provinces',
    nav: 'Provinces',
    short: 'Visits per million',
    scope: 'province',
    kicker: "Which province's residents checked their pay most",
    headline: `${p1.name} leads: ${formatRate(p1.perMillion)} visits per million residents`,
    measure: 'Visits located in each province, divided by its population and scaled to one million residents.',
    rows: b.provincesPerMillion.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.perMillion,
      display: `${formatRate(r.perMillion)} per million`, sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.provincesPerMillion))} visits across the ${b.provincesPerMillion.length} listed. Population: ${rules.population}.`,
  });

  const c1 = b.citiesByVisits[0];
  if (c1) out.push({
    id: 'cities',
    nav: 'Cities',
    short: 'Most active cities',
    scope: 'city',
    kicker: 'Most active cities',
    headline: `${c1.label} leads with ${formatInt(c1.n)} visits`,
    measure: 'Visits located in each city, each visit counted once.',
    rows: b.citiesByVisits.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.n, display: `${formatInt(r.n)} visits`,
    })),
    note: `Big cities lead mostly because they are big: this board counts visits, not visits per resident. ${formatInt(sumN(b.citiesByVisits))} visits across the ${b.citiesByVisits.length} listed.`,
  });

  const i1 = b.cityHighIncome[0];
  if (i1) out.push({
    id: 'incomes',
    nav: 'Incomes',
    short: 'Incomes of $90,000+',
    scope: 'city',
    kicker: 'Where visitors typed the highest incomes',
    headline: `${i1.label}: ${formatPct(i1.share)} of typed incomes at $90,000 or more`,
    measure: 'Share of income entries that came to $90,000 a year or more, with the median bracket under each city.',
    rows: b.cityHighIncome.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.share, display: formatPct(r.share),
      sub: `Median ${formatBracket(r.median)}, ${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.cityHighIncome))} visits with a typed income. ${rules.income}`,
  });

  const s1 = b.citySalaried[0];
  if (s1) out.push({
    id: 'salary',
    nav: 'Salary or hourly',
    short: 'Switched to salary',
    scope: 'city',
    kicker: 'Salary or hourly',
    headline: `${s1.label}: ${formatPct(s1.share)} of visits switched to annual salary`,
    measure: 'Share of visits that switched the calculator to annual salary; the rest priced an hourly wage.',
    rows: b.citySalaried.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.citySalaried))} visits across the ${b.citySalaried.length} listed cities.`,
  });

  const o1 = b.provinceOvertime[0];
  if (o1) out.push({
    id: 'overtime',
    nav: 'Overtime',
    short: 'Added overtime',
    scope: 'province',
    kicker: 'Who adds overtime',
    headline: `${o1.name}: ${formatPct(o1.share)} of visits added overtime hours`,
    measure: 'Share of visits that entered any overtime hours.',
    rows: b.provinceOvertime.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.provinceOvertime))} visits, each located in the province it calculated. Overtime starts at zero in the form, so any hours here were typed by the visitor.`,
  });

  const w1 = b.provinceWeekend[0];
  if (w1) out.push({
    id: 'weekends',
    nav: 'Weekends',
    short: 'Scheduled a weekend',
    scope: 'province',
    kicker: 'Who works weekends',
    headline: `${w1.name}: ${formatPct(w1.share)} of visits scheduled a weekend day`,
    measure: 'Share of visits whose work schedule included Saturday or Sunday.',
    rows: b.provinceWeekend.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.provinceWeekend))} visits, each located in the province it calculated.`,
  });

  const m1 = b.moves[0];
  if (m1) out.push({
    id: 'moves',
    nav: 'Moves',
    short: 'Moves priced',
    scope: 'moves',
    kicker: 'Where visitors priced a move',
    headline: `${m1.label}: ${formatInt(m1.n)} visits priced this move`,
    measure: 'Visits located in one province that calculated pay for another.',
    rows: b.moves.map((r) => ({
      key: moveKey(r.from, r.to), rank: r.rank, label: r.label, value: r.n, display: `${formatInt(r.n)} visits`,
    })),
    note: `Ontario is never counted as a destination: the province menu starts on Ontario, so landing on it says nothing about a move. ${formatInt(sumN(b.moves))} visits across the ${b.moves.length} listed moves.`,
  });

  const d1 = b.days[0];
  if (d1) out.push({
    id: 'when',
    nav: 'When',
    short: 'When',
    scope: 'days',
    kicker: 'When visitors check their pay',
    headline: `${d1.day} is the busiest day, with ${formatPct(d1.share)} of visits`,
    measure: "Share of visits by day of the week, in local time, from each visit's first calculation.",
    rows: b.days.map((r) => ({
      key: r.day, rank: r.rank, label: r.day, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.days))} visits.`,
  });

  return out;
}

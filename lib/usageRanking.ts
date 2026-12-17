import data from '../public/data/rankings/canada-usage-2026.json';

/**
 * The year-end usage leaderboards as the page reads them. Every figure comes
 * from the published file; the page adds no number of its own beyond sums of
 * the rows it shows.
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

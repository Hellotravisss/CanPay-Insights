import frozen from '../public/data/rankings/canada-take-home-2026.json';
import { getSalaryFigures } from './salaryFigures';
import {
  BRACKETS, DEFAULT_BRACKET, PROVINCES,
  type Bracket, type ProvinceCode, type TakeHomeRow, type TakeHomeTable, type TakeHomeTables,
} from './usageRanking';

/**
 * Take-home pay on one salary per pay range, ranked across the 13 provinces
 * and territories. The page reads the frozen 2026 file, so the 2027 engine
 * cannot change a page that says "2026 rates"; scripts/buildTakeHomeRanking.ts
 * writes that file. Server side only: it imports the tax engine. Client code gets
 * the finished tables as a prop and imports only the types from usageRanking.
 */

export { DEFAULT_BRACKET };
export type { TakeHomeRow, TakeHomeTable, TakeHomeTables };

export const TAKE_HOME_SALARY: Record<Bracket, number> = {
  'under-30k': 25000,
  '30-50k': 40000,
  '50-70k': 60000,
  '70-90k': 80000,
  '90-120k': 100000,
  '120-160k': 140000,
  '160k-plus': 200000,
};

/** Province slug used by lib/salaryFigures. */
const SEO_SLUG: Record<ProvinceCode, string> = {
  ON: 'ontario',
  BC: 'bc',
  AB: 'alberta',
  QC: 'quebec',
  MB: 'manitoba',
  SK: 'saskatchewan',
  NS: 'nova-scotia',
  NB: 'new-brunswick',
  NL: 'newfoundland',
  PE: 'pei',
  YT: 'yukon',
  NT: 'northwest-territories',
  NU: 'nunavut',
};

/** One salary, every province and territory, sorted by exact net; equal rounded net shares the rank. */
export function takeHomeTable(salary: number): TakeHomeTable {
  const raw = PROVINCES.map((p) => ({
    code: p.code,
    name: p.name,
    exact: getSalaryFigures(salary, SEO_SLUG[p.code]).netAnnual,
  })).sort((a, b) => b.exact - a.exact || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

  let prevNet = Number.NaN;
  let prevRank = 0;
  const rows: TakeHomeRow[] = raw.map((r, i) => {
    const net = Math.round(r.exact);
    const rank = net === prevNet ? prevRank : i + 1;
    prevNet = net;
    prevRank = rank;
    return { rank, code: r.code, name: r.name, net, keptPct: Math.round((r.exact / salary) * 1000) / 10 };
  });
  return { salary, rows };
}

/** The frozen 2026 tables. */
export const takeHomeTables = (): TakeHomeTables => frozen.tables as unknown as TakeHomeTables;

/** Computed from the engine as it is now; only the build script uses it. */
export function computeTakeHomeTables(): TakeHomeTables {
  const out = {} as TakeHomeTables;
  for (const b of BRACKETS) out[b] = takeHomeTable(TAKE_HOME_SALARY[b]);
  return out;
}

/**
 * Where an income sits among tax filers, from the CRA counts per income class
 * in public/data/fsa-income.json (scripts/buildFsaIncome.py). Pure arithmetic,
 * shared by the calculator's neighbourhood prompt and the rankings page.
 */

export type IncomeCounts = { n: number; c: number[] };
export type NationalIncome = IncomeCounts & { year: number; brackets: (number | null)[] };

/**
 * Share of filers (0 to 1) below `income`, interpolated inside its class. The
 * top class ($250,000 and over) has no upper end, so an income in it counts as
 * above the lower classes only: the place shown is never better than the data proves.
 */
export function shareBelow(rec: IncomeCounts, brackets: (number | null)[], income: number): number | null {
  const total = rec.c.reduce((a, b) => a + b, 0);
  if (total <= 0) return null;
  let cum = 0;
  for (let i = 0; i < brackets.length; i++) {
    const lo = i === 0 ? 0 : (brackets[i - 1] as number);
    const hi = brackets[i];
    if (hi === null) break;
    if (income < hi) return (cum + rec.c[i] * Math.max(0, (income - lo) / (hi - lo))) / total;
    cum += rec.c[i];
  }
  return cum / total;
}

/** "Top 13%" for the better half, "more than 32%" for the rest. Both rounded so neither claims too much. */
export type Standing = { kind: 'top' | 'above'; pct: number; cell: number };
export function standing(below: number): Standing {
  const topPct = Math.min(100, Math.max(1, Math.ceil(100 * (1 - below) - 1e-9)));
  return topPct <= 50
    ? { kind: 'top', pct: topPct, cell: topPct }
    : { kind: 'above', pct: 100 - topPct, cell: topPct };
}

export type MyRank = {
  national: Standing;
  /** null: no postal prefix typed, or the CRA publishes nothing for it (then `fsa` is still set) */
  local: Standing | null;
  fsa: string | null;
  year: number;
};

export function rankIncome(national: NationalIncome, income: number, fsa: string | null, rec: IncomeCounts | null): MyRank | null {
  const below = shareBelow(national, national.brackets, income);
  if (below === null) return null;
  const here = rec ? shareBelow(rec, national.brackets, income) : null;
  return { national: standing(below), local: here === null ? null : standing(here), fsa, year: national.year };
}

/** Typed yearly pay to a number; null until it is a plausible year of pay. */
export function parseIncome(text: string): number | null {
  const v = Number(text.replace(/[^\d.]/g, ''));
  return Number.isFinite(v) && v >= 1000 && v < 1e8 ? v : null;
}

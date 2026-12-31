import table from '../public/data/fsa-income.json';
import type { NationalIncome } from './incomePlace';

/** Every postal area in the CRA table added up. Server only: pages pass the result down, not the 190 KB file. */
export function nationalIncome(): NationalIncome {
  const c = table.brackets.map(() => 0);
  for (const rec of Object.values(table.fsa)) rec.c.forEach((v, i) => { c[i] += v; });
  return { n: c.reduce((a, b) => a + b, 0), c, year: table.year, brackets: table.brackets };
}

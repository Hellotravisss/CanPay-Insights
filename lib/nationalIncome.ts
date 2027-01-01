import table from '../public/data/income-rank.json';
import type { NationalIncome } from './incomePlace';

/** The CRA's national row. Server only: pages pass the result down, not the whole file. */
export function nationalIncome(): NationalIncome {
  return { ...table.national, year: table.year, brackets: table.brackets };
}

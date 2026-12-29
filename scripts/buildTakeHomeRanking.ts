/**
 * Freezes the 2026 take-home board: npx tsx scripts/buildTakeHomeRanking.ts
 * Refuses to run once the engine has moved to another tax year.
 */
import { writeFileSync } from 'node:fs';
import * as C from '../constants';
import { computeTakeHomeTables } from '../lib/takeHomeRanking';

if ((C.TAX_YEAR as number) !== 2026) throw new Error(`engine is on ${C.TAX_YEAR}; the 2026 board stays as it is`);
writeFileSync(
  'public/data/rankings/canada-take-home-2026.json',
  JSON.stringify({ taxYear: 2026, source: 'CanPay Insights tax engine', licence: 'CC BY 4.0', tables: computeTakeHomeTables() }, null, 1) + '\n',
);
console.log('public/data/rankings/canada-take-home-2026.json');

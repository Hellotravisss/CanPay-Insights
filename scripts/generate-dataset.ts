/**
 * Generates the downloadable CanPay open dataset (CSV + JSON) from the live
 * tax engine, so the Dataset schema's `distribution` points at a real, citable file.
 * Run:  npx tsx scripts/generate-dataset.ts          (rewrite the files)
 *       npx tsx scripts/generate-dataset.ts --check  (build gate: fail if stale)
 *
 * The version date is automatic: it moves to today only when the rows change.
 * It used to be a constant marked "bump when regenerated" and stayed at
 * 2026-06-21 through three engine corrections, while /data promised that the
 * version date moves with every correction.
 */
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';
import * as C from '../constants';
import { getSalaryFigures, PROVINCE_SEO_CONFIGS } from '../lib/salaryFigures';

const YEAR = C.TAX_YEAR as number;
// One file per tax year. A past year's file is a published record: check it with
// `node scripts/runForYear.mjs <year> scripts/generate-dataset.ts --check`, never rewrite it.
const CURRENT = !process.argv[1].includes('.run-for-year-');

const incomes: number[] = [];
for (let g = 30000; g <= 200000; g += 5000) incomes.push(g);

type Row = Record<string, string | number>;
const rows: Row[] = [];
for (const p of PROVINCE_SEO_CONFIGS) {
  for (const gross of incomes) {
    const f = getSalaryFigures(gross, p.slug);
    rows.push({
      year: YEAR,
      province_slug: p.slug,
      province: p.name,
      gross,
      net_annual: Math.round(f.netAnnual),
      net_monthly: Math.round(f.netMonthly),
      net_biweekly: Math.round(f.netBiWeekly),
      federal_tax: Math.round(f.federalTax),
      provincial_tax: Math.round(f.provincialTax),
      cpp_qpp_qpip: Math.round(f.pensionContribution),
      ei: Math.round(f.eiPremium),
      total_deductions: Math.round(f.totalDeductions),
      average_tax_rate_pct: +(f.averageTaxRate * 100).toFixed(2),
      total_deduction_rate_pct: +(f.totalDeductionRate * 100).toFixed(2),
    });
  }
}

const BASE = `public/data/canpay-take-home-${YEAR}`;
const JSON_PATH = `${BASE}.json`;
const previous = existsSync(JSON_PATH) ? JSON.parse(readFileSync(JSON_PATH, 'utf8')) : null;
const changed = !previous || JSON.stringify(previous.rows) !== JSON.stringify(rows);
if (process.argv.includes('--check')) {
  if (changed) {
    console.error(`DATASET AUDIT FAIL — ${BASE}.* no longer matches the engine. Run: npx tsx scripts/generate-dataset.ts`);
    process.exit(1);
  }
  const v = readFileSync('lib/datasetVersion.ts', 'utf8').match(/'([\d-]+)'/)?.[1];
  if (CURRENT && v !== previous.generated) {
    console.error(`DATASET AUDIT FAIL — lib/datasetVersion.ts says ${v}, the dataset says ${previous.generated}. Run: npx tsx scripts/generate-dataset.ts`);
    process.exit(1);
  }
  console.log(`DATASET AUDIT PASS — ${rows.length} open-dataset rows for ${YEAR} match the engine (version ${previous.generated}).`);
  process.exit(0);
}
if (!CURRENT) throw new Error(`${YEAR} is a past year: its published file is not rewritten`);
const GENERATED = changed
  ? new Date().toLocaleDateString('en-CA', { timeZone: 'America/Vancouver' })
  : previous.generated;

mkdirSync('public/data', { recursive: true });

const headers = [
  'year', 'province_slug', 'province', 'gross', 'net_annual', 'net_monthly', 'net_biweekly',
  'federal_tax', 'provincial_tax', 'cpp_qpp_qpip', 'ei', 'total_deductions',
  'average_tax_rate_pct', 'total_deduction_rate_pct',
];
const csv = [headers.join(',')]
  .concat(rows.map((r) => headers.map((h) => r[h]).join(',')))
  .join('\n');
writeFileSync(`${BASE}.csv`, csv + '\n');

writeFileSync(
  JSON_PATH,
  JSON.stringify(
    {
      name: `Canadian Take-Home Pay & Payroll Deductions ${YEAR}`,
      year: YEAR,
      generated: GENERATED,
      license: 'https://creativecommons.org/licenses/by/4.0/',
      attribution: 'CanPay Insights — https://canpayinsights.ca',
      methodology:
        `Computed from the CanPay Insights open rules engine applying published CRA, Revenu Québec, and provincial/territorial ${YEAR} rates (federal lowest rate ${Math.round(C.FEDERAL_BRACKETS[0].rate * 100)}%, CPP YMPE $${C.CPP_MAX_PENSIONABLE_EARNINGS.toLocaleString('en-CA')}, CPP2 YAMPE $${C.CPP2_MAX_PENSIONABLE_EARNINGS.toLocaleString('en-CA')}, EI ${(C.EI_RATE * 100).toFixed(2)}%/MIE $${C.EI_MAX_INSURABLE_EARNINGS.toLocaleString('en-CA')}). Basic personal amount only; excludes RRSP, benefits, and other credits.`,
      fields: headers,
      rows,
    },
    null,
    2
  ) + '\n'
);

writeFileSync('lib/datasetVersion.ts',
  `// Written by scripts/generate-dataset.ts. Do not edit: the date moves when the dataset's rows change.\nexport const DATASET_VERSION = '${GENERATED}';\n`);

console.log(`Wrote ${rows.length} rows (${incomes.length} incomes × ${PROVINCE_SEO_CONFIGS.length} jurisdictions) → ${BASE}.{csv,json}`);

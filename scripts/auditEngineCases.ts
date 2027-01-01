/**
 * Build gate: the engine paths the CRA golden test does not reach.
 *
 * The golden test covers plain bi-weekly salary. An audit on 2026-09-22 found
 * three bugs outside that path, each paying people wrongly:
 *   - timesheet overtime grouped into the wrong week in every Canadian time zone;
 *   - no shift premium at all for a shift that starts after midnight;
 *   - a one-time bonus in hourly mode multiplied by 26.
 *
 * ⚠️ Run it in a Canadian time zone (the npm script does). The week bug did not
 * exist in UTC, which is what CI machines use — a gate run there would have
 * passed the broken code.
 */
import { calculateSalary, calculateFromTimesheet, calculateFromAnnualSalary } from '../utils/taxEngine';
import { Province, PayFrequency, type AnnualSalaryInputs } from '../types';

const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
if (!/^America\//.test(tz)) {
  console.log(`ENGINE CASES AUDIT FAIL — running in ${tz}. Run with TZ=America/Vancouver: the week bug is invisible in UTC.`);
  process.exit(1);
}
const failures: string[] = [];
let checks = 0;
const expect = (label: string, got: number, want: number, tol = 0.01) => {
  checks++;
  if (Math.abs(got - want) > tol) failures.push(`${label}: got ${got}, want ${want}`);
};

// 1. Timesheet weeks: Monday–Saturday is ONE week (Ontario overtime after 44 h)
const ts = (dates: string[]) => calculateFromTimesheet({
  province: Province.ON, hourlyWage: 25, payFrequency: PayFrequency.WEEKLY,
  entries: dates.map((date) => ({ date, checkIn: '09:00', checkOut: '17:00', unpaidBreakMinutes: 0 })),
} as never);
for (const [label, dates] of [
  ['Mon–Sat March', ['2026-03-02', '2026-03-03', '2026-03-04', '2026-03-05', '2026-03-06', '2026-03-07']],
  ['Mon–Sat across New Year', ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']],
] as [string, string[]][]) {
  const r = ts(dates);
  expect(`${label} regular hours`, r.regularHours, 44);
  expect(`${label} overtime hours`, r.overtimeHours15, 4);
}

// 2. Shift premium 22:00–06:00, Mon–Fri, two weeks
const shift = (startTime: string, endTime: string) => calculateSalary({
  province: Province.ON, hourlyWage: 25,
  shift: { startTime, endTime, unpaidBreakMinutes: 0, daysActive: [false, true, true, true, true, true, false] },
  premium: { enabled: true, ratePerHour: 2, startTime: '22:00', endTime: '06:00' },
} as never);
for (const [s, e, want] of [['22:00', '06:00', 80], ['18:00', '02:00', 40], ['00:00', '08:00', 60], ['02:00', '10:00', 40], ['08:00', '16:00', 0]] as [string, string, number][]) {
  expect(`premium hours, shift ${s}–${e}`, shift(s, e).shiftPremiumHours, want);
}

// 2b. Premium at 1.5x during overtime (employer's rule, off by default). Hours that
// fall in overtime are the end of the shift, worked out by hand for each case.
type Prem = [province: string, startTime: string, endTime: string, days: number, brk: number, window: [string, string]];
const prem = ([province, startTime, endTime, days, brk, window]: Prem, overtimeAt15?: boolean) => calculateSalary({
  province, hourlyWage: 29,
  shift: { startTime, endTime, unpaidBreakMinutes: brk, daysActive: Array.from({ length: 7 }, (_, i) => i < days) },
  premium: { enabled: true, ratePerHour: 5, startTime: window[0], endTime: window[1], ...(overtimeAt15 === undefined ? {} : { overtimeAt15 }) },
} as never);
const dayBC: Prem = ['British Columbia', '06:00', '18:00', 5, 0, ['16:00', '06:00']];
expect('premium option absent, BC 06-18, year', prem(dayBC).grossPayAnnual, 108160);
expect('premium option off, BC 06-18, year', prem(dayBC, false).grossPayAnnual, 108160);
expect('premium option on, BC 06-18, year', prem(dayBC, true).grossPayAnnual, 109460);
// per week: premium hours, and how many of them are overtime hours
const premCases: [string, Prem, number, number][] = [
  ['BC night 18-06 past midnight, 4 days', ['British Columbia', '18:00', '06:00', 4, 0, ['22:00', '06:00']], 32, 16],
  ['BC 20-06, premium only 20-02, 3 days', ['British Columbia', '20:00', '06:00', 3, 0, ['20:00', '02:00']], 18, 0],
  ['BC 14 h with double time, 2 days', ['British Columbia', '08:00', '22:00', 2, 0, ['18:00', '23:00']], 8, 8],
  ['BC 30 min break, 06-16:30, 5 days', ['British Columbia', '06:00', '16:30', 5, 30, ['16:00', '20:00']], 2.5, 2.5],
  ['BC six 8 h days, over 40 in the week', ['British Columbia', '14:00', '22:00', 6, 0, ['18:00', '06:00']], 24, 4],
  ['ON six 8 h days, over 44 in the week', ['Ontario', '14:00', '22:00', 6, 0, ['20:00', '06:00']], 12, 2],
  ['ON five 8 h days, no overtime', ['Ontario', '14:00', '22:00', 5, 0, ['14:00', '22:00']], 40, 0],
];
for (const [label, args, premiumHours, inOvertime] of premCases) {
  const on = prem(args, true), off = prem(args, false);
  const e = on.earnings!;
  expect(`${label}: premium hours`, on.shiftPremiumHours, premiumHours * 2);
  expect(`${label}: premium pay off`, off.earnings!.shiftPremium!, premiumHours * 2 * 5);
  expect(`${label}: premium pay on`, e.shiftPremium!, (premiumHours + inOvertime * 0.5) * 2 * 5);
  expect(`${label}: rows add up to gross`, e.regular! + e.overtime15! + e.overtime20! + e.shiftPremium!, on.grossPayBiWeekly);
}

// 3. One-time bonus in hourly mode = the CRA bonus method, not × 26
const hourly = (bonus: number, province: string) => calculateSalary({
  province, hourlyWage: 25,
  shift: { startTime: '09:00', endTime: '17:00', unpaidBreakMinutes: 0, daysActive: [false, true, true, true, true, true, false] },
  premium: { enabled: false, ratePerHour: 0, startTime: '00:00', endTime: '00:00' },
  additionalIncome: { statHolidayPay: 0, sickPay: 0, bonus, otherIncome: 0 },
} as never);
const annualNet = (province: string, x: number) =>
  calculateFromAnnualSalary({ province, annualSalary: x, payFrequency: PayFrequency.BI_WEEKLY } as AnnualSalaryInputs).netPayAnnual;
for (const p of Object.values(Province) as string[]) {
  const b0 = hourly(0, p), b1 = hourly(1000, p);
  expect(`${p} bonus: annual gross`, b1.grossPayAnnual, b0.grossPayAnnual + 1000);
  expect(`${p} bonus: this period's extra take-home vs the year with and without it`,
    b1.netPayBiWeekly - b0.netPayBiWeekly, annualNet(p, b0.grossPayAnnual + 1000) - annualNet(p, b0.grossPayAnnual), 0.05);
  const ded = b1.federalTax + b1.provincialTax + b1.cppDeduction + b1.eiDeduction + (b1.rrspDeduction ?? 0);
  expect(`${p} bonus: gross − deductions = net`, b1.grossPayBiWeekly - ded, b1.netPayBiWeekly);
  expect(`${p} bonus: annual tax is the year's, not the period's × 26`,
    (b1.annual?.federalTax ?? 0) + (b1.annual?.provincialTax ?? 0), b1.grossPayAnnual - b1.netPayAnnual - (b1.annual?.cpp ?? 0) - (b1.annual?.ei ?? 0) - (b1.annual?.rrsp ?? 0), 0.5);
}

// 3b. The same bonus in annual-salary mode, at every pay frequency, with a
// percentage RRSP and with RSUs. Until 2027-01 it was multiplied by the number of pays.
const extra = (bonus: number) => ({ statHolidayPay: 0, sickPay: 0, bonus, otherIncome: 0, taxableBenefits: 0 });
const rowSum = (r: { earnings?: object }) => Object.values(r.earnings ?? {}).reduce((s: number, v) => s + (Number(v) || 0), 0);
for (const p of Object.values(Province) as string[]) {
  for (const payFrequency of Object.values(PayFrequency)) for (const more of [{}, { rrspType: 'percent', rrspPercentage: 5 }, { equityVestingAnnual: 20000 }]) {
    const run = (bonus: number, over = {}) => calculateFromAnnualSalary({ province: p, annualSalary: 88000, payFrequency, ...more, additionalIncome: extra(bonus), ...over } as AnnualSalaryInputs);
    const tag = `${p} ${payFrequency} ${Object.keys(more)[0] ?? 'plain'} annual-mode bonus`;
    const c0 = run(0), c1 = run(1000), cash = { equityVestingAnnual: 0 };
    expect(`${tag}: annual gross`, c1.grossPayAnnual, c0.grossPayAnnual + 1000);
    expect(`${tag}: the year equals a salary $1,000 higher`, c1.netPayAnnual, run(0, { annualSalary: 89000 }).netPayAnnual, 0.02);
    expect(`${tag}: this cheque`, c1.netPayBiWeekly - c0.netPayBiWeekly, run(0, { annualSalary: 89000, ...cash }).netPayAnnual - run(0, cash).netPayAnnual, 0.02);
    expect(`${tag}: gross − deductions = net`, c1.grossPayBiWeekly - c1.federalTax - c1.provincialTax - c1.cppDeduction - c1.eiDeduction - (c1.rrspDeduction ?? 0), c1.netPayBiWeekly);
    expect(`${tag}: per-period fields agree`, c1.netPayPerPeriod ?? -1, c1.netPayBiWeekly, 0);
    expect(`${tag}: earnings rows add up`, rowSum(c1), c1.grossPayBiWeekly);
  }
  expect(`${p} hourly bonus: earnings rows add up`, rowSum(hourly(1000, p)), hourly(1000, p).grossPayBiWeekly);
}

// 4. Non-cash taxable benefits: pensionable, NOT insurable (CRA T4130)
for (const p of Object.values(Province) as string[]) {
  const base = { province: p, annualSalary: 60000, payFrequency: PayFrequency.BI_WEEKLY } as AnnualSalaryInputs;
  const a0 = calculateFromAnnualSalary(base);
  const a1 = calculateFromAnnualSalary({ ...base, additionalIncome: { statHolidayPay: 0, sickPay: 0, bonus: 0, otherIncome: 0, taxableBenefits: 50 } } as AnnualSalaryInputs);
  expect(`${p} non-cash benefit leaves EI unchanged`, a1.annual?.ei ?? -1, a0.annual?.ei ?? -2);
  checks++;
  if (!((a1.annual?.cpp ?? 0) > (a0.annual?.cpp ?? 0))) failures.push(`${p} non-cash benefit should raise CPP/QPP`);
}

// 5. Daily pay: the CRA's 240 days a year (T4127 table 6.1), not 365
const daily = calculateFromTimesheet({
  province: Province.ON, hourlyWage: 25, payFrequency: PayFrequency.DAILY,
  entries: [{ date: '2026-03-02', checkIn: '09:00', checkOut: '17:00', unpaidBreakMinutes: 0 }],
} as never);
expect('one $200 day annualised', daily.grossPayAnnual, 48000);

// 6. Employer RRSP match: pensionable and insurable (CRA T4130), no longer ignored
{
  const base = { province: Province.ON, annualSalary: 60000, payFrequency: PayFrequency.BI_WEEKLY, rrspType: 'percent', rrspPercentage: 5 } as unknown as AnnualSalaryInputs;
  const none = calculateFromAnnualSalary({ ...base, rrspMatchPolicy: 'none', rrspEmployerMatch: 0 } as AnnualSalaryInputs);
  const eq = calculateFromAnnualSalary({ ...base, rrspMatchPolicy: 'equal', rrspEmployerMatch: 5 } as AnnualSalaryInputs);
  expect('employer match $3,000: CPP up 5.75%', (eq.annual?.cpp ?? 0) - (none.annual?.cpp ?? 0), 172.5);
  expect('employer match $3,000: EI up 1.64%', (eq.annual?.ei ?? 0) - (none.annual?.ei ?? 0), 49.2);
  expect('employer match $3,000: gross unchanged (the match is not paid to the employee)', eq.grossPayAnnual, none.grossPayAnnual);
}

// 7. Tips (CRA "Tips and gratuities"): controlled carry CPP and EI; direct carry neither
{
  const shiftDays = ['2026-03-02', '2026-03-03', '2026-03-04'];
  const mk = (tipsPaid?: 'payroll' | 'direct', tips = 0) => calculateFromTimesheet({
    province: Province.ON, hourlyWage: 20, payFrequency: PayFrequency.WEEKLY, tipsPaid,
    entries: shiftDays.map((date) => ({ date, checkIn: '09:00', checkOut: '17:00', unpaidBreakMinutes: 0, tips })),
  } as never);
  const none = mk(undefined, 0), payroll = mk('payroll', 100), direct = mk('direct', 100);
  expect('controlled tips: CPP rises by 5.75% of the $300', payroll.cppDeduction - none.cppDeduction, 300 * 0.0575, 0.02);
  expect('direct tips: CPP unchanged', direct.cppDeduction, none.cppDeduction);
  expect('direct tips: EI unchanged', direct.eiDeduction, none.eiDeduction);
  checks++;
  if (!(direct.federalTax > none.federalTax)) failures.push('direct tips must still be taxed (owed at filing)');
  expect('default is payroll (unchanged behaviour)', mk(undefined, 100).netPayPerPeriod ?? 0, payroll.netPayPerPeriod ?? 0);
}

// Breakdown rows (2026-10-26): the table split gross by hours, so "Regular Pay
// (88.0h)" read $1,824.84 for 88 h at $20 and overtime said "Included". The engine
// now returns each source; check the reviewer's case and that rows add to gross.
{
  const ot = calculateSalary({
    province: Province.ON, hourlyWage: 20,
    shift: { startTime: '08:00', endTime: '18:00', unpaidBreakMinutes: 30, daysActive: [false, true, true, true, true, true, false] },
    premium: { enabled: false, ratePerHour: 0, startTime: '00:00', endTime: '00:00' },
  } as never);
  expect('ON $20/h 9.5 h × 5: regular pay = 88 h × $20', ot.earnings?.regular ?? NaN, 1760);
  expect('ON $20/h 9.5 h × 5: overtime = 7 h × $30', ot.earnings?.overtime15 ?? NaN, 210);
  const parts = (r: { earnings?: Record<string, number | undefined> }) => Object.values(r.earnings ?? {}).reduce((a: number, v) => a + (v ?? 0), 0);
  expect('hourly rows add up to gross', parts(ot), ot.grossPayBiWeekly);
  const sh = shift('22:00', '06:00');
  expect('hourly with night premium: rows add up to gross', parts(sh), sh.grossPayBiWeekly);
  const an = calculateFromAnnualSalary({ province: Province.ON, annualSalary: 100000, payFrequency: PayFrequency.BI_WEEKLY } as AnnualSalaryInputs);
  expect('annual: one salary row = gross', an.earnings?.salary ?? NaN, an.grossPayBiWeekly);
  const t1 = ts(['2026-03-02', '2026-03-03', '2026-03-04', '2026-03-05', '2026-03-06', '2026-03-07']);
  expect('timesheet rows add up to gross', parts(t1), t1.grossPayBiWeekly);
}

// Under 18 (2026-10-31): no CPP/QPP before the month after the 18th birthday
// (CRA "Starting and stopping CPP deductions"; Revenu Québec "Employee who
// turns 18"). EI has no age limit, and age changes nothing else.
{
  const teen = (province: string, under18?: boolean) => calculateFromAnnualSalary({
    province, annualSalary: 17.95 * 12 * 52, payFrequency: PayFrequency.BI_WEEKLY, under18,
  } as AnnualSalaryInputs);
  const on18 = teen(Province.ON), on16 = teen(Province.ON, true);
  expect('ON 12 h/wk at $17.95, 18+: CPP per pay', on18.cppDeduction, 17.03);
  expect('ON 12 h/wk at $17.95, under 18: no CPP', on16.cppDeduction, 0);
  expect('under 18: EI unchanged', on16.eiDeduction, on18.eiDeduction);
  expect('under 18: net = 18+ net + the CPP', on16.netPayPerPeriod ?? 0, (on18.netPayPerPeriod ?? 0) + on18.cppDeduction);
  // Quebec: QPP goes, QPIP (carried inside cppDeduction) stays.
  const qc18 = teen(Province.QC), qc16 = teen(Province.QC, true);
  expect('QC under 18: only QPIP left in the pension row', qc16.cppDeduction, qc16.qpipDeduction ?? NaN);
  expect('QC under 18: QPIP unchanged', qc16.qpipDeduction ?? NaN, qc18.qpipDeduction ?? NaN);
  // Above the tax threshold the missing CPP credit raises tax a little; total still falls.
  const hi = (under18?: boolean) => calculateFromAnnualSalary({ province: Province.BC, annualSalary: 40000, payFrequency: PayFrequency.BI_WEEKLY, under18 } as AnnualSalaryInputs);
  expect('BC $40k under 18: no CPP', hi(true).cppDeduction, 0);
  checks++; if (!((hi(true).netPayPerPeriod ?? 0) > (hi().netPayPerPeriod ?? 0))) failures.push('BC $40k under 18: net should exceed 18+ net');
  const hr = (under18?: boolean) => calculateSalary({
    province: Province.ON, hourlyWage: 17.95, under18,
    shift: { startTime: '16:00', endTime: '20:00', unpaidBreakMinutes: 0, daysActive: [true, false, false, false, false, true, true] },
    premium: { enabled: false, ratePerHour: 0, startTime: '00:00', endTime: '00:00' },
  } as never);
  expect('hourly under 18: no CPP', hr(true).cppDeduction, 0);
  checks++; if (!(hr().cppDeduction > 0)) failures.push('hourly 18+: CPP should be deducted');
  const t18 = calculateFromTimesheet({ province: Province.ON, hourlyWage: 17.95, payFrequency: PayFrequency.BI_WEEKLY, under18: true,
    entries: ['2026-03-07', '2026-03-08', '2026-03-14', '2026-03-15'].map((date) => ({ date, checkIn: '10:00', checkOut: '18:00', unpaidBreakMinutes: 0 })) } as never);
  expect('timesheet under 18: no CPP', t18.cppDeduction, 0);
}

// Province keys: the name or the two-letter code, nothing else. Until
// 2026-11-07 an unknown key was silently taxed as Ontario ('MB' gave Ontario
// tax with no error), and the saved defaults send 'ON', so both forms must work.
{
  const run = (province: string, mode: 'annual' | 'hourly' | 'timesheet') => {
    if (mode === 'annual') return calculateFromAnnualSalary({ province, annualSalary: 52000, payFrequency: PayFrequency.BI_WEEKLY } as never);
    if (mode === 'hourly') return calculateSalary({ province, hourlyWage: 25,
      shift: { startTime: '09:00', endTime: '17:00', unpaidBreakMinutes: 30, daysActive: [false, true, true, true, true, true, false] },
      premium: { enabled: false, ratePerHour: 0, startTime: '00:00', endTime: '00:00' } } as never);
    return calculateFromTimesheet({ province, hourlyWage: 25, payFrequency: PayFrequency.BI_WEEKLY,
      entries: ['02', '03', '04', '05', '06', '09', '10', '11', '12', '13'].map((d) => `2026-03-${d}`).map((date) => ({ date, checkIn: '09:00', checkOut: '17:00', unpaidBreakMinutes: 0 })) } as never);
  };
  for (const mode of ['annual', 'hourly', 'timesheet'] as const) {
    for (const [code, name] of Object.entries(Province)) {
      const byName = run(name, mode), byCode = run(code, mode), lower = run(code.toLowerCase(), mode);
      expect(`${mode} ${code}: code = name (provincial tax)`, byCode.provincialTax, byName.provincialTax, 0);
      expect(`${mode} ${code}: lower-case code = name (net)`, lower.netPayBiWeekly, byName.netPayBiWeekly, 0);
    }
    // The bug itself: Manitoba by code must not come out as Ontario.
    checks++;
    if (run('MB', mode).provincialTax === run('Ontario', mode).provincialTax) failures.push(`${mode}: 'MB' is still taxed as Ontario`);
    for (const bad of ['', 'Ontaria', 'XX', 'toString', '__proto__']) {
      checks++;
      let threw = false;
      try { run(bad, mode); } catch { threw = true; }
      if (!threw) failures.push(`${mode}: unknown province ${JSON.stringify(bad)} should throw, got a result`);
    }
  }
}

// RSUs (2026-11-25). Until then the pay cheque included the shares (net per
// cheque above gross per cheque) and the year did not add up (gross without the
// shares, net with them). Rules checked, each against the engine's own
// salary-only path that the CRA golden test covers:
//   - the YEAR is taxed as salary + shares: CPP/QPP equal a salary of S + E,
//     EI equals a salary of S alone (shares are pensionable, not insurable);
//     income tax equals S + E's except the smaller EI credit (a few dollars);
//   - the PAY CHEQUE is cash: every per-period figure equals the salary-only run
//     (CRA's periodic formula ignores a vest; its tax is usually sold-to-cover);
//   - the year adds up: gross + shares − deductions = net, and the cheques'
//     yearly net (netPayAnnualCash) is the salary-only net.
{
  const annualRun = (province: string, annualSalary: number, equityVestingAnnual = 0) =>
    calculateFromAnnualSalary({ province, annualSalary, payFrequency: PayFrequency.BI_WEEKLY, equityVestingAnnual } as never);
  const cppOnly = (r: ReturnType<typeof annualRun>) => (r.annual?.cpp ?? 0) - (r.annual?.qpip ?? 0);
  for (const province of ['Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Nova Scotia']) {
    for (const S of [45000, 140000, 300000]) {
      for (const E of [20000, 60000]) {
        const tag = `RSU ${province} $${S} + $${E}`;
        const withE = annualRun(province, S, E);
        const salaryOnly = annualRun(province, S);
        const asSalary = annualRun(province, S + E);
        expect(`${tag}: equityAnnual`, withE.equityAnnual ?? NaN, E);
        expect(`${tag}: gross + shares − deductions = net`, withE.grossPayAnnual + E - withE.totalDeductionsAnnual, withE.netPayAnnual);
        expect(`${tag}: grossPayAnnual is the cash salary`, withE.grossPayAnnual, S);
        expect(`${tag}: CPP/QPP as a salary of S + E`, cppOnly(withE), cppOnly(asSalary));
        expect(`${tag}: EI as a salary of S`, withE.annual?.ei ?? NaN, salaryOnly.annual?.ei ?? NaN);
        const taxWith = (withE.annual?.federalTax ?? 0) + (withE.annual?.provincialTax ?? 0);
        const taxAsSalary = (asSalary.annual?.federalTax ?? 0) + (asSalary.annual?.provincialTax ?? 0);
        checks++;
        if (!(taxWith >= taxAsSalary - 0.01 && taxWith - taxAsSalary <= 100)) {
          failures.push(`${tag}: income tax ${taxWith.toFixed(2)} should be S + E's ${taxAsSalary.toFixed(2)} plus at most the smaller EI credit`);
        }
        for (const k of ['grossPayBiWeekly', 'netPayBiWeekly', 'federalTax', 'provincialTax', 'cppDeduction', 'eiDeduction', 'grossPayPerPeriod', 'netPayPerPeriod'] as const) {
          expect(`${tag}: cheque ${k} = salary-only`, (withE[k] as number) ?? NaN, (salaryOnly[k] as number) ?? NaN);
        }
        expect(`${tag}: netPayAnnualCash = salary-only net`, withE.netPayAnnualCash ?? NaN, salaryOnly.netPayAnnual);
        expect(`${tag}: cheque rows add up`, withE.grossPayBiWeekly - withE.federalTax - withE.provincialTax - withE.cppDeduction - withE.eiDeduction - (withE.rrspDeduction ?? 0) - (withE.pensionDeduction ?? 0) - (withE.otherDeductions ?? 0), withE.netPayBiWeekly);
      }
    }
  }
  const plain = annualRun('Ontario', 80000);
  checks++;
  if (plain.equityAnnual !== undefined || plain.netPayAnnualCash !== undefined) failures.push('no RSUs: equityAnnual / netPayAnnualCash must stay unset');
}

if (failures.length) {
  console.log(failures.map((f) => '  ✗ ' + f).join('\n'));
  console.log(`\nENGINE CASES AUDIT FAIL (${tz}) — ${failures.length} of ${checks}.`);
  process.exit(1);
}
console.log(`ENGINE CASES AUDIT PASS (${tz}) — ${checks} checks: timesheet weeks, night premium, one-time pay (hourly and annual), non-cash benefits, daily pay, employer match, tips, breakdown rows, under 18, province keys, RSUs.`);

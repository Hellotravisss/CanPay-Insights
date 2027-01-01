/**
 * audit:captimeline — the "your cheques grow near year-end" card tells the truth.
 *
 * Found 2026-10-26: at $100,000 in Ontario the card said final cheques were
 * $437 larger than January's; the real difference is $284. Each bump was the
 * deduction that stops, ignoring CPP2 that starts on the same cheque.
 *
 * Three checks, for every salary from $30,000 to $300,000 (step $2,500), in and
 * out of Quebec, bi-weekly:
 *   1. The simulated cheques add up to the engine's annual CPP/CPP2/QPIP and EI
 *      (the engine is itself checked against the CRA tables by audit:engine).
 *   2. "Final cheques are about $X larger than January's" is exactly
 *      deductions(first cheque) − deductions(last cheque).
 *   3. When nothing is still capping on the last cheque, the per-event bumps add
 *      up to that total — so no line on the card double-counts another.
 * Plus the two cases the review worked out by hand.
 */
import { buildCapTimeline } from '../lib/capTimeline';
import { getSalaryFigures } from '../lib/salaryFigures';
import * as C from '../constants';
import { buildChequeYear, takeHomeSteps } from '../lib/chequeYear';
import { calculateFromAnnualSalary, calculateSalary } from '../utils/taxEngine';
import { PayFrequency, Province } from '../types';

const fails: string[] = [];
let checked = 0;
const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;

for (const [slug, qc] of [['ontario', false], ['quebec', true]] as const) {
  for (let g = 30000; g <= 300000; g += 2500) {
    const t = buildCapTimeline(g, 26, qc);
    if (!t) continue;
    checked++;
    const D = t.deductionsByPeriod;
    const f = getSalaryFigures(g, slug);
    const annual = D.slice(1).reduce((s, v) => s + v, 0);
    const engine = f.pensionContribution + f.eiPremium; // pensionContribution includes CPP2 and, in Quebec, QPIP
    if (!near(annual, engine, 26)) fails.push(`${slug} $${g}: cheques add up to ${annual.toFixed(2)}, engine says ${engine.toFixed(2)}`);
    if (!near(t.lastChequeBump, D[1] - D[26], 0.01)) fails.push(`${slug} $${g}: total ${t.lastChequeBump} ≠ first − last ${(D[1] - D[26]).toFixed(2)}`);
    const steadyEnd = near(D[25], D[26], 0.01);
    const sum = t.events.reduce((s, e) => s + e.perChequeBump, 0);
    if (steadyEnd && !near(sum, t.lastChequeBump, 0.05)) fails.push(`${slug} $${g}: bumps add to ${sum.toFixed(2)}, total says ${t.lastChequeBump}`);
  }
}

// Worked by hand from the rates, as the review did. ON $100k bi-weekly, pay $3,846.15:
// EI stops (−1.63% = $62.69) and CPP stops (−5.95% above the $134.62 exemption = $220.84)
// while CPP2 starts (+4% = $153.85): +$129.68 from October; then CPP2 stops: +$153.85.
const pay = 100000 / 26;
const ei = pay * C.EI_RATE, cpp = (pay - C.CPP_EXEMPTION / 26) * C.CPP_RATE, cpp2 = pay * C.CPP2_RATE;
const on = buildCapTimeline(100000, 26, false)!;
const qc = buildCapTimeline(85000, 26, true)!;
if (!near(on.events[0]?.perChequeBump ?? 0, ei + cpp - cpp2, 0.02)) fails.push(`ON $100k first step ${on.events[0]?.perChequeBump}, by hand ${(ei + cpp - cpp2).toFixed(2)}`);
if (!near(on.events[1]?.perChequeBump ?? 0, cpp2, 0.02)) fails.push(`ON $100k CPP2 step ${on.events[1]?.perChequeBump}, by hand ${cpp2.toFixed(2)}`);
if (!near(on.lastChequeBump, ei + cpp, 0.02)) fails.push(`ON $100k total ${on.lastChequeBump}, by hand ${(ei + cpp).toFixed(2)} (the review: ≈ $284, card said $437)`);
if (!near(qc.lastChequeBump, 109, 1)) fails.push(`QC $85k total ${qc.lastChequeBump}, expected ≈ 109 (card said $240)`);

// Cheque by cheque: every cheque of the year, summed, is the engine's year; and starting from
// any cheque's year-to-date amounts gives the same remaining cheques as running from January.
let chequeCases = 0;
const plainYear = { statHolidayPay: 0, sickPay: 0, otherIncome: 0 };
for (const province of Object.values(Province)) for (const freq of [PayFrequency.WEEKLY, PayFrequency.BI_WEEKLY, PayFrequency.SEMI_MONTHLY, PayFrequency.MONTHLY])
  for (const salary of [18000, 52000, 72000, 80000, 95000, 140000, 260000]) for (const extra of ['plain', 'deductions', 'under18', 'bonus'] as const) {
    const r = calculateFromAnnualSalary({
      province, annualSalary: salary, payFrequency: freq, under18: extra === 'under18',
      ...(extra === 'deductions' ? { rrspType: 'percent', rrspPercentage: 5, rrspEmployerMatch: 5, rrspMatchPolicy: 'equal', deductions: { ltdPremium: 20, unionDues: 15, otherDeductions: 5, pension: 40 } } : {}),
      additionalIncome: { ...plainYear, bonus: extra === 'bonus' ? 900 : 0, taxableBenefits: extra === 'deductions' ? 12 : 0 },
    } as never);
    // A one-time bonus is not in the cheques: they add up to the year without it.
    const y = extra === 'bonus' ? calculateFromAnnualSalary({ province, annualSalary: salary, payFrequency: freq } as never) : r;
    const b = r.chequeBasis!, isQc = province === Province.QC, label = `${province} $${salary} ${freq} ${extra}`;
    const all = buildChequeYear(b, isQc);
    chequeCases++;
    const sum = (f: (c: typeof all[0]) => number) => all.reduce((s, c) => s + f(c), 0);
    const same = (what: string, got: number, want: number, tol = 0.25) => { // the published maximums are rounded
      if (!near(got, want, tol)) fails.push(`${label}: ${what} ${got.toFixed(2)}, engine ${want.toFixed(2)}`);
    };
    same('cheques', all.length, b.periods, 0);
    same('CPP', sum((c) => c.cpp + c.cpp2 + c.qpip), y.annual!.cpp);
    same('EI', sum((c) => c.ei), y.annual!.ei);
    same('tax', sum((c) => c.tax), y.annual!.federalTax + y.annual!.provincialTax);
    same('net', sum((c) => c.net), y.netPayAnnual, 0.5);
    // The card's sentences and the table under it must say the same thing.
    const card = buildCapTimeline(b.gross * b.periods, b.periods, isQc, { pensionable: b.pensionable, insurable: b.insurable, qpipInsurable: b.qpipInsurable });
    if (card) {
      const s = takeHomeSteps(card, all);
      same('card total', s.total, all[all.length - 1].net - all[0].net, 0.005);
      if (near(all[all.length - 1].net, all[card.events[card.events.length - 1].period - 1].net, 0.01)) same('card steps', s.bumps.reduce((a, v) => a + v, 0), s.total, 0.02);
      s.bumps.forEach((v) => { if (v <= 0) fails.push(`${label}: card says "bigger" for ${v.toFixed(2)}`); });
    }
    for (const k of [1, Math.floor(b.periods / 2), b.periods - 1]) {
      const so = (f: (c: typeof all[0]) => number) => all.slice(0, k).reduce((s, c) => s + f(c), 0);
      const rest = buildChequeYear(b, isQc, { cheques: k, cpp: so((c) => c.cpp), cpp2: so((c) => c.cpp2), ei: so((c) => c.ei), qpip: so((c) => c.qpip) });
      if (rest.length !== b.periods - k || rest[0].n !== k + 1) { fails.push(`${label}: after ${k} cheques, starts at ${rest[0]?.n}`); continue; }
      // CPP can be maxed while earnings are still up to the unused exemption short of the ceiling.
      // The stub does not show which, so the first cheque's CPP2 may be off by 4% of that.
      const unclear = so((c) => c.cpp2) === 0 && so((c) => c.cpp) >= (isQc ? C.QPP_MAX_CONTRIBUTION : C.CPP_MAX_CONTRIBUTION) - 0.01;
      const slack = (i: number) => (unclear && i === 0 ? (C.CPP_EXEMPTION / b.periods) * (b.periods - k) * C.CPP2_RATE : 0.02);
      rest.forEach((c, i) => { if (!near(c.net, all[k + i].net, slack(i))) fails.push(`${label}: after ${k}, cheque ${c.n} is ${c.net.toFixed(2)}, from January ${all[k + i].net.toFixed(2)}`); });
    }
  }
const hourly = calculateSalary({ province: Province.BC, hourlyWage: 48, shift: { startTime: '08:00', endTime: '18:00', unpaidBreakMinutes: 0, daysActive: [false, true, true, true, true, true, false] },
  premium: { enabled: false, ratePerHour: 0, startTime: '00:00', endTime: '00:00' } } as never);
if (!near(buildChequeYear(hourly.chequeBasis!, false).reduce((s, c) => s + c.net, 0), hourly.netPayAnnual, 0.5)) fails.push('hourly: cheques do not add up to the year');

if (fails.length) {
  console.log(`CAP TIMELINE AUDIT FAIL — ${fails.length}:\n  ` + fails.join('\n  '));
  process.exit(1);
}
console.log(`CAP TIMELINE AUDIT PASS — ${checked} salary/province cases: cheques match the engine's annual totals and every figure on the card is a real cheque difference; ${chequeCases} cheque-by-cheque years add up to the engine's and restart correctly from year-to-date amounts.`);

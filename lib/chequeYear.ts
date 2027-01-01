import { simulatePays, type CapTimeline, type YearToDate } from './capTimeline';
import { CPP_RATE, CPP_BASE_RATE, QPP_RATE, QPP_BASE_RATE } from '../constants';
import type { CalculationResult } from '../types';

export type Cheque = { n: number; cpp: number; cpp2: number; ei: number; qpip: number; tax: number; net: number };
/** Neighbouring cheques with the same take-home, shown as one row. */
export type ChequeRow = Cheque & { last: number };

/**
 * Every regular cheque of the year, the way payroll really pays it.
 *
 * The calculator's main figures spread the year's CPP, CPP2 and EI evenly. Payroll
 * takes them in full until the year's maximum and then stops, so the first cheques
 * are smaller than the average and the last ones bigger. Same year, same totals:
 * audit:captimeline checks that the cheques add up to the engine's annual figures.
 *
 * Income tax moves a little the other way. Enhanced CPP and CPP2 come off taxable
 * income (T4127 factor F5), so when they stop, tax goes up. The tax here is the
 * engine's even share, shifted by that difference, and still adds up to the year.
 */
export function buildChequeYear(basis: NonNullable<CalculationResult['chequeBasis']>, isQuebec: boolean, ytd?: YearToDate): Cheque[] {
  const n = basis.periods;
  const opts = { pensionable: basis.pensionable, insurable: basis.insurable, qpipInsurable: basis.qpipInsurable };
  const share = isQuebec ? 1 - QPP_BASE_RATE / QPP_RATE : 1 - CPP_BASE_RATE / CPP_RATE;
  const full = simulatePays(basis.gross * n, n, isQuebec, opts);
  const enhanced = (cpp: number, cpp2: number) => cpp * share + cpp2;
  let mean = 0;
  for (let i = 1; i <= n; i++) mean += enhanced(full.cpp[i], full.cpp2[i]) / n;

  const sim = ytd ? simulatePays(basis.gross * n, n, isQuebec, { ...opts, ytd }) : full;
  const first = n - (sim.cpp.length - 1) + 1;
  return sim.cpp.slice(1).map((cpp, k) => {
    const cpp2 = sim.cpp2[k + 1], ei = sim.ei[k + 1], qpip = sim.qpip[k + 1];
    const tax = Math.max(0, basis.tax + basis.taxSlope * (mean - enhanced(cpp, cpp2)));
    return { n: first + k, cpp, cpp2, ei, qpip, tax, net: basis.beforeTax - tax - cpp - cpp2 - ei - qpip };
  });
}

export function groupCheques(cheques: Cheque[]): ChequeRow[] {
  const rows: ChequeRow[] = [];
  for (const c of cheques) {
    const prev = rows[rows.length - 1];
    if (prev && Math.abs(prev.net - c.net) < 0.01 && Math.abs(prev.cpp - c.cpp) < 0.01 && Math.abs(prev.cpp2 - c.cpp2) < 0.01) prev.last = c.n;
    else rows.push({ ...c, last: c.n });
  }
  return rows;
}

/**
 * How much bigger take-home is after each step of the year-end card, and on the last
 * cheque against the first. Read from the cheques themselves: the deductions that stop
 * are partly offset by income tax, so the deduction difference alone says too much.
 */
export function takeHomeSteps(timeline: CapTimeline, cheques: Cheque[]): { bumps: number[]; total: number } {
  const net = (period: number) => cheques[period - 1].net;
  const at = [1, ...timeline.events.map((e) => e.period)];
  return {
    bumps: timeline.events.map((e, i) => net(e.period) - net(at[i])),
    total: net(cheques.length) - net(1),
  };
}

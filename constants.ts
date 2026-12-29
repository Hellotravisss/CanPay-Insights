
import { ProvincialRule, Province } from './types';

// ============================================================================
// 2027 TAX YEAR (effective 2027-01-01)
// Entered from the governments' own documents and proven against their tables:
//  • Federal, CPP/CPP2, EI, QPIP, provinces: CRA T4127, 124th edition
//  • Quebec income tax: Revenu Québec TP-1015.F-V (2027-01)
//  • Spouse amounts: the 2027 TD1 forms; Quebec: TP-1015.3-V (2027-01)
//  • TFSA / RRSP limits: CRA "MP, DB, RRSP, DPSP, ALDA, TFSA limits"
// Answer keys: tests/golden/t4032-2027*.json (npm run audit:engine, audit:claimcodes).
// Last year's file is frozen at tests/years/constants-2026.ts.
// ============================================================================

// The tax year every constant in this file implements. Anything that needs
// "the engine's year" (audit scripts, disclaimers) must read it from here so
// a year roll-over is one edit, not a hunt for hardcoded 2026s.
export const TAX_YEAR = 2027;

// ============================================
// 2027 FEDERAL TAX BRACKETS
// ============================================
export const FEDERAL_BRACKETS = [
  { threshold: 60044, rate: 0.14 },    // T4127 124th ed. (2027-01) Table 8.1
  { threshold: 120088, rate: 0.205 },
  { threshold: 186157, rate: 0.26 },
  { threshold: 265203, rate: 0.29 },
  { threshold: Infinity, rate: 0.33 },
];

// Indexation applied to the federal brackets and credits for this tax year (CRA, 2027: 2.6%).
// Not used by the engine; the site quotes it and audit:numbers checks the quote.
export const FEDERAL_INDEXATION = 0.026;

// Federal Basic Personal Amount (2027) — max; BPA is a 14% tax CREDIT
export const FEDERAL_BASIC_PERSONAL_AMOUNT = 16879; // 2027 maximum BPAF (T4127 124th ed.)

// ============================================
// CPP CONTRIBUTIONS (2027)
// ============================================
// CPP First Tier
export const CPP_RATE = 0.0575; // 5.75% employee: base 4.75% (cut from 4.95% for 2027) + first additional 1%
export const CPP_MAX_CONTRIBUTION = 4209.00; // 2027 max employee contribution (5.75% × (76,700 − 3,500)), T4127 Table 8.3
export const CPP_EXEMPTION = 3500; // Annual basic exemption
export const CPP_MAX_PENSIONABLE_EARNINGS = 76700; // 2027 YMPE (first ceiling)

// CPP2 Second Tier
export const CPP2_RATE = 0.04; // 4.00% employee contribution
export const CPP2_MAX_CONTRIBUTION = 428; // 2027 max employee contribution (4% × (87,400 − 76,700))
export const CPP2_MAX_PENSIONABLE_EARNINGS = 87400; // 2027 YAMPE (second ceiling)
export const CPP2_MIN_PENSIONABLE_EARNINGS = 76700; // Same as CPP max (YMPE)

// ============================================
// QUEBEC SPECIAL CONTRIBUTIONS (2027)
// ============================================
// QPP (Québec Pension Plan) — first tier (base 5.3% + first-additional 1.0% = 6.3% employee)
export const QPP_RATE = 0.063; // 6.3% employee contribution (2027)
export const QPP_MAX_CONTRIBUTION = 4611.60; // 2027 max (6.3% × (76,700 − 3,500)), T4127 Table 8.3
export const QPP_EXEMPTION = 3500; // Same as CPP
export const QPP_MAX_PENSIONABLE_EARNINGS = 76700; // 2027 MPE for QPP (same first ceiling as CPP)

// QPP2 Second Tier — second-additional (4% between the two ceilings, same as CPP2)
export const QPP2_RATE = 0.04; // 4.00% employee contribution (2027)
export const QPP2_MAX_CONTRIBUTION = 428; // 2027 max (4% × (87,400 − 76,700))
export const QPP2_MAX_PENSIONABLE_EARNINGS = 87400; // 2027 YAMPE for QPP

// QPIP / RQAP (Québec Parental Insurance Plan) — rate unchanged from 2026
export const QPIP_RATE = 0.0043; // 0.430% employee premium (2027, same as 2026)
export const QPIP_MAX_CONTRIBUTION = 455.80; // 2027 max employee premium (0.430% × 106,000), T4127 Table 8.8
export const QPIP_MAX_INSURABLE_EARNINGS = 106000; // 2027 MIE for QPIP

// Quebec EI — lower rate due to QPIP
export const QC_EI_RATE = 0.0129; // 1.29% employee premium (2027), T4127 Table 8.7
export const QC_EI_MAX_CONTRIBUTION = 913.32; // 2027 max (1.29% × 70,800)

// Quebec Abatement — 16.5% reduction on federal tax
export const QUEBEC_ABATEMENT_RATE = 0.165;

// Nova Scotia low-income tax reduction — form NS428 Part C. DELIBERATELY NOT
// MODELLED. T4127 (122nd ed.) states the payroll tax reduction "only applies to
// Ontario and British Columbia", so NS's $300 is claimed when the return is
// filed, not withheld from pay. This calculator models what lands in the bank
// each period, so including it would make the paycheque figure wrong in order
// to make an annual figure right. Same test that put the Ontario Health Premium
// IN: is it withheld at source?
// (For reference, at filing: $300, clawed back at 5% of family net income above
// $15,000, gone at $21,000 — NS428 lines 71/80/82.)

// British Columbia tax reduction — T4127 factor S. WITHHELD at source.
// S = lesser of BC tax or ($690 reduced by 3.56% of taxable income over $25,570),
// reaching zero at $44,952 (690 / 0.0356 + 25,570).
//
// $690, not the $575 this used to say. BC's February 17, 2026 budget raised the
// basic reduction from $562 to $690 retroactive to January 1; $575 was only the
// indexed figure the January edition of T4127 carried before the budget landed.
// Source: T4127 123rd ed., effective July 1 2026, British Columbia factor S.
// The same page gives a prorated $805 for July–December — that is a six-month
// catch-up for the half-year withheld at $575, and using it here would overshoot,
// because this engine computes the year, not one cheque inside it.
export const BC_TAX_REDUCTION_BASE = 690;
export const BC_TAX_REDUCTION_THRESHOLD = 25570;
export const BC_TAX_REDUCTION_RATE = 0.0356;

// Canada employment amount — T4127 factor K4 (federal) and, in Yukon only,
// K4P. A credit at the lowest rate on the lesser of income and this amount.
// T4127-JUL (123rd edition), 2026: 1,501.
export const CANADA_EMPLOYMENT_AMOUNT = 1540; // 2027, T4127 124th ed. Table 8.2 (CEA)

// Quebec deduction for workers — Revenu Québec TP-1015.F-V (2027-01), variable
// H: 6% of employment income, up to $1,495 for 2027. Quebec's own income tax
// grants NO credit for QPP, EI or QPIP contributions (formula step 2 has only
// the personal credits E); the enhanced QPP slice is deducted (variable CSA).
export const QC_WORKER_DEDUCTION_RATE = 0.06;
export const QC_WORKER_DEDUCTION_MAX = 1495; // 2027, TP-1015.F-V (2027-01)

// Enhanced CPP/QPP — T4127 factor F5. The "first additional" 1% slice of the
// tier-1 contribution and the whole tier-2 (CPP2/QPP2) contribution are a
// DEDUCTION from income; only the base slice earns the lowest-rate credit.
export const CPP_BASE_RATE = 0.0475; // of CPP_RATE 5.75% (base cut 4.95% → 4.75% for 2027)
export const QPP_BASE_RATE = 0.053;  // of QPP_RATE 6.3%

// Federal BPA phase-out — CRA form TD1-WS (26), line 1.
// BPA = BASE + MAX_TOPUP × (RANGE − (net income − THRESHOLD)) / RANGE, clamped.
// At $181,440 the top-up is full ($14,829 + $1,623 = $16,452, the max above);
// it is gone at $181,440 + $77,042 = $258,482.
// 2027 (T4127 124th ed., BPAF formula): $16,879 at or below $186,157, falling
// by $1,665 / $79,046 per dollar to $15,214 at $265,203.
export const FEDERAL_BPA_BASE = 15214;
export const FEDERAL_BPA_THRESHOLD = 186157;
export const FEDERAL_BPA_RANGE = 79046;
export const FEDERAL_BPA_TOPUP = 1665;

// Ontario Health Premium — CRA T4127 (122nd ed., effective 2026-01-01), factor V2.
// WITHHELD AT SOURCE, so it belongs in take-home pay. Each tier is "the lesser of
// the cap or the base plus rate × income above the tier floor". Not indexed.
// T4127 is explicit that the OHP is NOT reduced by the Ontario tax reduction.
export const ON_HEALTH_PREMIUM_TIERS: { floor: number; base: number; rate: number; cap: number }[] = [
  { floor: 20000,  base: 0,   rate: 0.06, cap: 300 },
  { floor: 36000,  base: 300, rate: 0.06, cap: 450 },
  { floor: 48000,  base: 450, rate: 0.25, cap: 600 },
  { floor: 72000,  base: 600, rate: 0.25, cap: 750 },
  { floor: 200000, base: 750, rate: 0.25, cap: 900 },
];

// Ontario tax reduction — T4127 factor S (2026 basic amount $300; the 2025 ON428
// form shows $294 — it is indexed). S = lesser of (tax) or (2 × $300 − tax), so
// Ontario tax is wiped below $300 and the reduction is gone at $600.
// Dependant amounts ($544 each on ON428) are outside this single-filer model.
export const ON_TAX_REDUCTION_BASE = 306; // 2027, T4127 124th ed. Table 8.2 (S2)

// ============================================
// SAVINGS-ROOM LIMITS (2027) — not used by the payroll engine, but the site
// states them (llms.txt key facts, savings articles) and the number audit
// checks the prose against them, same as any payroll constant.
// ============================================
export const TFSA_LIMIT = 7500; // 2027 TFSA contribution limit (CRA)
export const RRSP_DOLLAR_LIMIT = 35390; // 2027 RRSP dollar limit (CRA)
export const RRSP_CONTRIBUTION_RATE_OF_INCOME = 0.18; // 18% of earned income up to the dollar limit

// ============================================
// EI PREMIUMS (2027)
// ============================================
export const EI_RATE = 0.0164; // 1.64% employee premium rate (2027, up from 1.63%), T4127 Table 8.7
export const EI_MAX_CONTRIBUTION = 1161.12; // 2027 max employee premium
export const EI_MAX_INSURABLE_EARNINGS = 70800; // 2027 MIE

// ============================================
// PROVINCIAL DATA (2027 brackets & basic personal amounts)
// Labour-standards fields (overtime thresholds/rates) are unchanged.
// ============================================
export const PROVINCIAL_DATA: Record<string, ProvincialRule> = {
  [Province.AB]: {
    id: 'AB',
    name: Province.AB,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 44,
    otRate: 1.5,
    basicPersonalAmount: 23225, // 2027 Alberta BPA (T4127 124th ed. Table 8.2)
    spouseAmount: 'bpa', // TD1AB (27) line 5: line 1 minus spouse's net income
    brackets: [
      { threshold: 62424,  rate: 0.08 },  // 2027, T4127 124th ed. Table 8.1
      { threshold: 157344, rate: 0.10 },
      { threshold: 188813, rate: 0.12 },
      { threshold: 251750, rate: 0.13 },
      { threshold: 377625, rate: 0.14 },
      { threshold: Infinity, rate: 0.15 }
    ]
  },
  [Province.BC]: {
    id: 'BC',
    name: Province.BC,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    doubleTimeThreshold: 12,
    basicPersonalAmount: 13216, // 2027 BC BPA — indexation paused 2027–2030 (BC Budget 2026), same as 2026
    spouseAmount: { max: 11317, zeroAt: 12449 }, // TD1BC (27) line 6
    brackets: [
      // 5.60%, up from 5.06%, per BC's February 17 2026 budget, retroactive to
      // January 1 (T4127 123rd ed.). The 6.14% in CRA's July table is the
      // Jul–Dec catch-up rate, not the year's rate — see BC_TAX_REDUCTION_BASE.
      { threshold: 50363,  rate: 0.056  },
      { threshold: 100728, rate: 0.077  },
      { threshold: 115648, rate: 0.105  },
      { threshold: 140430, rate: 0.1229 },
      { threshold: 190405, rate: 0.147  },
      { threshold: 265545, rate: 0.168  },
      { threshold: Infinity, rate: 0.205 }
    ]
  },
  [Province.ON]: {
    id: 'ON',
    name: Province.ON,
    dailyOtThreshold: null,
    weeklyOtThreshold: 44,
    otRate: 1.5,
    basicPersonalAmount: 13261, // 2027 Ontario BPA
    spouseAmount: { max: 11261, zeroAt: 12387 }, // TD1ON (27) line 5
    // Ontario surtax (2027): 20% on ON tax > $5,940; +36% on ON tax > $7,603
    surtaxThreshold1: 5940, // 2027
    surtaxRate1: 0.20,
    surtaxThreshold2: 7603, // 2027
    surtaxRate2: 0.36,
    brackets: [
      { threshold: 55023,   rate: 0.0505 }, // 2027
      { threshold: 110049,  rate: 0.0915 },
      { threshold: 150000,  rate: 0.1116 },
      { threshold: 220000,  rate: 0.1216 },
      { threshold: Infinity, rate: 0.1316 }
    ]
  },
  [Province.QC]: {
    id: 'QC',
    name: Province.QC,
    dailyOtThreshold: null,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 19549, // 2027 Quebec BPA (TP-1015.F-V 2027-01)
    spouseAmount: { max: 19549, zeroAt: 19549 }, // TP-1015.3-V (2027-01) line 2: $19,549 minus spouse's taxable income
    brackets: [
      { threshold: 56055,  rate: 0.14 }, // 2027, TP-1015.F-V (2027-01)
      { threshold: 112105, rate: 0.19 },
      { threshold: 136410, rate: 0.24 },
      { threshold: Infinity, rate: 0.2575 }
    ]
  },
  [Province.MB]: {
    id: 'MB',
    name: Province.MB,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 15780, // 2027 Manitoba BPAMB max (not indexed; same as 2026)
    spouseAmount: { max: 9134, zeroAt: 9134 }, // TD1MB (27) line 6: $9,134 minus spouse's net income
    brackets: [
      { threshold: 47000,   rate: 0.108  },
      { threshold: 100000,  rate: 0.1275 },
      { threshold: Infinity, rate: 0.174 }
    ]
  },
  [Province.SK]: {
    id: 'SK',
    name: Province.SK,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 21411, // 2027 Saskatchewan BPA (indexing + $500, Affordability Act)
    spouseAmount: { max: 21411, zeroAt: 23552 }, // TD1SK (27) line 6
    brackets: [
      { threshold: 55950,  rate: 0.105 }, // 2027
      { threshold: 159856, rate: 0.125 },
      { threshold: Infinity, rate: 0.145 }
    ]
  },
  [Province.NS]: {
    id: 'NS',
    name: Province.NS,
    dailyOtThreshold: null,
    weeklyOtThreshold: 48,
    otRate: 1.5,
    basicPersonalAmount: 12350, // 2027 Nova Scotia BPA — a single flat amount. The former $3,000
    spouseAmount: { max: 12350, zeroAt: 13269 }, // TD1NS (27) line 6
    // income-tested supplement was ELIMINATED by the NS 2025 Budget (folded into a higher
    // indexed BPA). Verified against CRA form TD1NS (27) line 1 and TaxTips NS 2026.
    // An earlier comment here claimed an unmodelled top-up; that described pre-2025 rules.
    brackets: [
      { threshold: 32080,  rate: 0.0879 }, // 2027
      { threshold: 64160,  rate: 0.1495 },
      { threshold: 100827, rate: 0.1667 },
      { threshold: 162624, rate: 0.175  },
      { threshold: Infinity, rate: 0.21 }
    ]
  },
  [Province.NB]: {
    id: 'NB',
    name: Province.NB,
    dailyOtThreshold: null,
    weeklyOtThreshold: 44,
    otRate: 1.5,
    basicPersonalAmount: 14019, // 2027 New Brunswick BPA
    spouseAmount: { max: 10988, zeroAt: 12087 }, // TD1NB (27) line 6
    brackets: [
      { threshold: 53693,  rate: 0.094 }, // 2027
      { threshold: 107388, rate: 0.14  },
      { threshold: 198902, rate: 0.16  },
      { threshold: Infinity, rate: 0.195 }
    ]
  },
  [Province.PE]: {
    id: 'PE',
    name: Province.PE,
    dailyOtThreshold: null,
    weeklyOtThreshold: 48,
    otRate: 1.5,
    basicPersonalAmount: 15000, // 2027 PEI BPA (not indexed; same as 2026)
    spouseAmount: { max: 12740, zeroAt: 14014 }, // TD1PE (27) line 6
    brackets: [
      { threshold: 33928,  rate: 0.095  },
      { threshold: 65820,  rate: 0.1347 },
      { threshold: 106890, rate: 0.166  },
      { threshold: 142520, rate: 0.1762 },
      { threshold: 200000, rate: 0.19   },
      { threshold: Infinity, rate: 0.20 }
    ]
  },
  [Province.NL]: {
    id: 'NL',
    name: Province.NL,
    dailyOtThreshold: null,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 15495, // 2027 NL BPA: $15,000 plus indexation (T4127 124th ed., What's new)
    spouseAmount: { max: 9444, zeroAt: 10389 }, // TD1NL (27) line 6
    brackets: [
      { threshold: 46152,    rate: 0.087  }, // 2027
      { threshold: 92303,    rate: 0.145  },
      { threshold: 164792,   rate: 0.158  },
      { threshold: 230710,   rate: 0.178  },
      { threshold: 294734,   rate: 0.198  },
      { threshold: 589469,   rate: 0.208  },
      { threshold: 1178938,  rate: 0.213  },
      { threshold: Infinity, rate: 0.218 }
    ]
  },
  [Province.YT]: {
    id: 'YT',
    name: Province.YT,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 16879, // 2027 Yukon BPAYT max (mirrors BPAF)
    spouseAmount: 'bpa', // TD1YT (27) line 7: line 1 minus spouse's net income
    brackets: [
      { threshold: 60044,   rate: 0.064 }, // 2027
      { threshold: 120088,  rate: 0.09  },
      { threshold: 186157,  rate: 0.109 },
      { threshold: 500000,  rate: 0.128 },
      { threshold: Infinity, rate: 0.15 }
    ]
  },
  [Province.NT]: {
    id: 'NT',
    name: Province.NT,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 18672, // 2027 NWT BPA
    spouseAmount: 'bpa', // TD1NT (27) line 6: line 1 minus spouse's net income
    brackets: [
      { threshold: 54381,  rate: 0.059  }, // 2027
      { threshold: 108765, rate: 0.086  },
      { threshold: 176827, rate: 0.122  },
      { threshold: Infinity, rate: 0.1405 }
    ]
  },
  [Province.NU]: {
    id: 'NU',
    name: Province.NU,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 20170, // 2027 Nunavut BPA
    spouseAmount: 'bpa', // TD1NU (27) line 6: line 1 minus spouse's net income
    brackets: [
      { threshold: 57252,  rate: 0.04  }, // 2027
      { threshold: 114503, rate: 0.07  },
      { threshold: 186156, rate: 0.09  },
      { threshold: Infinity, rate: 0.115 }
    ]
  },
};

export const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Employer side (2027). The employer matches CPP/CPP2 and QPP/QPP2 dollar for
// dollar, and pays 1.4× the employee's EI premium (CRA). QPIP employer premium
// 0.602%, max $638.12 (TP-1015.F-V 2027-01).
export const EI_EMPLOYER_MULTIPLIER = 1.4;
export const QPIP_EMPLOYER_RATE = 0.00602;
export const QPIP_EMPLOYER_MAX_CONTRIBUTION = 638.12; // 2027

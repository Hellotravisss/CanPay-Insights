
import { ProvincialRule, Province } from '../../types';

// ============================================================================
// 2026 TAX YEAR
// Figures verified 2026-06-21 against authoritative sources:
//  • Federal brackets / BPA + provincial brackets / BPAs: TaxTips.ca (CRA-indexed)
//  • CPP/CPP2: canada.ca CRA payroll
//  • EI (incl. Quebec rate): canada.ca EI 2026 premium-rate notice
//  • QPP/QPP2: Revenu Québec  • QPIP/RQAP: rqap.gouv.qc.ca 2026 notice
// Federal lowest rate is 14% for 2026 (was 15%). The federal non-refundable
// credit rate in utils/taxEngine.ts is therefore 0.14 (lowest federal rate).
// ============================================================================

// The tax year every constant in this file implements. Anything that needs
// "the engine's year" (audit scripts, disclaimers) must read it from here so
// a year roll-over is one edit, not a hunt for hardcoded 2026s.
export const TAX_YEAR = 2026;

// ============================================
// 2026 FEDERAL TAX BRACKETS
// ============================================
export const FEDERAL_BRACKETS = [
  { threshold: 58523, rate: 0.14 },    // 14% on first $58,523 (lowest rate cut 15%→14% for 2026)
  { threshold: 117045, rate: 0.205 },  // 20.5% on $58,523 to $117,045
  { threshold: 181440, rate: 0.26 },   // 26% on $117,045 to $181,440
  { threshold: 258482, rate: 0.29 },   // 29% on $181,440 to $258,482
  { threshold: Infinity, rate: 0.33 }, // 33% on amount over $258,482
];

// Federal Basic Personal Amount (2026) — max; BPA is a 14% tax CREDIT
export const FEDERAL_BASIC_PERSONAL_AMOUNT = 16452; // 2026 maximum BPA

// ============================================
// CPP CONTRIBUTIONS (2026)
// ============================================
// CPP First Tier
export const CPP_RATE = 0.0595; // 5.95% employee contribution
export const CPP_MAX_CONTRIBUTION = 4230.45; // 2026 max employee contribution (5.95% × (74,600 − 3,500))
export const CPP_EXEMPTION = 3500; // Annual basic exemption
export const CPP_MAX_PENSIONABLE_EARNINGS = 74600; // 2026 YMPE (first ceiling)

// CPP2 Second Tier
export const CPP2_RATE = 0.04; // 4.00% employee contribution
export const CPP2_MAX_CONTRIBUTION = 416; // 2026 max employee contribution (4% × (85,000 − 74,600))
export const CPP2_MAX_PENSIONABLE_EARNINGS = 85000; // 2026 YAMPE (second ceiling)
export const CPP2_MIN_PENSIONABLE_EARNINGS = 74600; // Same as CPP max (YMPE)

// ============================================
// QUEBEC SPECIAL CONTRIBUTIONS (2026)
// ============================================
// QPP (Québec Pension Plan) — first tier (base 5.3% + first-additional 1.0% = 6.3% employee)
export const QPP_RATE = 0.063; // 6.3% employee contribution (2026)
export const QPP_MAX_CONTRIBUTION = 4479.30; // 2026 max (6.3% × (74,600 − 3,500))
export const QPP_EXEMPTION = 3500; // Same as CPP
export const QPP_MAX_PENSIONABLE_EARNINGS = 74600; // 2026 MPE for QPP (same first ceiling as CPP)

// QPP2 Second Tier — second-additional (4% between the two ceilings, same as CPP2)
export const QPP2_RATE = 0.04; // 4.00% employee contribution (2026)
export const QPP2_MAX_CONTRIBUTION = 416; // 2026 max (4% × (85,000 − 74,600))
export const QPP2_MAX_PENSIONABLE_EARNINGS = 85000; // 2026 YAMPE for QPP

// QPIP / RQAP (Québec Parental Insurance Plan) — 13% rate reduction for 2026
export const QPIP_RATE = 0.0043; // 0.430% employee premium (2026, down from 0.494%)
export const QPIP_MAX_CONTRIBUTION = 442.90; // 2026 max employee premium (0.430% × 103,000)
export const QPIP_MAX_INSURABLE_EARNINGS = 103000; // 2026 MIE for QPIP

// Quebec EI — lower rate due to QPIP
export const QC_EI_RATE = 0.0130; // 1.30% employee premium (2026)
export const QC_EI_MAX_CONTRIBUTION = 895.70; // 2026 max (1.30% × 68,900)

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
export const CANADA_EMPLOYMENT_AMOUNT = 1501;

// Quebec deduction for workers — Revenu Québec TP-1015.F-V (2026-01), variable
// H: 6% of employment income, up to $1,450 for 2026. Quebec's own income tax
// grants NO credit for QPP, EI or QPIP contributions (formula step 2 has only
// the personal credits E); the enhanced QPP slice is deducted (variable CSA).
export const QC_WORKER_DEDUCTION_RATE = 0.06;
export const QC_WORKER_DEDUCTION_MAX = 1450;

// Enhanced CPP/QPP — T4127 factor F5. The "first additional" 1% slice of the
// tier-1 contribution and the whole tier-2 (CPP2/QPP2) contribution are a
// DEDUCTION from income; only the base slice earns the lowest-rate credit.
export const CPP_BASE_RATE = 0.0495; // of CPP_RATE 5.95%
export const QPP_BASE_RATE = 0.053;  // of QPP_RATE 6.3%

// Federal BPA phase-out — CRA form TD1-WS (26), line 1.
// BPA = BASE + MAX_TOPUP × (RANGE − (net income − THRESHOLD)) / RANGE, clamped.
// At $181,440 the top-up is full ($14,829 + $1,623 = $16,452, the max above);
// it is gone at $181,440 + $77,042 = $258,482.
export const FEDERAL_BPA_BASE = 14829;        // TD1-WS line 1, base amount
export const FEDERAL_BPA_THRESHOLD = 181440;  // TD1-WS line 3, income threshold
export const FEDERAL_BPA_RANGE = 77042;       // TD1-WS lines 5-6, divisor
export const FEDERAL_BPA_TOPUP = 1623;        // TD1-WS line 7, applicable amount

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
export const ON_TAX_REDUCTION_BASE = 300;

// ============================================
// SAVINGS-ROOM LIMITS (2026) — not used by the payroll engine, but the site
// states them (llms.txt key facts, savings articles) and the number audit
// checks the prose against them, same as any payroll constant.
// ============================================
export const TFSA_LIMIT = 7000; // 2026 TFSA contribution limit (CRA)
export const RRSP_DOLLAR_LIMIT = 33810; // 2026 RRSP dollar limit (CRA)
export const RRSP_CONTRIBUTION_RATE_OF_INCOME = 0.18; // 18% of earned income up to the dollar limit

// ============================================
// EI PREMIUMS (2026)
// ============================================
export const EI_RATE = 0.0163; // 1.63% employee premium rate (2026, down from 1.64%)
export const EI_MAX_CONTRIBUTION = 1123.07; // 2026 max employee premium
export const EI_MAX_INSURABLE_EARNINGS = 68900; // 2026 MIE

// ============================================
// PROVINCIAL DATA (2026 brackets & basic personal amounts)
// Labour-standards fields (overtime thresholds/rates) are unchanged.
// ============================================
export const PROVINCIAL_DATA: Record<string, ProvincialRule> = {
  [Province.AB]: {
    id: 'AB',
    name: Province.AB,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 44,
    otRate: 1.5,
    basicPersonalAmount: 22769, // 2026 Alberta BPA
    spouseAmount: 'bpa', // TD1AB (26) line 5: line 1 minus spouse's net income
    brackets: [
      { threshold: 61200,  rate: 0.08 },  // 8% bracket (introduced 2025)
      { threshold: 154259, rate: 0.10 },
      { threshold: 185111, rate: 0.12 },
      { threshold: 246813, rate: 0.13 },
      { threshold: 370220, rate: 0.14 },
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
    basicPersonalAmount: 13216, // 2026 BC BPA
    spouseAmount: { max: 11317, zeroAt: 12449 }, // TD1BC (26) line 6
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
    basicPersonalAmount: 12989, // 2026 Ontario BPA
    spouseAmount: { max: 11029, zeroAt: 12132 }, // TD1ON (26) line 5
    // Ontario surtax (2026): 20% on ON tax > $5,818; +36% on ON tax > $7,446
    surtaxThreshold1: 5818,
    surtaxRate1: 0.20,
    surtaxThreshold2: 7446,
    surtaxRate2: 0.36,
    brackets: [
      { threshold: 53891,   rate: 0.0505 },
      { threshold: 107785,  rate: 0.0915 },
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
    basicPersonalAmount: 18952, // 2026 Quebec BPA
    spouseAmount: { max: 18952, zeroAt: 18952 }, // TP-1015.3-V (2026-01) line 2: $18,952 minus spouse's taxable income
    brackets: [
      { threshold: 54345,  rate: 0.14 },
      { threshold: 108680, rate: 0.19 },
      { threshold: 132245, rate: 0.24 },
      { threshold: Infinity, rate: 0.2575 }
    ]
  },
  [Province.MB]: {
    id: 'MB',
    name: Province.MB,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 15780, // 2026 Manitoba BPA
    spouseAmount: { max: 9134, zeroAt: 9134 }, // TD1MB (26) line 6: $9,134 minus spouse's net income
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
    basicPersonalAmount: 20381, // 2026 Saskatchewan BPA
    spouseAmount: { max: 20381, zeroAt: 22419 }, // TD1SK (26) line 6
    brackets: [
      { threshold: 54532,  rate: 0.105 },
      { threshold: 155805, rate: 0.125 },
      { threshold: Infinity, rate: 0.145 }
    ]
  },
  [Province.NS]: {
    id: 'NS',
    name: Province.NS,
    dailyOtThreshold: null,
    weeklyOtThreshold: 48,
    otRate: 1.5,
    basicPersonalAmount: 11932, // 2026 Nova Scotia BPA — a single flat amount. The former $3,000
    spouseAmount: { max: 11932, zeroAt: 12820 }, // TD1NS (26) line 6
    // income-tested supplement was ELIMINATED by the NS 2025 Budget (folded into a higher
    // indexed BPA). Verified against CRA form TD1NS (26) line 1 and TaxTips NS 2026.
    // An earlier comment here claimed an unmodelled top-up; that described pre-2025 rules.
    brackets: [
      { threshold: 30995,  rate: 0.0879 },
      { threshold: 61991,  rate: 0.1495 },
      { threshold: 97417,  rate: 0.1667 },
      { threshold: 157124, rate: 0.175  },
      { threshold: Infinity, rate: 0.21 }
    ]
  },
  [Province.NB]: {
    id: 'NB',
    name: Province.NB,
    dailyOtThreshold: null,
    weeklyOtThreshold: 44,
    otRate: 1.5,
    basicPersonalAmount: 13664, // 2026 New Brunswick BPA
    spouseAmount: { max: 10709, zeroAt: 11781 }, // TD1NB (26) line 6
    brackets: [
      { threshold: 52333,  rate: 0.094 },
      { threshold: 104666, rate: 0.14  },
      { threshold: 193861, rate: 0.16  },
      { threshold: Infinity, rate: 0.195 }
    ]
  },
  [Province.PE]: {
    id: 'PE',
    name: Province.PE,
    dailyOtThreshold: null,
    weeklyOtThreshold: 48,
    otRate: 1.5,
    basicPersonalAmount: 15000, // 2026 PEI BPA
    spouseAmount: { max: 12740, zeroAt: 14014 }, // TD1PE (26) line 6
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
    basicPersonalAmount: 13094, // 2026 Newfoundland & Labrador BPA
    spouseAmount: { max: 9142, zeroAt: 10057 }, // TD1NL (26) line 6
    brackets: [
      { threshold: 44678,    rate: 0.087  },
      { threshold: 89354,    rate: 0.145  },
      { threshold: 159528,   rate: 0.158  },
      { threshold: 223340,   rate: 0.178  },
      { threshold: 285319,   rate: 0.198  },
      { threshold: 570638,   rate: 0.208  },
      { threshold: 1141275,  rate: 0.213  },
      { threshold: Infinity, rate: 0.218 }
    ]
  },
  [Province.YT]: {
    id: 'YT',
    name: Province.YT,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 16452, // 2026 Yukon BPA (tracks federal max)
    spouseAmount: 'bpa', // TD1YT (26) line 7: line 1 minus spouse's net income
    brackets: [
      { threshold: 58523,   rate: 0.064 },
      { threshold: 117045,  rate: 0.09  },
      { threshold: 181440,  rate: 0.109 },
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
    basicPersonalAmount: 18198, // 2026 NWT BPA
    spouseAmount: 'bpa', // TD1NT (26) line 6: line 1 minus spouse's net income
    brackets: [
      { threshold: 53003,  rate: 0.059  },
      { threshold: 106009, rate: 0.086  },
      { threshold: 172346, rate: 0.122  },
      { threshold: Infinity, rate: 0.1405 }
    ]
  },
  [Province.NU]: {
    id: 'NU',
    name: Province.NU,
    dailyOtThreshold: 8,
    weeklyOtThreshold: 40,
    otRate: 1.5,
    basicPersonalAmount: 19659, // 2026 Nunavut BPA
    spouseAmount: 'bpa', // TD1NU (26) line 6: line 1 minus spouse's net income
    brackets: [
      { threshold: 55801,  rate: 0.04  },
      { threshold: 111602, rate: 0.07  },
      { threshold: 181439, rate: 0.09  },
      { threshold: Infinity, rate: 0.115 }
    ]
  },
};

export const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Employer side (2026). The employer matches CPP/CPP2 and QPP/QPP2 dollar for
// dollar, and pays 1.4× the employee's EI premium (CRA). QPIP employer premium
// 0.602%, max $620.06 (rqap.gouv.qc.ca, 2026 rates, checked 2026-10-26).
export const EI_EMPLOYER_MULTIPLIER = 1.4;
export const QPIP_EMPLOYER_RATE = 0.00602;
export const QPIP_EMPLOYER_MAX_CONTRIBUTION = 620.06;

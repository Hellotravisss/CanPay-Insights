/**
 * Check every tax figure printed in an article against the engine that computes
 * them for real.
 *
 * WHY
 *   Two wrong numbers were found by hand in one afternoon: a CPP maximum of
 *   "$4,341" in the snippet Google shows (the real figure is $4,646.45), and an
 *   invented "$66,500 salary threshold" for Ontario's IT overtime exemption,
 *   which has no salary threshold at all. Both had been live for months. Prose
 *   is where stale numbers hide, because nothing type-checks it.
 *
 * HOW IT DECIDES
 *   A number is only judged inside a sentence that names the thing it belongs
 *   to, and it clears if ANY of these explains it:
 *     1. it matches a constant for a topic the sentence mentions — so
 *        "CPP (5.95%) and EI (1.63%)" clears both ways round;
 *     2. the sentence names a salary and the engine, run on that salary,
 *        produces the figure — this verifies worked examples rather than
 *        excusing them, and is why "$60,000 → about $3,362" passes;
 *     3. the sentence is explicitly about an earlier year.
 *   Case 3 is reported separately: not wrong, but a 2026 article leading with
 *   2025 figures is stale, and that is worth seeing.
 *
 * WHICH YEAR
 *   An article keeps the figures of the tax year it was written in: 2026 articles stay as 2026
 *   records (Travis, 2026-12-29). Site pages and the current year's articles are checked against
 *   constants.ts; `node scripts/runForYear.mjs 2026 scripts/auditNumbers.ts --archive` checks every
 *   article dated 2026 or earlier against that year's constants. audit:numbers runs both. Refresh an
 *   article's figures, set updatedAt, and it is judged against the new year.
 *
 * USAGE
 *   npx tsx scripts/auditNumbers.ts            # exits 1 if anything is unexplained
 *   npx tsx scripts/auditNumbers.ts --verbose  # print the sentence behind each one
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { allArticles } from '../src/content/articles-data';
import { getSalaryFigures, PROVINCE_SEO_CONFIGS } from '../lib/salaryFigures';
import * as C from '../constants';

// Read from the engine so the audit's idea of "current" can never drift from
// the constants it audits — when they disagree, the HISTORICAL bucket inverts.
const CURRENT_YEAR = C.TAX_YEAR;
// EI benefit side: 55% of insurable weekly earnings (canada.ca). The maximum follows from the
// year's insurable ceiling: $729 in 2026, as canada.ca states.
const EI_BENEFIT_RATE = 0.55;
const EI_MAX_WEEKLY_BENEFIT = Math.round((C.EI_MAX_INSURABLE_EARNINGS / 52) * EI_BENEFIT_RATE);
/** Weekly EI benefit for a salary: 55% of insurable weekly earnings, capped. */
// What makes a field "about EI benefits". One regex for both jobs — choosing the
// fields to judge, and deriving the accepted weekly-benefit figures — so a wording
// that is judged can never be judged against an empty list (review 2026-10-26).
const EI_BENEFIT_TOPIC = /EI benefit|weekly (?:benefit|maximum)|regular[- ]benefits?|waiting (?:period|week)|long-tenured|extra (?:20 )?weeks|prestations? d.assurance-emploi/i;
const eiWeeklyBenefit = (salary: number) => Math.min(EI_MAX_WEEKLY_BENEFIT, (Math.min(salary, C.EI_MAX_INSURABLE_EARNINGS) / 52) * EI_BENEFIT_RATE);

/**
 * Rates and amounts are kept apart and never compared across. A percentage was
 * once cleared by a dollar figure that happened to round to the same integer —
 * "the lowest federal rate is 15%" passed because Quebec's weekly EI premium is
 * $14.63. Nothing about a dollar amount can vouch for a rate, or the reverse.
 */
type Topic = {
  label: string;
  /** Sentence must mention this to bring the topic's figures into play. */
  mentions: RegExp;
  /** Extra gate: mentioning the topic is not enough, the sentence must also
   * match this. Used where the topic word appears in prose that is not about
   * the topic's constants (RRSP investment advice vs the RRSP limit). */
  requires?: RegExp;
  /** Percentages that are legitimate when this topic is in play. */
  rates: number[];
  /** Dollar figures that are legitimate when this topic is in play. */
  amounts: number[];
};

/** An annual maximum is quoted per cheque as often as per year. */
const perPeriod = (n: number) => [n, n / 12, n / 24, n / 26, n / 52];

/**
 * A basic personal amount is an amount, but what a reader is usually told is
 * the tax it saves them — the amount times the lowest rate. Both forms appear.
 */
const FEDERAL_BPA_CREDIT = C.FEDERAL_BASIC_PERSONAL_AMOUNT * C.FEDERAL_BRACKETS[0].rate;
const PROVINCIAL_BPA_CREDITS = Object.values(C.PROVINCIAL_DATA).map(
  (p) => p.basicPersonalAmount * p.brackets[0].rate,
);

/** Engine constants, expressed as the numbers a reader would see in print. */
const TOPICS: Topic[] = [
  {
    label: 'CPP',
    // Deliberately not \bCPP\b: "CPP2" would not match (the digit is a word
    // character), yet a sentence about CPP2 discusses base CPP alongside it.
    mentions: /CPP|Canada Pension Plan|RPC|Régime de pensions/i,
    rates: [C.CPP_RATE * 100, C.CPP_RATE * 100 * 2 /* employee + employer, for self-employed */],
    amounts: [
      ...perPeriod(C.CPP_MAX_CONTRIBUTION),
      C.CPP_MAX_CONTRIBUTION * 2,
      C.CPP_EXEMPTION,
      C.CPP_MAX_PENSIONABLE_EARNINGS,
      C.CPP_MAX_PENSIONABLE_EARNINGS - C.CPP_EXEMPTION,
    ],
  },
  {
    label: 'CPP2',
    mentions: /CPP2|second additional|second ceiling|YAMPE/i,
    rates: [C.CPP2_RATE * 100, C.CPP2_RATE * 100 * 2, C.CPP_RATE * 100],
    amounts: [
      ...perPeriod(C.CPP2_MAX_CONTRIBUTION),
      C.CPP2_MAX_CONTRIBUTION * 2,
      C.CPP2_MAX_PENSIONABLE_EARNINGS,
      ...perPeriod(C.CPP_MAX_CONTRIBUTION + C.CPP2_MAX_CONTRIBUTION),
      C.CPP2_MAX_PENSIONABLE_EARNINGS - C.CPP_MAX_PENSIONABLE_EARNINGS,
      // CPP2 is always explained beside the base band it sits on top of, and
      // comparison tables name that band without repeating the word "CPP".
      C.CPP_EXEMPTION,
      C.CPP_MAX_PENSIONABLE_EARNINGS,
    ],
  },
  {
    label: 'EI',
    mentions: /\bEI\b|\bAE\b|Employment Insurance|assurance-emploi|insurable|assurable/i,
    rates: [C.EI_RATE * 100],
    amounts: [
      ...perPeriod(C.EI_MAX_CONTRIBUTION),
      C.EI_MAX_INSURABLE_EARNINGS,
      C.EI_MAX_CONTRIBUTION * 1.4, // employer pays 1.4×
    ],
  },
  {
    // EI BENEFITS, not premiums (2026-10-11): 55% of average insurable weekly
    // earnings up to $729 a week (canada.ca EI regular benefits, benefit amount,
    // 2026). The 30% is the long-tenured test — premiums of at least 30% of the
    // annual maximum in 7 of 10 years (canada.ca temporary EI measures page).
    label: 'EI benefits',
    mentions: EI_BENEFIT_TOPIC,
    rates: [EI_BENEFIT_RATE * 100, 30],
    amounts: [EI_MAX_WEEKLY_BENEFIT, EI_MAX_WEEKLY_BENEFIT * 20],
  },
  {
    label: 'EI (Quebec)',
    mentions: /Quebec|QPIP|QPP/i,
    rates: [C.QC_EI_RATE * 100],
    amounts: [...perPeriod(C.QC_EI_MAX_CONTRIBUTION)],
  },
  {
    // Quebec runs its own pension plan; without these the audit flags every
    // correct QPP figure as UNEXPLAINED, inviting a "fix" that breaks it.
    label: 'QPP/QPP2',
    mentions: /QPP|RRQ|Quebec Pension|Régime de rentes/i,
    rates: [C.QPP_RATE * 100, C.QPP_RATE * 100 * 2, C.QPP2_RATE * 100],
    amounts: [
      ...perPeriod(C.QPP_MAX_CONTRIBUTION),
      ...perPeriod(C.QPP2_MAX_CONTRIBUTION),
      ...perPeriod(C.QPP_MAX_CONTRIBUTION + C.QPP2_MAX_CONTRIBUTION),
      C.QPP_EXEMPTION,
      C.QPP_MAX_PENSIONABLE_EARNINGS,
      C.QPP2_MAX_PENSIONABLE_EARNINGS,
    ],
  },
  {
    label: 'QPIP',
    mentions: /QPIP|RQAP|parental insurance|assurance parentale/i,
    rates: [C.QPIP_RATE * 100],
    amounts: [...perPeriod(C.QPIP_MAX_CONTRIBUTION), C.QPIP_MAX_INSURABLE_EARNINGS],
  },
  {
    label: 'Quebec abatement',
    mentions: /abatement|abattement|联邦税减免/i,
    rates: [C.QUEBEC_ABATEMENT_RATE * 100],
    amounts: [],
  },
  {
    // Not payroll, but the site states them beside payroll figures (llms.txt
    // key-facts, savings articles) and a stale limit is the same failure mode.
    label: 'TFSA/RRSP limits',
    mentions: /TFSA|CELI|RRSP|REER/i,
    // Savings articles are full of worked examples ("a $10,000 contribution at
    // a 30% marginal rate") and unrelated rates (mortgages); only a sentence
    // about the LIMIT is stating a constant.
    requires: /limit|plafond|room|上限/i,
    rates: [C.RRSP_CONTRIBUTION_RATE_OF_INCOME * 100],
    amounts: [C.TFSA_LIMIT, C.RRSP_DOLLAR_LIMIT],
  },
  {
    // The quarterly routine checks these against the CRA, so the prose quoting
    // them has to be checked too — otherwise a bracket change is corrected in
    // the engine while every article still prints last year's rate.
    label: 'Federal brackets and BPA',
    // "federal lowest rate", "premier palier ... fédéral", "联邦最低档" — the
    // word order varies, but bare "Federal" is NOT enough: "US Federal minimum
    // wage" and "the Federal government" are not income-tax sentences. The
    // keyword must appear near a tax word in either order.
    mentions:
      /\bfederal\b.{0,24}\b(bracket|rate|tax|BPA)\b|\b(bracket|rate|tax)\b.{0,24}\bfederal\b|imp[oô]t f[ée]d[ée]ral|palier|联邦/i,
    // The year's indexation of brackets and credits, where the year's constants record it (2027 on).
    rates: [...C.FEDERAL_BRACKETS.map((b) => b.rate * 100), ...('FEDERAL_INDEXATION' in C ? [Number((C as Record<string, unknown>).FEDERAL_INDEXATION) * 100] : [])],
    amounts: [
      // Bracket tables print both edges: "up to 58,523" and "58,524 – …" are
      // the same threshold, one dollar apart, and both are correct.
      ...C.FEDERAL_BRACKETS.filter((b) => isFinite(b.threshold)).flatMap((b) => [b.threshold, b.threshold + 1]),
      C.FEDERAL_BASIC_PERSONAL_AMOUNT,
      FEDERAL_BPA_CREDIT,
      // "credits reduce your tax by $2,959" = the federal and provincial ones together
      ...PROVINCIAL_BPA_CREDITS.map((c) => c + FEDERAL_BPA_CREDIT),
    ],
  },
  {
    // A sentence rarely says which province's BPA it means, so accept any of
    // them; the point is to catch a figure that belongs to no province at all.
    label: 'Provincial brackets and BPAs',
    mentions:
      /basic personal amount|montant personnel de base|\bBPA\b|provincial tax|provincial.{0,16}(bracket|rate)|paliers? (?:d'imposition )?(?:provinciaux|qu[ée]b[ée]cois)|imp[oô]t du Qu[ée]bec|省税/i,
    rates: Object.values(C.PROVINCIAL_DATA).flatMap((p) => p.brackets.map((b) => b.rate * 100)),
    amounts: [
      // "Federal basic personal amount: $16,452 × 14% = $2,303" names the BPA
      // without a federal tax word nearby, so this topic claims it; accept the
      // federal amount and credit here too. (Until 2026-09-15 this passed by a
      // coincidental match with an old engine output.)
      C.FEDERAL_BASIC_PERSONAL_AMOUNT,
      FEDERAL_BPA_CREDIT,
    ].concat(Object.values(C.PROVINCIAL_DATA).flatMap((p) => [
      p.basicPersonalAmount,
      ...p.brackets.filter((b) => isFinite(b.threshold)).flatMap((b) => [b.threshold, b.threshold + 1]),
      p.basicPersonalAmount * p.brackets[0].rate,
      p.basicPersonalAmount * p.brackets[0].rate + FEDERAL_BPA_CREDIT,
    ])),
  },
];

/**
 * The failure mode this catches is a stale *constant* — a rate or ceiling that
 * was right last year. Derived amounts ("keeps roughly $55,416 a year") are
 * generated from the engine already and are phrased too freely to judge, so a
 * sentence is only examined when it is stating a rule, not doing arithmetic.
 */
const STATES_A_RULE =
  /\b(rate|rates|maximum|maximums|max|maxes|most|ceiling|ceilings|exemption|threshold|premium|premiums|contribution|contributions|insurable|pensionable|YMPE|YAMPE|cap|capped|bracket|brackets|BPA|limit|limits|taux|plafond|plafonds|cotisation|cotisations|palier|paliers|assurable|exonération)\b|basic personal amount|montant personnel de base|上限|免税额|费率|税率|最低档|供款|保费|封顶|减免/i;

/** Negative lookahead on "k"/"K": "$50k earners" is shorthand, not a figure of $50. */
// The digits group must end on a digit — "jusqu'à $54,345, puis" would
// otherwise capture the list comma into the figure.
const DEADLINE =
  /\b(?:until|till|before|through|by|prior to|ends?|ending|expir\w*|jusqu.(?:au|à|en)|avant)\s+(?:(?:the\s+)?end\s+of\s+|le\s+|la\s+fin\s+de\s+)?(?:\d{1,2}(?:st|nd|rd|th|er)?\s+)?(?:[A-Za-zéû]+\.?\s+)?(?:\d{1,2}(?:st|nd|rd|th)?,?\s+)?(20[0-9]{2})\b/gi;
const MONEY = /\$\s?([0-9](?:[0-9,]*[0-9])?(?:\.[0-9]{1,2})?)(?![0-9]*[kK])/g;
// Three decimals matters: QPIP is printed as 0.494% — at two, the regex read
// it as "494%" and the self-test's planted stale QPIP rate slipped through.
const PERCENT = /\b([0-9]{1,3}(?:\.[0-9]{1,3})?)\s?%/g;

/** Gains and gaps are computed between two scenarios, not read off a rate table. */
const DESCRIBES_A_CHANGE =
  /\b(gains?|more take-home|increase[sd]?|difference|extra|raise[sd]?|cut|reduced|lowered|dropped|rose|down from|up from|baisse|hausse|passe de|shortfall|(?:more|less) (?:for the year|a year|a month|per|a paycheque))\b|降至|降到|升至|升到|由.{1,8}降|由.{1,8}升/i;

/** Large figures are salaries being discussed unless the sentence calls them a limit. */
const NAMES_A_LIMIT =
  /\b(ceiling|ceilings|YMPE|YAMPE|insurable|pensionable|maximum|maximums|exemption|bracket|brackets|BPA|limit|limits|plafond|plafonds|palier|paliers|assurable)\b|basic personal amount|montant personnel de base|上限|免税额|封顶/i;

/**
 * A rate the engine derives from a salary (effective, average, marginal) must
 * not be allowed to vouch for a statutory rate. "The lowest federal rate is 15%"
 * was cleared for exactly that reason: 15% happened to be some province's
 * effective rate at the salary named in the same sentence.
 */
const DESCRIBES_A_COMPUTED_RATE = /\b(effective|average|marginal|combined|overall|take-home|keeps?)\b/i;

/**
 * The gap that let a stale take-home figure sit on a money page for three
 * days: "$75,000 … takes home about $57,389 … after $8,516 federal tax" names
 * no rate, maximum or contribution, so STATES_A_RULE never fired and the
 * sentence was never judged — and even if it had been, every figure over
 * $15,000 was waved through as "the income being discussed". A sentence that
 * says what a salary LEAVES is quoting the engine and must be held to it.
 */
/** "on $80,000", "$50,000 salary", "earning $65,000": the figure is the income, not a result. */
const NAMED_AS_INCOME = /\b(on|at|earning|earns?|of|what|make|making|your)\s+(an?\s+)?\$[\d,]+|\$[\d,]+\s*(salary|a year|per year|gross|income|means)/i;
// "nets about $61,038" and "Net annual income" say exactly what "take-home"
// says; a whole BC guide kept pre-budget figures because it happened to use
// the other wording, so the test is the meaning, not the phrase.
// Note what is NOT here: a bare "net income". "Adjusted family net income" is
// the income test on a benefit, not what a cheque leaves, and matching it drags
// benefit thresholds — which no payroll engine produces — into the judgement.
const QUOTES_TAKE_HOME =
  /\b(take-home|takes? home|keeps?|nets|net pay|net annual|left over|in your pocket)\b|net par an|laisse environ|reste environ/i;

const num = (s: string) => parseFloat(s.replace(/,/g, ''));

/**
 * Canadian French prints "1 123,07 $" and "16,5 %" — space-grouped thousands
 * (often non-breaking), decimal comma, trailing currency sign. Without this
 * pass every figure in articles-fr.ts was simply invisible to the audit.
 */
function normalizeFrenchNumbers(text: string): string {
  return text
    .replace(/([0-9]{1,3}(?:[\s\u00A0\u202F][0-9]{3})+(?:,[0-9]{1,2})?)[\s\u00A0\u202F]?\$/g,
      (_, n) => '$' + n.replace(/[\s\u00A0\u202F]/g, ',').replace(/,([0-9]{1,2})$/, '.$1'))
    .replace(/\b([0-9]{1,4}(?:,[0-9]{1,2})?)[\s\u00A0\u202F]?\$/g,
      (_, n) => '$' + n.replace(',', '.'))
    .replace(/\b([0-9]{1,3}),([0-9]{1,3})[\s\u00A0\u202F]?%/g, '$1.$2%');
}
/**
 * Compare at the precision the author chose, rather than picking a tolerance.
 * "about 21.7%" is one decimal, so it is right if the engine's 21.65% rounds to
 * 21.7; "1.64%" is two, so it is wrong against 1.63% — and a fixed tolerance
 * cannot be both. Writing more decimals is a claim to more accuracy, and this
 * holds the text to whichever claim it made.
 */
function matchesAtPrintedPrecision(printed: string, actual: number): boolean {
  const dp = (printed.split('.')[1] || '').length;
  const f = Math.pow(10, dp);
  if (Math.round(parseFloat(printed) * f) === Math.round(actual * f)) return true;
  // Trailing zeros signal deliberate rounding: "environ 58 500 $" is the
  // bracket threshold 58,523 stated to the nearest hundred, and is not wrong.
  // Capped at thousands so coarse rounding cannot launder a stale figure.
  if (dp === 0) {
    const zeros = Math.min((printed.match(/0+$/) || [''])[0].length, 3);
    if (zeros > 0) {
      const mag = Math.pow(10, zeros);
      return Math.round(actual / mag) * mag === parseFloat(printed);
    }
  }
  return false;
}

/**
 * Everything the engine legitimately produces for a salary named in the same
 * sentence — the deductions themselves, the rates they imply, and the take-home
 * they leave. Articles quote all three, so all three must clear.
 */
function engineValuesFor(salary: number): { money: number[]; rates: number[] } {
  const out: number[] = [];
  const rates: number[] = [];
  for (const { slug } of PROVINCE_SEO_CONFIGS) {
    const f = getSalaryFigures(salary, slug);
    rates.push(
      f.averageTaxRate * 100,
      f.totalDeductionRate * 100,
      f.marginalRate * 100,
      (1 - f.totalDeductionRate) * 100, // "keeps 79.5%"
    );
    out.push(
      f.pensionContribution,
      f.pensionContribution * 2,
      f.eiPremium,
      f.federalTax,
      f.provincialTax,
      f.federalTax + f.provincialTax,
      f.totalDeductions,
      f.pensionContribution + f.eiPremium, // "your CPP + EI for the year"
      f.netAnnual,
      f.netMonthly,
      f.netBiWeekly,
      f.netWeekly,
      f.netSemiMonthly,
      f.netHourly,
      salary - C.CPP_EXEMPTION,
    );
    // Articles quote deductions per cheque as often as per year.
    for (const periods of [12, 24, 26, 52]) {
      out.push(f.pensionContribution / periods, f.eiPremium / periods);
    }
  }
  return { money: out, rates };
}

type Finding = { slug: string; field: string; value: string; sentence: string; historical: boolean };

function splitSentences(text: string): string[] {
  // Tables hold most of these figures, so rows count as sentences; a whole
  // table read as one string would let any number clear against any other.
  return text
    .split(/\n|(?<=[.!?])\s+|(?<=[。！？；])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function auditText(
  slug: string,
  field: string,
  rawText: string,
  out: Finding[],
  stats: { checked: number },
  contextText: string = rawText,
) {
  const text = normalizeFrenchNumbers(rawText);
  // The salary an excerpt quotes a result for is usually stated in the body
  // ("$19.75/hr"); derivation reads the whole article, judging stays per field.
  const context = normalizeFrenchNumbers(contextText);
  const all = splitSentences(text);

  // An article works one example salary for pages at a time ("David earns
  // $68,000"), so the salary behind a figure can be far above it. Scope salary
  // detection to the whole field; the figures themselves are still judged
  // sentence by sentence, which is what keeps unrelated numbers apart.
  const derivedMoney: number[] = [];
  const salaries: number[] = [];
  const derivedRates: number[] = [];
  // Kept apart from derivedMoney: a benefit figure is judged against benefit
  // derivations only, not the hundreds of tax figures that could match by chance.
  const eiDerived: number[] = [];
  for (const m of [...context.matchAll(MONEY)]) {
    const v = num(m[1]);
    let salary = v >= 15000 && v <= 500000 ? v : 0;
    // "$17.60 minimum wage" or "$33.00/hr" is a salary too, stated hourly.
    if (!salary && v >= 10 && v <= 150) {
      const after = context.slice(m.index + m[0].length, m.index + m[0].length + 20);
      if (/^\s*(an hour|per hour|\/\s?hr|\/\s?hour|hourly|minimum wage)/i.test(after)) salary = v * 2080;
    }
    if (salary) {
      salaries.push(salary);
      const e = engineValuesFor(salary);
      derivedMoney.push(...e.money);
      derivedRates.push(...e.rates);
    }
  }
  // An article that works two round incomes ("$140,000 salary + $60,000 RSUs
  // = $200,000") quotes what the second one adds: net(200k) − net(140k), for
  // each province. Round incomes only, so a stale printed result cannot pair.
  const round = [...new Set(salaries.filter((v) => v % 1000 === 0))];
  for (const a of round)
    for (const b of round)
      if (a < b)
        for (const { slug: ps } of PROVINCE_SEO_CONFIGS)
          derivedMoney.push(getSalaryFigures(b, ps).netAnnual - getSalaryFigures(a, ps).netAnnual);

  // "At $40,000 the waived week is worth $423, and 20 extra weeks $8,460": the
  // weekly EI benefit for each salary named, and that week times 20 (the extra
  // weeks for long-tenured workers). Only when the field is about EI benefits.
  if (EI_BENEFIT_TOPIC.test(context))
    for (const v of new Set(salaries)) {
      const w = eiWeeklyBenefit(v);
      // the premium on the same salary may share the sentence ("you pay $978 a year for this cover")
      eiDerived.push(w, w * 20, ...PROVINCE_SEO_CONFIGS.map(({ slug: ps }) => getSalaryFigures(v, ps).eiPremium));
    }

  // "A $5,000 RRSP contribution saves $1,423 at $80,000": the tax on the
  // salary minus the tax on the salary less the deduction, per province. Only
  // when the field talks about an RRSP and names the deduction amount, so a
  // stray figure cannot pair with an arbitrary difference.
  if (/RRSP|REER/i.test(context)) {
    const deductions = [...context.matchAll(MONEY)].map((m) => num(m[1])).filter((v) => v >= 1000 && v <= 40000 && v % 500 === 0);
    for (const a of round)
      for (const d of new Set(deductions))
        if (d < a)
          for (const { slug: ps } of PROVINCE_SEO_CONFIGS) {
            const hi = getSalaryFigures(a, ps), lo = getSalaryFigures(a - d, ps);
            derivedMoney.push(hi.federalTax + hi.provincialTax - (lo.federalTax + lo.provincialTax));
          }
  }

  // A markdown table separates its words from its numbers: "Rate" and
  // "Maximum" live in the header row, the figures in the data rows below.
  // Judged line by line, every data row looks like it states no rule and is
  // skipped — a planted $4,341 sailed through inside a CPP rates table. So a
  // table row is GATED on its header + itself, while its figures and years
  // are still read from the row alone.
  const gate = all.map((line, i) => {
    if (!line.startsWith('|')) return line;
    let top = i;
    while (top > 0 && all[top - 1].startsWith('|')) top--;
    // The table's subject often lives just above it ("## Les paliers d'impôt
    // fédéral 2026" over a header of "| Revenu imposable | Taux |"), so the
    // line introducing the table joins the gate as well.
    const intro = top > 0 ? all[top - 1] : '';
    return [intro, top === i ? '' : all[top], line].filter(Boolean).join(' ');
  });
  // The take-home test reads only the header and the row: a budget table
  // that sits under "Monthly take-home: $3,361" is about rent, not tax.
  const gateSelf = all.map((line, i) => {
    if (!line.startsWith('|')) return line;
    let top = i;
    while (top > 0 && all[top - 1].startsWith('|')) top--;
    return [top === i ? '' : all[top], line].filter(Boolean).join(' ');
  });

  all.forEach((s, i) => {
    const g = gate[i];
    const topics = TOPICS.filter((t) => t.mentions.test(g) && (!t.requires || t.requires.test(g)));
    const quotesTakeHome = derivedMoney.length > 0 && QUOTES_TAKE_HOME.test(gateSelf[i]);
    const statesARule = topics.length > 0 && STATES_A_RULE.test(g);
    // EI benefit figures are derived per salary (weekly benefit, x20) above, so
    // every sentence about them is judged — a table of benefit values states no
    // "rule" in words and was skipped whole (a planted $8,640 went through).
    const aboutEiBenefits = topics.some((t) => t.label === 'EI benefits');
    if (!quotesTakeHome && !statesARule && !aboutEiBenefits) return;
    // Commission/bonus example tables stack one income on another and quote
    // the marginal outcome — arithmetic across two incomes at once, which the
    // per-salary engine derivation cannot reproduce. Documented blind spot.
    if (/\bcommission\b/i.test(g)) return;
    // A sentence about how much a raise adds is doing arithmetic across two
    // scenarios, not quoting a rule; there is nothing here to compare against.
    // ...except EI benefit values, which ARE derived here (weekly x20 for the extra weeks).
    if (DESCRIBES_A_CHANGE.test(g) && !aboutEiBenefits) return;

    const acceptedAmounts = aboutEiBenefits && !quotesTakeHome
      ? [...topics.flatMap((t) => t.amounts), ...eiDerived]
      : [...topics.flatMap((t) => t.amounts), ...derivedMoney, ...eiDerived];
    const acceptedRates = topics.flatMap((t) => t.rates);
    // Only a sentence that says it is reporting a computed rate may lean on one.
    if (DESCRIBES_A_COMPUTED_RATE.test(g)) acceptedRates.push(...derivedRates);
    // A percentage that is the ratio of two dollar figures on the same line
    // ("$37,979 of a $60,000 vest — 36.7% lost") is arithmetic on figures that
    // are themselves judged, not a fresh claim about the tax system.
    const lineMoney = [...g.matchAll(MONEY)].map((m) => num(m[1])).filter((v) => v > 0);
    for (const a of lineMoney)
      for (const b of lineMoney)
        if (a !== b && a < b) {
          acceptedRates.push((a / b) * 100, (1 - a / b) * 100);
          // "a spread of $5,900 a year, or about $490 a month" is one claim
          // stated twice; the second is the first divided by the pay periods.
          acceptedAmounts.push(b - a, ...[12, 24, 26, 52].map((n) => (b - a) / n));
        }

    // A sentence dated to a different year — "in 2025", or "announced for
    // 2027" — is not making a claim about the engine's year, so it cannot be
    // judged against the engine's constants. It is reported, not failed; this
    // is also what lets a forward-looking rates article pass the build gate.
    // A sentence that names the current year alongside others IS judged.
    // A FUTURE deadline ("until October 9, 2027", "before October 2027",
    // "jusqu'au 9 octobre 2027") says how long a current rule lasts; it does not
    // date the claim. Without this, any figure in the EI-extension article could
    // dodge the gate by naming its 2027 end date (review 2026-10-26). A PAST one
    // ("before 2025, the rate was…") still marks the sentence as history.
    const dated = s.replace(DEADLINE, (m, y) => (parseInt(y, 10) > CURRENT_YEAR ? ' ' : m));
    const years = [...dated.matchAll(/\b(20[0-9]{2})\b/g)].map((m) => parseInt(m[1], 10));
    const historical =
      years.length > 0 && !years.includes(CURRENT_YEAR) && years.some((y) => y !== CURRENT_YEAR);

    // "14 % (était 15 %)" quotes last year's value in passing; the
    // parenthetical is commentary, not a claim about the current year.
    const sf = s.replace(/\((?:était|was|previously|anciennement)[^)]*\)/gi, '');
    const figures = [...sf.matchAll(MONEY), ...sf.matchAll(PERCENT)].map((m) => ({
      raw: m[0].trim(),
      at: m.index ?? 0,
      printed: m[1].replace(/,/g, ''),
      v: num(m[1]),
      // An hourly wage is an input like a salary, just a smaller number; a
      // trailing "+" ("$70,000+") marks an income bucket, not a stated rule.
      isWageInput:
        /^\s*(an hour|per hour|\/\s?hr|\/\s?hour|hourly|minimum wage)|^\+/i.test(
          sf.slice(m.index + m[0].length),
        ) ||
        // In a wage table the hourly figures carry no per-hour marker of their
        // own — the header says it once for the whole column.
        (m[0].startsWith('$') && num(m[1]) < 100 && /minimum wage|hourly|an hour|per hour|salaire minimum|时薪|最低工资/i.test(g)),
    }));

    const dollars = figures.filter((f) => f.raw.startsWith('$')).map((f) => f.v);
    const wages = figures.filter((f) => f.isWageInput && f.v < 150).map((f) => f.v * 2080);
    // "on a $140,000 Ontario salary" says which figure is the income even when
    // another large one shares the sentence; read the words touching it, not
    // the sentence as a whole.
    const namedAsIncomeAt = (at: number, raw: string) =>
      NAMED_AS_INCOME.test(sf.slice(Math.max(0, at - 24), at + raw.length + 24));
    const isGross = (v: number, at = -1, raw = '') =>
      (at >= 0 && namedAsIncomeAt(at, raw)) ||
      // "What is the take-home pay on $80,000?" names the income and nothing else.
      (dollars.filter((d) => d >= 15000).length === 1 && NAMED_AS_INCOME.test(g)) ||
      wages.some((w) => Math.abs(w - v) < 1) ||
      engineValuesFor(v).money.some((m) => dollars.some((d) => d !== v && matchesAtPrintedPrecision(String(d), m)));
    for (const f of figures) {
      // A large figure is the income being discussed, not a claim about the tax
      // system — unless the sentence presents it as a limit. Judging every
      // example salary would bury the findings that matter.
      if (f.isWageInput) continue;
      if (f.raw.startsWith('$') && f.v >= 15000) {
        // In a take-home sentence the gross is still the input — the figure
        // the engine turns into another figure on the same line. Anything
        // else this large is a printed result, and is judged.
        if (isGross(f.v, f.at, f.raw)) continue;
        if (!NAMES_A_LIMIT.test(g) && !quotesTakeHome) continue;
      }
      if (f.raw.endsWith('%') && !statesARule && !aboutEiBenefits) continue;
      stats.checked++;
      const pool = f.raw.endsWith('%') ? acceptedRates : acceptedAmounts;
      if (pool.some((a) => matchesAtPrintedPrecision(f.printed, a))) continue;
      out.push({ slug, field, value: f.raw, sentence: s.slice(0, 160), historical });
      if (process.env.AUDIT_VERBOSE) console.error(`  ${slug} ${field}: ${f.raw}  ← ${s.slice(0, 200)}`);
    }
  });
}

/**
 * The audit's original blind spot: the articles were checked while the
 * homepage's FAQ JSON-LD, the Chinese landing page, llms.txt's key-facts
 * block, the published dataset, and two components kept stating rates as
 * hardcoded strings nothing verified. These are exactly the surfaces AI
 * engines and Google quote. Each is scanned as text; the topic gate keeps
 * class names and other code noise out because they never mention CPP or EI.
 */
const SURFACE_SOURCES = [
  'app/page.tsx',
  'app/zh/page.tsx',
  'app/landing-page-data.ts',
  'components/DataPage.tsx',
  'components/AboutPage.tsx',
  'components/AboutTopics.tsx',   // home topics + FAQ, moved here 2026-11-24
  'app/compare-provinces/page.tsx',
  // The province comparison body lives in a content component, not a page —
  // "Alberta's flat 10%" sat here unaudited for months.
  'src/content/components/ProvinceComparison.tsx',
];
const SURFACE_TEXTS = ['public/llms.txt'];

/**
 * Pull the prose out of a TS/TSX source file: quoted strings AND JSX text.
 *
 * JSX text was the hole. A figure written as markup — `<td>$61,038</td>`, or a
 * heading that says which salary a table is for — is not a string literal, so
 * for a long time none of it was read. That is how the homepage and the
 * province-comparison table kept a stale British Columbia column, and how the
 * open-data preview kept an Ontario number from before the health premium: the
 * audit was not looking at the part of those files a reader actually sees.
 */
function stringLiteralsOf(source: string): string {
  const out: string[] = [];
  // No dotAll flag: the negated classes already cross newlines for template
  // literals, and the repo's TS target predates es2018's /s.
  const re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
  for (const m of source.matchAll(re)) {
    const lit = (m[1] ?? m[2] ?? m[3] ?? '').replace(/\$\{[^}]*\}/g, ' ');
    if (lit.length >= 8) out.push(lit);
  }
  // JSX text nodes: what sits between tags, minus anything with a `{`, which is
  // an expression rather than text and would drag code into the prose.
  for (const m of source.matchAll(/>([^<>{}]+)</g)) {
    const text = m[1].replace(/\s+/g, ' ').trim();
    if (text.length >= 2 && /[0-9]/.test(text)) out.push(text);
  }
  return out.join('\n');
}

function jsonStrings(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(jsonStrings);
  if (v && typeof v === 'object') return Object.values(v).flatMap(jsonStrings);
  return [];
}

function auditSurfaces(out: Finding[], stats: { checked: number }): number {
  let count = 0;
  for (const rel of SURFACE_SOURCES) {
    auditText(rel, 'strings', stringLiteralsOf(readFileSync(join(process.cwd(), rel), 'utf8')), out, stats);
    count++;
  }
  for (const rel of SURFACE_TEXTS) {
    auditText(rel, 'text', readFileSync(join(process.cwd(), rel), 'utf8'), out, stats);
    count++;
  }
  // The dataset filename is year-stamped, so find it rather than hardcode it.
  const dataDir = join(process.cwd(), 'public', 'data');
  // A dataset named for a past year is that year's record; audit:dataset checks it against its own year.
  const pastYear = (n: string) => { const y = n.match(/-(20\d\d)\.json$/)?.[1]; return y !== undefined && Number(y) !== CURRENT_YEAR; };
  for (const name of readdirSync(dataDir).filter((n) => n.endsWith('.json') && !pastYear(n))) {
    auditText(`public/data/${name}`, 'json', jsonStrings(JSON.parse(readFileSync(join(dataDir, name), 'utf8'))).join('\n'), out, stats);
    count++;
  }
  return count;
}

const verbose = process.argv.includes('--verbose');

/**
 * A checker that has quietly stopped checking looks exactly like a clean run.
 * These are figures that were, or would be, wrong; each must be caught.
 */
if (process.argv.includes('--selftest')) {
  const cases: Array<[string, string]> = [
    ['CPP maxes out at about $4,341 for the year.', '$4,341'],
    ['The CPP contribution rate is 5.7% of pensionable earnings.', '5.7%'],
    [`The EI maximum premium is $1,077.48 in ${CURRENT_YEAR}.`, '$1,077.48'],
    ['CPP2 applies between the first ceiling and $81,200.', '$81,200'],
    ['EI is charged at a rate of 1.66% on insurable earnings.', '1.66%'],
    // EI benefits (2026-10-11): a wrong weekly benefit, and a wrong "20 extra weeks" value
    // in a sentence that also reads as a change — both slipped through before.
    ['At a $60,000 salary the weekly EI benefit is $655.', '$655'],
    ['At a $40,000 salary, the 20 extra weeks for long-tenured workers are worth $8,640.', '$8,640'],
    ['The CPP basic exemption is $3,800 a year.', '$3,800'],
    [`The federal basic personal amount is $16,129 for ${CURRENT_YEAR}.`, '$16,129'],
    ['The lowest federal tax rate is 15% on the first $58,523.', '15%'],
    ['Ontario’s basic personal amount is $12,747.', '$12,747'],
    ['The QPP rate in Quebec is 6.4% of pensionable earnings.', '6.4%'],
    ['| | Rate | Applies to | Maximum you pay |\n| --- | --- | --- | --- |\n| **CPP** | 5.95% | $3,500 – $74,600 | **$4,341.00** |', '$4,341.00'],
    ["## Les paliers d'impôt fédéral 2026\n| Revenu imposable | Taux 2026 |\n| --- | --- |\n| Jusqu'à 57 375 $ | **14 %** (était 15 %) |", '$57,375'],
    ['QPIP premiums are 0.494% of insurable earnings.', '0.494%'],
    // Naming the measure's 2027 end date used to mark these "historical" — never failed (2026-10-26).
    ['Until October 9, 2027, at a $40,000 salary the 20 extra weeks for long-tenured workers are worth $8,640.', '$8,640'],
    ['The weekly EI benefit is $655 for claims made before October 2027.', '$655'],
  ];
  // And the other direction: correct figures that must NOT be flagged. A wording judged
  // as EI benefits once had no accepted values at all, and failed the build (2026-10-26).
  const clean: string[] = [
    'At a $40,000 salary, regular benefits for the extra 20 weeks come to $8,462.',
    'Until October 9, 2027, at a $40,000 salary the waived week is worth $423.',
  ];
  /**
   * Hand cases rot: a value planted as "wrong" can become next year's real
   * figure (EI 1.64% will, eventually). So on top of the fixed regression
   * cases, one probe per topic is GENERATED by perturbing the topic's own
   * first rate and amount — when the constants move, the probes move with
   * them, and a collision with any legitimate value is stepped over.
   */
  const allPools = TOPICS.flatMap((t) => [...t.rates, ...t.amounts]);
  const collides = (v: number, printed: string) => allPools.some((a) => matchesAtPrintedPrecision(printed, a));
  const fmtRate = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2)) + '%';
  const fmtMoney = (v: number) =>
    '$' + (Number.isInteger(v) ? v.toLocaleString('en-CA') : v.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const PROBES: Record<string, { rate?: string; amount?: string }> = {
    CPP: { rate: 'The CPP contribution rate is {V} of pensionable earnings.', amount: 'The CPP maximum contribution is {V} for the year.' },
    CPP2: { rate: 'The CPP2 rate is {V} above the first ceiling.', amount: 'The CPP2 maximum contribution is {V} for the year.' },
    EI: { rate: 'The EI premium rate is {V} of insurable earnings.', amount: 'The EI maximum premium is {V} for the year.' },
    'EI (Quebec)': { rate: 'The Quebec EI premium rate is {V}.', amount: 'The Quebec EI maximum premium is {V} for the year.' },
    'QPP/QPP2': { rate: 'The QPP contribution rate is {V} of pensionable earnings.', amount: 'The QPP maximum contribution is {V} for the year.' },
    QPIP: { rate: 'The QPIP premium rate is {V} of insurable earnings.', amount: 'The QPIP maximum premium is {V} for the year.' },
    'Quebec abatement': { rate: 'The Quebec abatement rate is {V} of federal tax.' },
    'TFSA/RRSP limits': { amount: 'The TFSA contribution limit is {V} for the year.' },
    'Federal brackets and BPA': { rate: 'The lowest federal tax rate is {V}.', amount: 'The federal basic personal amount is {V}.' },
  };
  for (const t of TOPICS) {
    const probe = PROBES[t.label];
    if (!probe) continue;
    const jobs: Array<['rate' | 'amount', number, string]> = [];
    if (probe.rate && t.rates.length) jobs.push(['rate', t.rates[0], probe.rate]);
    if (probe.amount && t.amounts.length) jobs.push(['amount', t.amounts[0], probe.amount]);
    for (const [kind, base, template] of jobs) {
      let wrong = 0;
      let printed = '';
      for (const mult of [1.13, 1.31, 1.57, 0.83]) {
        wrong = kind === 'rate' ? Math.round(base * mult * 100) / 100 : Math.round(base * mult);
        printed = String(wrong);
        if (!collides(wrong, printed)) break;
      }
      const rendered = kind === 'rate' ? fmtRate(wrong) : fmtMoney(wrong);
      cases.push([template.replace('{V}', rendered), rendered]);
    }
  }

  let failed = 0;
  for (const [sentence, expected] of cases) {
    const found: Finding[] = [];
    auditText('selftest', 'x', sentence, found, { checked: 0 });
    // A historical finding never fails the real run, so it does not count as caught.
    const caught = found.some((f) => !f.historical && f.value.replace(/\s/g, '') === expected);
    console.log(`${caught ? 'caught  ' : 'MISSED  '} ${expected}  ${sentence}`);
    if (!caught) failed++;
  }
  for (const sentence of clean) {
    const found: Finding[] = [];
    auditText('selftest', 'x', sentence, found, { checked: 0 });
    const flagged = found.filter((f) => !f.historical);
    console.log(`${flagged.length ? 'FALSE   ' : 'clean   '} ${sentence}`);
    if (flagged.length) failed++;
  }
  console.log(failed ? `\n${failed} case(s) wrong — the audit has holes or flags correct figures.` : '\nAll planted errors caught; correct figures pass.');
  process.exit(failed ? 1 : 0);
}

const findings: Finding[] = [];
const stats = { checked: 0 };

// --archive: only articles of this (past) tax year or earlier, no site pages.
const archive = process.argv.includes('--archive');
const LAST_ARCHIVED_YEAR = 2026; // newest snapshot in tests/years
const articleYear = (a: (typeof allArticles)[number]) => {
  const y = parseInt(String(a.updatedAt ?? a.publishedAt).slice(0, 4), 10);
  if (!(y >= 2020 && y < 2100)) throw new Error(`${a.slug}: no year in its date`);
  return y;
};
if (!archive && (CURRENT_YEAR as number) > LAST_ARCHIVED_YEAR + 1) throw new Error('Archive last year in tests/years and move LAST_ARCHIVED_YEAR');
const judged = allArticles.filter((a) => (articleYear(a) <= LAST_ARCHIVED_YEAR) === archive);
const surfaceCount = archive ? 0 : auditSurfaces(findings, stats);

for (const a of judged) {
  const whole = [a.title, a.excerpt, a.metaDescription, a.directAnswer, ...(a.faq || []).map((f) => `${f.question}\n${f.answer}`), a.content].join('\n');
  auditText(a.slug, 'title', a.title, findings, stats, whole);
  auditText(a.slug, 'excerpt', a.excerpt, findings, stats, whole);
  auditText(a.slug, 'metaDescription', a.metaDescription || '', findings, stats, whole);
  auditText(a.slug, 'directAnswer', a.directAnswer || '', findings, stats, whole);
  // The question carries the salary the answer is about ("What is CPP on
  // $60,000?"), so it must be in scope or every FAQ answer looks unexplained.
  (a.faq || []).forEach((f, i) => auditText(a.slug, `faq[${i}]`, `${f.question}\n${f.answer}`, findings, stats, whole));
  auditText(a.slug, 'content', a.content, findings, stats, whole);
}

const wrong = findings.filter((f) => !f.historical);
const stale = findings.filter((f) => f.historical);

console.log(
  `${CURRENT_YEAR} figures: ${judged.length} of ${allArticles.length} articles + ${surfaceCount} site surfaces · ${stats.checked} figures checked against the engine\n`,
);

const report = (title: string, list: Finding[]) => {
  if (!list.length) return;
  console.log(`${title} (${list.length})`);
  const byArticle = new Map<string, Finding[]>();
  for (const f of list) {
    if (!byArticle.has(f.slug)) byArticle.set(f.slug, []);
    byArticle.get(f.slug)!.push(f);
  }
  for (const [slug, items] of byArticle) {
    console.log(`\n  ${slug}`);
    for (const f of items) {
      console.log(`    ${f.field}: ${f.value}`);
      if (verbose) console.log(`      "${f.sentence}"`);
    }
  }
  console.log();
};

report('UNEXPLAINED — no engine value or constant produces these', wrong);
report(
  `HISTORICAL — figures framed as a year other than ${CURRENT_YEAR} (past, or announced future); informational`,
  stale,
);

// The last line is the contract for anything scripted on top of this — an
// unsupervised agent once had "wait until it prints Clean" as its stop
// condition, which no run with a legitimate historical note could satisfy.
// PASS/FAIL here always agrees with the exit code, by construction.
if (wrong.length) {
  console.log(`AUDIT FAIL — ${wrong.length} unexplained figure(s).`);
} else {
  console.log(
    `AUDIT PASS — 0 unexplained figures` +
      (stale.length ? ` (${stale.length} historical note(s), informational only).` : `. Every figure traces back to the engine.`),
  );
}
process.exit(wrong.length ? 1 : 0);

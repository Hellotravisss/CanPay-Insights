import type { Metadata } from 'next';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';
import { PageHero } from '../../components/site/ui';

export const metadata: Metadata = {
  title: 'Changelog – What’s New',
  description:
    'Every meaningful update to the CanPay Insights take-home pay calculator: new languages, new features, tax-engine updates, and data releases.',
  alternates: { canonical: 'https://canpayinsights.ca/changelog' },
};

// Newest first. Keep entries honest and concrete — this page doubles as a
// freshness signal for search/AI engines and as proof of maintenance for
// widget publishers.
//
// MAINTENANCE RULE: add an entry whenever a user-visible capability ships —
// new languages, new features, tax-year or benchmark updates, app releases.
// Write for a non-technical reader: no file names, no code, no commit hashes.
// Routine blog articles do NOT belong here (they have their own index); this
// page is the product's history, not a publishing log.
const ENTRIES: { date: string; title: string; points: string[] }[] = [
  {
    date: '2027-01-01',
    title: 'Two corrections: RRSP and FHSA savings, and two states in the North America ranking',
    points: [
      'The tax tips under your result understated what one RRSP or FHSA contribution saves, and the combined total could be too high or too low. In Ontario at $50,000, a $5,000 RRSP contribution saves $1,102; the page said $1,032. Take-home pay was never affected.',
      'That total also included flat guesses for things like child care and a first home, for everyone. It now counts only RRSP and FHSA contributions, plus your employer match if you entered one.',
      'At some salaries between $90,000 and $100,000 the page said an RRSP contribution would drop you into a lower tax bracket when it would not. It no longer does.',
      'In the 2026 North America ranking, South Carolina\'s take-home was too high above $40,000 and Oregon\'s at $150,000. At $80,000, South Carolina moves from 15th to 26th.',
    ],
  },
  {
    date: '2027-01-01',
    title: 'The calculator is on 2027 rates',
    points: [
      'Federal, provincial and territorial income tax, CPP, EI, QPP and QPIP are all on their 2027 figures. The employee CPP rate drops from 5.95% to 5.75%; EI goes from 1.63% to 1.64%.',
      'On a $65,000 salary, take-home rises in every province and territory: about $319 a year in Ontario, $258 in BC, $316 in Alberta, $320 in Quebec and $549 in Newfoundland and Labrador.',
      'Before the switch, the engine was compared with the 2027 payroll tables of the Canada Revenue Agency and Revenu Québec: 10,313 rows, each within ten cents.',
      'The open dataset has a 2027 file; the 2026 file stays available. Articles written in 2026 keep their 2026 figures.',
    ],
  },
  {
    date: '2026-10-31',
    title: 'Under 18: no CPP',
    points: [
      'Every calculator now has a box for "I\'m under 18". Employers don\'t deduct CPP (QPP in Quebec) until the first pay in the month after your 18th birthday, so the calculator no longer takes it off. EI and income tax don\'t depend on age and are unchanged.',
      'At Ontario\'s $17.95 minimum wage and 12 hours a week, that is $17.62 more in each two-week paycheque.',
      'If you tick it, the anonymous record notes yes or no, never your age. The privacy policy lists it.',
    ],
  },
  {
    date: '2026-10-06',
    title: 'Anonymous counter now records the pay-stub extras you enter, as ranges',
    points: [
      'Union dues, other deductions, bonus, commission and RSUs as a share of pay; disability premium, holiday or sick pay and taxable benefits as yes/no; how your employer matches RRSP contributions; whether tips go through payroll. Never the amounts.',
      'The privacy policy (English and French) lists them. Opting out stops them like everything else.',
    ],
  },
  {
    date: '2026-09-28',
    title: 'Two new anonymous ranges: time to first result, and form changes',
    points: [
      'The anonymous counter now records how long it took to reach your first result and how many times you changed the form, each as a range only — never timestamps, keystrokes or clicks. Opting out stops both, like everything else.',
      'The privacy policy (English and French) lists both.',
    ],
  },
  {
    date: '2026-09-27',
    title: 'Supporting a spouse: the TD1 spouse amount',
    points: [
      'Every calculator now has a box for "I support a spouse or common-law partner", with their estimated net income. It adds the federal and provincial spouse amounts from the 2026 TD1 forms, which lowers the tax withheld once your employer has a TD1 claiming it. For a spouse with no income that is about $2,300 a year federally, plus a provincial amount.',
      'To check it, the tax engine is now tested against every claim-code column of the CRA\'s payroll tables, not only the basic one: 76,032 figures across 13 provinces and territories, each within ten cents.',
      'If you tick it, the anonymous record notes yes or no, never your spouse\'s income. The privacy policy lists it.',
      'The privacy policy now also says that our page-view counter records the approximate location of your connection (city level, rounded to about 11 km) and your device, browser and operating-system family. It always did; the policy did not say so.',
    ],
  },
  {
    date: '2026-09-26',
    title: 'Work backwards from the take-home you want',
    points: [
      'In the annual-salary calculator, enter the take-home you want each month or year and it finds the salary that leaves exactly that, to the dollar, for your province, pay frequency, RRSP and extras. The answer comes from the same engine that is checked against the CRA tables, and every release now also checks that it lands on the exact dollar for every province.',
      'If you use it, the anonymous record of that calculation includes the monthly take-home you asked for as a range, never the amount. The privacy policy lists it.',
      'The yearly summary now says how many of the year\'s 260 working days\' pay go to income tax, and separately how many go into CPP/QPP and EI, which come back as a pension and insurance rather than being spent by government.',
    ],
  },
  {
    date: '2026-09-25',
    title: 'Clearer privacy policy, a more accessible site, and a widget that works in a strict sandbox',
    points: [
      'The privacy policy now opens with exactly what stays on your device and what is sent. The previous version said hours were never sent, while a later section listed the work pattern the shift and timesheet calculators send; both now say the same thing. It also lists every item the site keeps in your browser. The About page no longer says that no data leaves your device.',
      'It also now says plainly that buying a report is the one case where the salary you enter reaches us: the report is built from it, and Stripe keeps it with the payment so the report can be reopened. Our own records keep only the income range.',
      'The location section now says that a postal-code prefix you entered is included with each later calculation in the same browser until you change or clear it, and that the connection-based point is an approximation rather than a city centre.',
      'Text across the site was too faint for some readers. Every public page now meets the WCAG 2.1 AA contrast standard, and this is checked automatically after every update.',
      'The embeddable calculator now labels its fields for screen readers and announces the result once you stop typing, and it works inside the strictest iframe sandbox a publishing site can set.',
      'The open take-home dataset now carries the date its figures last changed (September 15, 2026), which updates automatically whenever a correction changes them.',
    ],
  },
  {
    date: '2026-09-22',
    title: 'Six withholding rules corrected against the CRA\'s own guides',
    points: [
      'Timesheets: overtime is now counted by calendar week wherever you are in Canada; near midnight the week could previously be split in the wrong place.',
      'A one-off payment such as a bonus, entered in the hourly calculator, is now taxed the way employers are told to withhold it (the CRA\'s bonus method) rather than as if it were earned every pay.',
      'Taxable benefits that are not paid in cash no longer attract EI premiums, which the CRA does not charge on them.',
      'Daily pay is now treated as 240 pay periods a year, as the CRA\'s tables do.',
      'An employer\'s matching contribution to a group RRSP now adds to CPP and EI, as the CRA requires.',
      'The timesheet asks how your tips are paid. Tips a customer hands you directly have no CPP or EI withheld; they are still taxable.',
      'The tax tips panel now takes its marginal rate and RRSP savings from the same engine as the calculator. Its own formula had shown some rates too low (19.05% instead of 31.48% at $100,000 in Ontario).',
    ],
  },
  {
    date: '2026-09-15',
    title: 'Every paycheque figure is now checked against the government\'s own withholding tables',
    points: [
      'The calculator is now tested, before every update goes live, against the payroll deduction tables the Canada Revenue Agency publishes for employers — more than 10,000 rows covering federal tax, every province\'s and territory\'s tax, CPP and EI — and against Revenu Québec\'s table for Quebec income tax. If any figure drifts more than a few cents from the official tables, the update is blocked.',
      'Building that check found two more errors, now fixed. Quebec: the calculator gave Quebec income-tax credits for QPP and EI contributions, which Quebec does not allow, and left out Quebec\'s deduction for workers. Quebec take-home figures were too high by about $300 a year and are now lower; on $80,000, from $57,390 to $57,012.',
      'Yukon: above $181,440 of income, Yukon\'s basic personal amount shrinks the same way the federal one does. The calculator did not apply that, so Yukon withholding for high earners was about $100 a year too low.',
      'Where British Columbia\'s mid-year rate change makes the official July tables differ from a full-year figure, the calculator shows the full-year amount; the difference is at most about $2 a pay for incomes between roughly $42,000 and $48,000.',
    ],
  },
  {
    date: '2026-09-15',
    title: 'Take-home pay corrected upward in every province — two CRA payroll rules were missing',
    points: [
      'A reader asked whether the calculator was using Saskatchewan\'s 2026 basic personal amount of $20,381. It was — but checking every step against the Canada Revenue Agency\'s payroll formulas turned up two rules the calculator did not apply, in every province.',
      'The Canada employment amount: every employee gets a federal credit on the first $1,501 of employment income, worth about $210 a year. It was not being given.',
      'Enhanced CPP: since 2019 the "enhanced" part of your CPP contribution (and all of CPP2) is deducted from your income before tax, which is worth your marginal tax rate, instead of a credit at the lowest rate. The calculator treated all of it as a credit.',
      'What changed for you: most take-home figures rise by about $200 to $500 a year. On a $60,000 Saskatchewan salary, total deductions drop from $13,739 to $13,480; on $80,000 in Ontario, take-home rises from $59,994 to $60,303. Your actual pay has not changed — the estimate now matches what your employer withholds.',
      'Every published figure on the site — province guides, comparisons, studies and French articles — was recalculated with the corrected rules, and the iPhone app gets the same fix in its next update.',
    ],
  },
  {
    date: '2026-09-15',
    title: 'Where your pay sits in your neighbourhood; new privacy policy, terms and refund policy',
    points: [
      'Under every result you can now enter the first three characters of your postal code, or press "use my location", and see where that income sits among the people who file taxes in that exact area — from the Canada Revenue Agency\'s tax-filer statistics by postal area. Both are optional and off until you act.',
      'What is kept, stated plainly: the three characters only (never a full postal code), and a shared location rounded to about 1 km on your device before it is sent — about 11 km in rural areas. The privacy policy now says this, says that the resulting neighbourhood statistics are published and may be licensed to researchers and real-estate or financial companies as counts for areas of thousands of households, and names the person in charge of privacy.',
      'The privacy policy was rewritten in full and now exists in French as well. It also describes the one cookie the site uses (only if you sign in), local storage, and the page-view counters.',
      'New pages: Terms of Service and Refund Policy — the two $9 reports are refunded on request within 14 days.',
      'Every article cover that was a stock photo loaded from another company\'s server is now an image we made and host ourselves, so reading an article no longer contacts any third party.',
      'The usage dataset (what people check, observed from the calculator) is now free for research, journalism and personal use under CC BY-NC-SA 4.0; commercial use needs a licence. The take-home pay dataset, computed from published tax rules, stays CC BY 4.0. Copies downloaded before today keep the licence they came with.',
      'The data room now shows calculations by postal area (with small groups withheld), a heartbeat per data source so a silent source is noticed within a week, and a list of known gaps in the data.',
    ],
  },
  {
    date: '2026-09-15',
    title: 'Alberta tax description corrected; location data made coarser',
    points: [
      'The province comparison said Alberta has a "flat 10%" tax rate. It has not since 2015, and since 2025 the first $61,200 is taxed at 8%. The text now states the brackets the calculator actually uses.',
      'Anonymous usage statistics now store a map position rounded to about 11 km instead of a city-centre point with street-level precision. Existing records were rounded the same way. No IP address was ever stored; this narrows what is kept even further, and the privacy policy now describes exactly what is recorded.',
      'The iPhone app\'s anonymous usage statistics had been silently rejected since August 27 because of a missing field; the server now accepts them. Nothing changes for app users.',
      'Page titles: the Ontario calculator now says "Salary & Hourly Take-Home" so people searching for a salary calculator can see it does that too.',
    ],
  },
  {
    date: '2026-09-02',
    title: 'Ontario Health Premium added — Ontario take-home figures are now lower',
    points: [
      'Ontario paycheques have a health premium withheld alongside income tax, and this calculator was not deducting it. Ontario take-home figures were too high by $300 to $750 a year depending on income, and are now correct.',
      'What changed for you: on a $50,000 Ontario salary the annual take-home shown drops from $40,535 to $39,935; on $85,000, from $64,100 to $63,350. Nothing about your actual pay has changed — only the estimate on this site, which now matches your pay stub.',
      'Also added: the Ontario and British Columbia tax reductions, which cut provincial tax to zero at low incomes, and the federal basic personal amount phase-out that applies above $181,440 of income.',
      'These come from the Canada Revenue Agency payroll formulas — the same rules your employer uses to decide what to withhold. Every province was rechecked against them; New Brunswick, Prince Edward Island and Newfoundland and Labrador needed no change.',
      'One deliberate omission: Nova Scotia has a low-income tax reduction worth up to $300, but it is claimed when you file your return, not taken off your pay. Including it would make the paycheque figure wrong, so it stays out — you get it back at tax time.',
      'Published figures across the site were rechecked and the affected minimum-wage article was recalculated.',
    ],
  },
  {
    date: '2026-08-16',
    title: 'Tech wage benchmark updated in the pay-comparison chart',
    points: [
      'The technology industry benchmark in the wage-comparison chart was refreshed to reflect the latest Job Bank wage report — the typical full-time tech salary now shows as roughly $100,000, up from roughly $90,000.',
      'Every other industry benchmark and all provincial wage figures were checked against the latest Statistics Canada release and found unchanged.',
      'Figures throughout the calculator come from Statistics Canada and Job Bank, and are reviewed every six months.',
    ],
  },
  {
    date: '2026-08-08',
    title: 'iOS app 1.1.0 — ten languages',
    points: [
      'The iPhone app now matches the website: English, French, Chinese, Punjabi, Hindi, Tagalog, Spanish, Ukrainian, Korean, and Vietnamese.',
      'The app picks your language automatically from your iPhone settings, and you can switch any time from the globe button.',
      'Same 2026 tax engine as the website, verified line for line.',
    ],
  },
  {
    date: '2026-08-08',
    title: 'Industry wage benchmarks recalibrated to Statistics Canada 2025 data',
    points: [
      'All 13 industry benchmarks in the wage-comparison chart were rebased on Statistics Canada Table 14-10-0064-01 (median wage, full-time employees, 2025 reference year).',
      'Technology uses the Job Bank occupation median rather than a payroll average; retail is adjusted for the wholesale-retail blend in the source table.',
      'These benchmarks are now audited every six months.',
    ],
  },
  {
    date: '2026-08-07',
    title: '7 new languages — now 10 in total',
    points: [
      'Added Punjabi (ਪੰਜਾਬੀ), Hindi (हिन्दी), Tagalog, Spanish (Español), Ukrainian (Українська), Korean (한국어), and Vietnamese (Tiếng Việt) across the full calculator, joining English, French, and Chinese.',
      'The embeddable widget accepts all ten languages via the ?lang= parameter.',
      'New industry wage-comparison chart: pick your industry and see where your pay sits against Canada-wide benchmarks.',
      'Cleaner mobile reading: long explainer sections are now tap-to-expand.',
    ],
  },
  {
    date: '2026-08-06',
    title: 'Free embeddable widget for publishers',
    points: [
      'Any site can embed the take-home pay calculator with a copy-paste iframe — see /widget.',
      'Anonymous aggregate usage statistics program launched (income brackets only, never exact amounts — details in the privacy policy).',
    ],
  },
  {
    date: '2026-07-15',
    title: 'iOS app 1.0.9 — trilingual',
    points: [
      'The iOS app now matches the website in English, French, and Chinese.',
    ],
  },
  {
    date: '2026-07-02',
    title: 'iOS app 1.0.8 — 2026 tax engine',
    points: [
      'App updated to the full 2026 engine, including the 14% federal first-bracket rate.',
      'Fixed decimal input on hourly wages.',
    ],
  },
  {
    date: '2026-06-27',
    title: 'Provincial comparison tables and open FAQ',
    points: [
      'Homepage now answers the big questions directly: 2026 take-home by province at $80,000, and take-home at $50k/$75k/$100k across BC, Ontario, Alberta, and Quebec.',
      'Compare-provinces page gained a full 13-province/territory static table.',
    ],
  },
  {
    date: '2026-06-26',
    title: 'Open dataset',
    points: [
      'Published the calculator’s 2026 rules output as an open CC-BY dataset (CSV/JSON) — see /data.',
    ],
  },
  {
    date: '2026-06-11',
    title: 'Salary-after-tax pages for real numbers',
    points: [
      'Hundreds of precomputed salary-by-province pages with exact 2026 figures from the rules engine.',
    ],
  },
  {
    date: '2026-05-20',
    title: 'French and Chinese interfaces',
    points: [
      'Full calculator UI available in French and Chinese with automatic browser-language detection.',
    ],
  },
  {
    date: '2026-03-01',
    title: 'CanPay Insights launches',
    points: [
      'Free Canadian take-home pay calculator: hourly, annual salary, and timesheet modes, all 13 provinces and territories, 2026 tax year, no signup.',
      'iOS app live on the App Store.',
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-pearl font-sans">
      <SiteHeader lang="en" />
      <main className="mx-auto max-w-3xl px-4" role="main">
        <PageHero
          title="Changelog"
          lead="Every meaningful update to the calculator, newest first. Built continuously since March 2026."
        />
        <ol className="relative space-y-6 border-l border-line pl-6 md:pl-8">
          {ENTRIES.map((e) => (
            <li key={e.date + e.title} className="relative">
              <span aria-hidden="true" className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full bg-red-600 ring-4 ring-pearl md:-left-[37px]" />
              <article className="rounded-2xl border border-line bg-white p-5 md:p-6">
                <time dateTime={e.date} className="text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums text-mute">
                  {e.date}
                </time>
                <h2 className="mt-1.5 font-display text-xl font-semibold leading-snug text-ink">{e.title}</h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink-2 marker:text-ink-5">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}

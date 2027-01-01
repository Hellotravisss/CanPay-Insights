import type { Article } from './types';

// Original data studies computed with the CanPay Insights tax engine.
// These are designed to be citable: methodology, sources, and exact figures included.

export const studyArticles: Article[] = [
  {
    id: 'study-1',
    slug: 'minimum-wage-take-home-pay-canada-2026',
    title: 'Minimum Wage Take-Home Pay in Every Canadian Province (2026 Data)',
    subtitle:
      'We calculated what a full-time minimum wage worker actually keeps after federal tax, provincial tax, CPP, and EI in all 13 provinces and territories',
    excerpt:
      'Nunavut minimum wage workers take home $35,265 a year while Alberta workers keep $26,989 — an $8,276 gap. Current 2026 data on what minimum wage is really worth after taxes in every province.',
    metaTitle: 'Minimum Wage After Tax by Province: 2026 Canadian Data Study',
    metaDescription:
      'Original 2026 data: full-time minimum wage take-home pay in all 13 Canadian provinces and territories. Nova Scotia workers lose 18.8% to deductions; Alberta workers lose 13.5%.',
    keywords: [
      'minimum wage after tax canada',
      'minimum wage take home pay',
      'minimum wage by province 2026',
      'minimum wage ontario after tax',
      'minimum wage bc after tax',
      'living on minimum wage canada',
    ],
    category: 'salary',
    tags: ['Minimum Wage', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-06-12',
    updatedAt: '2026-10-01',
    readTime: 9,
    imageUrl: '/blog/covers/minimum-wage-take-home-2026.png',
    directAnswer:
      'As of October 2026, a full-time minimum wage worker takes home between $26,989 a year (Alberta, $15.00/hr) and $35,265 a year (Nunavut, $20.17/hr) after federal tax, provincial tax, CPP, and EI. In Ontario ($17.95/hr), full-time minimum wage works out to $30,911 a year or about $2,576 a month after deductions.',
    faq: [
      {
        question: 'How much does a minimum wage worker take home in Ontario in 2026?',
        answer:
          'At Ontario’s $17.95 minimum wage (in force since October 1, 2026), a full-time worker (40 hours/week) grosses $37,336 a year and takes home approximately $30,911 after federal tax, provincial tax, CPP, EI, and the Ontario Health Premium — about $2,576 per month, or a net hourly rate of $14.86.',
      },
      {
        question: 'Which province has the highest minimum wage take-home pay in Canada?',
        answer:
          'Nunavut, at $20.17/hr, produces the highest full-time take-home pay: about $35,265 a year. Among provinces (excluding territories), British Columbia leads at roughly $31,889 a year on its $18.25 minimum wage, followed by Ontario at $30,911.',
      },
      {
        question: 'How much tax does a minimum wage worker pay in Canada?',
        answer:
          'Combined deductions (income tax + CPP + EI) take between 13.5% (Alberta) and 18.8% (Nova Scotia) of a full-time minimum wage salary in 2026. Income tax alone is relatively small at these earnings levels; CPP and EI contributions make up a large share of the total deductions.',
      },
      {
        question: 'Is minimum wage in BC or Ontario worth more after tax?',
        answer:
          'BC’s $18.25 minimum wage nets about $31,889 a year for full-time work versus $30,911 in Ontario at $17.95 — a difference of roughly $978 a year or $81 a month in BC’s favour, before considering cost-of-living differences.',
      },
    ],
    content: `
## What Minimum Wage Is Really Worth in 2026

Minimum wage headlines always quote the hourly rate. But a $17.00 wage in one province and a $16.60 wage in another can leave a worker with almost the same money in the bank, because provincial taxes and payroll deductions differ sharply across Canada.

We ran every provincial and territorial minimum wage (current as of October 1, 2026, re-verified that morning on each government's own site; Prince Edward Island's page could not be reached due to an automated-access block, so its rate is confirmed via the province's April 2026 announcement and corroborating news coverage) through the CanPay Insights tax engine to answer one question: **what does a full-time minimum wage worker actually keep?**

### Key findings

- **The national gap is $8,276 a year.** A full-time minimum wage worker in Nunavut takes home $35,265; in Alberta, $26,989.
- **Nova Scotia takes the biggest bite.** Deductions consume 18.8% of a minimum wage salary in Nova Scotia — the highest in Canada. Alberta takes the smallest share (13.5%), but its $15.00 wage is so low that Alberta workers still finish last in actual dollars.
- **PEI's higher wage mostly evaporates.** PEI's $17.30 wage is 70 cents above Quebec's $16.60, but after deductions the difference shrinks to about $89 a month.
- **Saskatchewan nearly catches Manitoba.** Saskatchewan pays 70 cents less per hour than Manitoba, but its lower deductions close the annual net gap to just $485.

### Full results: minimum wage take-home pay by province (rates in force October 1, 2026)

Figures assume full-time hours (40 hours/week, 2,080 hours/year), basic personal amounts only, and 2026 tax rates.

| Province | Min. wage | Gross (full-time) | Take-home / year | Take-home / month | Net hourly | Deduction rate |
| --- | --- | --- | --- | --- | --- | --- |
| Nunavut | $20.17 | $41,954 | **$35,265** | $2,939 | $16.95 | 15.9% |
| Yukon | $18.51 | $38,501 | **$32,152** | $2,679 | $15.46 | 16.5% |
| British Columbia | $18.25 | $37,960 | **$31,889** | $2,657 | $15.33 | 16.0% |
| Ontario | $17.95 | $37,336 | **$30,911** | $2,576 | $14.86 | 17.2% |
| Northwest Territories | $17.20 | $35,776 | **$30,238** | $2,520 | $14.54 | 15.5% |
| Prince Edward Island | $17.30 | $35,984 | **$29,470** | $2,456 | $14.17 | 18.1% |
| Nova Scotia | $17.00 | $35,360 | **$28,706** | $2,392 | $13.80 | 18.8% |
| Quebec | $16.60 | $34,528 | **$28,402** | $2,367 | $13.66 | 17.7% |
| Newfoundland and Labrador | $16.35 | $34,008 | **$28,109** | $2,342 | $13.51 | 17.3% |
| Manitoba | $16.40 | $34,112 | **$28,082** | $2,340 | $13.50 | 17.7% |
| Saskatchewan | $15.70 | $32,656 | **$27,597** | $2,300 | $13.27 | 15.5% |
| New Brunswick | $15.90 | $33,072 | **$27,370** | $2,281 | $13.16 | 17.2% |
| Alberta | $15.00 | $31,200 | **$26,989** | $2,249 | $12.98 | 13.5% |

*Deduction rate = (federal tax + provincial tax + CPP/QPP + EI, and QPIP in Quebec) as a share of gross pay.*

### The hourly rate you never see on the poster

Translating take-home pay back into an hourly figure shows how much of every advertised minimum wage hour a worker actually keeps:

- **Nunavut:** $20.17 advertised → **$16.95 in the bank**
- **Ontario:** $17.95 advertised → **$14.86 in the bank**
- **Quebec:** $16.60 advertised → **$13.66 in the bank**
- **Alberta:** $15.00 advertised → **$12.98 in the bank**

No Canadian jurisdiction lets a full-time minimum wage worker keep more than 87% of their gross pay — Alberta, the lightest, keeps 86.5%.

### Why the deduction rates differ so much

At minimum wage income levels ($31,000–$41,000 a year), three things drive the differences:

1. **Provincial basic personal amounts.** Provinces with low basic personal amounts — Nova Scotia ($11,932) and Ontario ($12,989) are among the lowest — start taxing income much earlier than Alberta ($22,769) or the territories, and Nova Scotia pairs that with a first-bracket rate of 8.79%, well above Ontario (5.05%) or BC (5.60%).
2. **Quebec's separate system.** Quebec layers QPP (at a higher rate than CPP) and QPIP on top of income tax, partly offset by the federal Quebec abatement.
3. **CPP and EI are flat at this level.** CPP (5.95%) and EI (1.63%) apply almost uniformly, so they hit low earners proportionally harder than higher earners who exceed the contribution ceilings.

### Wage increases that took effect October 1, 2026

Five jurisdictions raised their minimum wage today, and the table above already reflects the new rates:

- Ontario: $17.60 → $17.95
- Saskatchewan: $15.35 → $15.70
- Manitoba: $16.00 → $16.40
- Prince Edward Island: $17.00 → $17.30
- Nova Scotia: $16.75 → $17.00

### Methodology

Calculations use the CanPay Insights tax engine with 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums. We assume a single worker, full-time hours (2,080 hours/year), no RRSP contributions, no benefits, and basic personal amounts only. Real paycheques will vary with credits, benefits, and actual hours. Minimum wage rates are current as of October 1, 2026, sourced from the [Government of Canada minimum wage database](https://minwage-salairemin.service.canada.ca/en/general.html) and provincial announcements; Prince Edward Island's rate was confirmed via the province's official April 2026 announcement and corroborating news coverage, since its government page blocks automated access.

You can verify any figure with our [free payroll calculator](/) or the province pages, for example the [Ontario paycheck calculator](/ontario-paycheck-calculator) and the [hourly wage calculator](/hourly-wage-calculator).

*This study is free to cite and republish with attribution and a link to this page.*
`,
  },
  {
    id: 'study-2',
    slug: 'cpp2-second-additional-cpp-2026',
    title: 'CPP2 in 2026: The Second CPP Contribution Explained (With Real Numbers)',
    subtitle:
      'If you earn more than the first CPP ceiling, a second contribution called CPP2 comes off your paycheque. Here is exactly how much, and who pays it.',
    excerpt:
      'CPP2 is an extra 4% contribution on income above the first CPP ceiling. In 2026 that means up to about $416 more off your pay. Here is how CPP2 works in 2026, who pays it, and what it costs.',
    metaTitle: 'CPP2 2026 Explained: Second Additional CPP Contribution & Rates',
    metaDescription:
      'What is CPP2 in 2026? The second additional CPP contribution is 4% on earnings above the first ceiling. See who pays CPP2, how much it costs, and 2025 vs 2026 figures.',
    keywords: [
      'cpp2 2026',
      'second additional cpp contribution',
      'cpp2 contribution 2026',
      'cpp2 explained',
      'what is cpp2',
      'cpp second ceiling 2026',
    ],
    category: 'tax',
    tags: ['CPP', 'CPP2', '2026', 'Payroll Deductions'],
    publishedAt: '2026-06-13',
    readTime: 6,
    directAnswer:
      'CPP2 is a second CPP contribution of 4% (employee) on the part of your income that falls between the first earnings ceiling (YMPE) and a higher second ceiling (YAMPE). In 2026 it applies between $74,600 and $85,000, costing higher earners up to about $416 extra per year on top of regular CPP. You only pay it if you earn above the first ceiling.',
    faq: [
      {
        question: 'What is CPP2?',
        answer:
          'CPP2 (the second additional CPP contribution) is a 4% contribution on earnings between the first CPP ceiling (YMPE) and a higher second ceiling (YAMPE). It was phased in starting in 2024 as part of the CPP enhancement. It is separate from, and on top of, the regular 5.95% CPP contribution.',
      },
      {
        question: 'Who has to pay CPP2 in 2026?',
        answer:
          'Only people who earn more than the first CPP ceiling. If your annual pensionable income is below the YMPE ($74,600 in 2026), you pay no CPP2 at all. Above that, CPP2 applies to the portion between the two ceilings.',
      },
      {
        question: 'How much does CPP2 cost?',
        answer:
          'In 2026, CPP2 applies at 4% on income between $74,600 and $85,000 — a maximum of about $416 for the employee (employers match it). Use our calculator to see your exact figure.',
      },
      {
        question: 'Is CPP2 the same as the CPP enhancement?',
        answer:
          'CPP2 is the final piece of the CPP enhancement that began in 2019. The first part gradually raised the regular contribution rate to 5.95%; CPP2 added a second, higher earnings band starting in 2024. Together they mean higher earners contribute more and will receive a larger CPP pension in retirement.',
      },
    ],
    content: `
## What is CPP2?

If you earn a higher income, you may have noticed a new line on your pay stub: a second CPP contribution, often labelled **CPP2**. It is not an error — it is the final stage of the CPP enhancement that Canada has been phasing in since 2019.

Regular CPP takes 5.95% of your pensionable earnings up to the first ceiling. **CPP2 adds a second 4% contribution** on the slice of income between that first ceiling and a higher second ceiling. You only pay it if you earn above the first ceiling.

## CPP2 in 2025 vs 2026

The two ceilings have official names: the **YMPE** (Year's Maximum Pensionable Earnings — the first ceiling) and the **YAMPE** (Year's Additional Maximum Pensionable Earnings — the second ceiling).

| | First ceiling (YMPE) | Second ceiling (YAMPE) | CPP2 rate | Max CPP2 (employee) |
| --- | --- | --- | --- | --- |
| 2025 | $71,300 | $81,200 | 4% | ~$396 |
| 2026 | $74,600 | $85,000 | 4% | ~$416 |

The CRA announces the new ceilings each autumn for the year ahead. The 4% rate stays the same — only the earnings bands move up with average wages.

## Who actually pays CPP2

- **Earning under the first ceiling** ($74,600 in 2026): you pay **no CPP2** at all.
- **Earning between the two ceilings**: you pay 4% on the amount above the first ceiling.
- **Earning above the second ceiling**: you pay the full maximum CPP2, then contributions stop for the year.

So CPP2 is purely a higher-earner deduction. Someone on $60,000 never sees it; someone on $90,000 pays the full amount.

## What CPP2 costs you on each paycheque

Because CPP2 is capped, the most an employee pays in 2026 is **$416 for the year** — about $16 per bi-weekly cheque if spread evenly. Your employer pays the same amount again. It is modest, but it stacks on top of regular CPP, EI, and income tax, which is why your take-home pay can feel lower than expected once your salary crosses the first ceiling.

## CPP2 vs regular CPP

| | Regular CPP | CPP2 |
| --- | --- | --- |
| Rate (employee) | 5.95% | 4% |
| Applies to | $3,500 up to first ceiling | First ceiling up to second ceiling |
| Who pays | Almost all workers | Only higher earners |

Both are mandatory and both are matched by your employer. The upside: higher contributions today mean a larger CPP pension when you retire.

## See your own number

CPP2 is built into the CanPay Insights calculator. Enter your salary and province to see exactly how much CPP, CPP2, EI, and tax come off your pay in 2026 — try the [free payroll calculator](/), or check any salary with [salary after tax in Canada](/salary-after-tax-canada).

*Figures reflect 2026 CRA ceilings, with 2025 shown for comparison. Always confirm the current year's amounts with the CRA or use the calculator for an up-to-date estimate.*
`,
  },
  {
    id: 'study-3',
    slug: 'how-much-cpp-will-i-pay-2026',
    title: 'CPP Contributions 2026: Rates, Maximums, and What You Pay by Salary',
    subtitle: 'Your exact CPP and CPP2 contribution at every income level, from $40,000 to $150,000.',
    excerpt:
      'CPP costs 5.95% between $3,500 and $74,600 — a maximum of $4,230.45 — plus 4% CPP2 up to $85,000, another $416. The most anyone pays in 2026 is $4,646.45, reached at a salary of $85,000.',
    metaTitle: 'CPP 2026: Rates, Maximum Contribution and Cost by Salary',
    metaDescription:
      'The 2026 CPP maximum is $4,230.45 on earnings to $74,600, plus $416 of CPP2 to $85,000 — $4,646.45 in total. See what you pay at every salary level.',
    keywords: [
      'how much cpp will i pay',
      'cpp contribution by salary',
      'how much cpp on 60000',
      'cpp deduction 2026',
      'maximum cpp contribution 2026',
      'cpp on 70000 ontario',
    ],
    category: 'tax',
    tags: ['CPP', '2026', 'Payroll Deductions'],
    publishedAt: '2026-06-13',
    readTime: 5,
    directAnswer:
      'In 2026, most workers pay 5.95% CPP on earnings between $3,500 and $74,600, plus 4% CPP2 between $74,600 and $85,000. On a $60,000 salary that is about $3,362 for the year; on $80,000 about $4,446; and CPP plus CPP2 maxes out at about $4,646 once you earn $85,000 or more. Quebec uses QPP instead, which is slightly higher.',
    faq: [
      {
        question: 'How much CPP do I pay on $60,000?',
        answer:
          'About $3,362 for the year in 2026 (roughly $129 per bi-weekly cheque), made up of 5.95% CPP on earnings above the $3,500 exemption. Your employer pays the same amount.',
      },
      {
        question: 'What is the maximum CPP contribution in 2026?',
        answer:
          'In 2026 the maximum employee contribution is about $4,646 including CPP2 ($4,230.45 regular CPP plus $416 CPP2). You hit the maximum once your pensionable income reaches the second ceiling ($85,000 in 2026).',
      },
      {
        question: 'Does everyone pay the same CPP?',
        answer:
          'No. CPP is a percentage of income up to a cap, so lower earners pay less in dollars. Quebec workers pay QPP (a higher rate) instead of CPP, plus QPIP. Everyone stops contributing once they reach the yearly maximum.',
      },
    ],
    content: `
## 2026 CPP rates and maximums at a glance

| | Rate | Applies to | Maximum you pay |
| --- | --- | --- | --- |
| **CPP** | 5.95% | $3,500 – $74,600 | **$4,230.45** |
| **CPP2** | 4.00% | $74,600 – $85,000 | **$416.00** |
| **Combined** | | | **$4,646.45** |

Those are the employee amounts. Your employer pays the same again, so twice that
goes into your CPP account. Self-employed workers pay both halves — $9,292.90 at
the maximum.

You hit the maximum once you earn $85,000; below that you pay less, and the table
below shows exactly how much at each salary.

## How much CPP you pay, by salary

CPP (the Canada Pension Plan) takes **5.95% of your earnings** between the $3,500 basic exemption and the first ceiling ($74,600 in 2026). Earn above that and you also pay **CPP2** — an extra 4% up to a second ceiling. Here is what that works out to at each income level for 2026:

| Annual salary | Your CPP contribution (incl. CPP2) | Per bi-weekly cheque |
| --- | --- | --- |
| $40,000 | $2,172 | $84 |
| $50,000 | $2,767 | $106 |
| $60,000 | $3,362 | $129 |
| $70,000 | $3,957 | $152 |
| $80,000 | $4,446 | $171 |
| $90,000+ | $4,646 (maximum) | $179 |

Your employer pays the same amount again on your behalf.

## When CPP "maxes out"

Notice the numbers stop climbing at about **$4,646**. Once your pensionable income passes the second ceiling ($85,000 in 2026), you have paid the full year's CPP and contributions stop until January. That is why a December paycheque can suddenly look bigger for higher earners.

## Quebec is different

Quebec workers pay **QPP** instead of CPP. The QPP rate is a little higher than CPP, and Quebec also has QPIP (parental insurance). So a Quebec worker on $60,000 pays more toward QPP than an Ontario worker pays toward CPP. See the [Quebec paycheck calculator](/quebec-paycheck-calculator) for exact figures.

## See your exact number

These are estimates with basic amounts only. For your real number — including income tax, EI, and your province — use the [free payroll calculator](/) or the [CPP & EI calculator](/cpp-ei-calculator). New to CPP2? Read [CPP2 explained for 2026](/blog/cpp2-second-additional-cpp-2026).

*Figures use 2026 CRA ceilings. Confirm current amounts with the CRA or use the calculator.*
`,
  },
  {
    id: 'study-4',
    slug: 'how-much-ei-will-i-pay-2026',
    title: 'How Much EI Will I Pay in 2026? (Premiums by Salary)',
    subtitle: 'Your Employment Insurance premium at every income level, and where it maxes out.',
    excerpt:
      'EI is 1.63% of insurable earnings in 2026, maxing out at about $1,123 once you earn around $68,900. On a $50,000 salary you pay about $815. Full EI premium table by salary, plus Quebec rates.',
    metaTitle: 'How Much EI Will I Pay in 2026? EI Premiums by Salary',
    metaDescription:
      'See how much EI you pay by salary in 2026. EI is 1.63% of insurable earnings, maxing out at about $1,123. Quebec pays a lower EI rate. Full table by income.',
    keywords: [
      'how much ei will i pay',
      'ei premium by salary',
      'maximum ei contribution 2026',
      'ei deduction 2026',
      'how much ei on 50000',
      'ei rate quebec',
    ],
    category: 'tax',
    tags: ['EI', '2026', 'Payroll Deductions'],
    publishedAt: '2026-06-13',
    readTime: 4,
    directAnswer:
      'In 2026, EI is deducted at 1.63% of insurable earnings outside Quebec, up to a maximum of about $1,123 per year (reached around $68,900 of income). On $50,000 you pay about $815; on $60,000 about $978. Quebec uses a lower EI rate (it runs QPIP separately), maxing out at about $896.',
    faq: [
      {
        question: 'How much EI do I pay on $50,000?',
        answer:
          'About $815 for the year in 2026 outside Quebec (1.63% of insurable earnings). In Quebec the EI rate is lower, so you would pay less but also contribute to QPIP separately.',
      },
      {
        question: 'What is the maximum EI premium in 2026?',
        answer:
          'In 2026 the maximum employee EI premium is about $1,123 outside Quebec, reached once your income hits the maximum insurable earnings (around $68,900). Quebec\'s EI maximum is lower at about $896.',
      },
      {
        question: 'Why is EI lower in Quebec?',
        answer:
          'Quebec runs its own parental insurance plan (QPIP), so the federal EI rate is reduced for Quebec workers. You pay less EI but contribute to QPIP instead, which together cover similar benefits.',
      },
    ],
    content: `
## How much EI you pay, by salary

Employment Insurance (EI) is deducted at **1.63% of insurable earnings** in 2026 (outside Quebec), up to a yearly maximum. Here is the premium at each income level for 2026:

| Annual salary | EI premium (most provinces) | EI premium (Quebec) |
| --- | --- | --- |
| $40,000 | $652 | $520 |
| $50,000 | $815 | $650 |
| $60,000 | $978 | $780 |
| $70,000+ | $1,123 (maximum) | $896 (maximum) |

## When EI "maxes out"

EI stops at about **$1,123** (outside Quebec) once your income reaches the maximum insurable earnings — around $68,900 in 2026. After that, no more EI comes off for the rest of the year, regardless of how much you earn.

## Quebec pays less EI

Because Quebec runs its own **QPIP** (Quebec Parental Insurance Plan), Quebec workers pay a lower federal EI rate — maxing out around $896 instead of $1,123 — but also contribute to QPIP separately. The [Quebec paycheck calculator](/quebec-paycheck-calculator) shows both.

## See your exact number

For your real take-home pay including income tax, CPP, and EI for your province, use the [free payroll calculator](/) or the [CPP & EI calculator](/cpp-ei-calculator). Curious how much CPP you pay? See [how much CPP you pay by salary](/blog/how-much-cpp-will-i-pay-2026).

*Figures use 2026 CRA rates. Confirm current rates with the CRA or use the calculator.*
`,
  },
  {
    id: 'study-5',
    slug: 'commission-tax-canada-2026',
    title: 'Commission Tax in Canada 2026: How Much You Actually Take Home',
    subtitle: 'Commission is not taxed higher than salary — it is withheld higher. Here is what you really keep.',
    excerpt:
      'Commission is taxed at the same rates as salary in Canada — it just gets withheld more on lump-sum cheques. An Ontario salesperson on a $50,000 base keeps about 67% of each commission dollar after tax. Real take-home by province, the bonus-method withholding explained, and the Line 22900 deductions only commission employees can claim.',
    metaTitle: 'Commission Tax in Canada 2026: How Much You Take Home',
    metaDescription:
      'Is commission taxed higher than salary in Canada? No — it is withheld higher, not taxed higher. See how much commission you actually keep after tax by province, plus CPP/EI, the bonus method, and commission-employee deductions.',
    keywords: [
      'commission tax calculator canada',
      'how is commission taxed in canada',
      'is commission taxed higher than salary canada',
      'why is my commission taxed so much',
      'how much of my commission do i keep',
      'commission take home pay canada',
      'real estate commission tax canada',
      'base plus commission tax',
    ],
    category: 'tax',
    tags: ['Commission', 'Sales', '2026', 'Take-Home Pay'],
    publishedAt: '2026-06-24',
    readTime: 9,
    directAnswer:
      'No — commission is not taxed at a higher rate than salary in Canada. A dollar of commission is taxed at the exact same federal and provincial brackets as a dollar of salary, and CPP and EI apply the same way. It only feels higher because lump-sum commission cheques are often withheld at a higher rate, which you reconcile when you file. In Ontario, someone on a $50,000 base keeps roughly two-thirds — about 67% — of every commission dollar after tax.',
    faq: [
      {
        question: 'Is commission taxed higher than salary in Canada?',
        answer:
          'No. Commission earned as an employee is ordinary employment income, taxed at the same federal and provincial brackets as salary. There is no special commission tax rate. It can feel higher because lump-sum commission is often withheld at a higher rate up front, but the actual tax is identical to salary and is settled when you file.',
      },
      {
        question: 'Why was so much tax taken off my commission cheque?',
        answer:
          'When commission or a bonus is paid as a separate lump sum, employers use the CRA "bonus method," which annualizes the payment to estimate withholding. On a big cheque that can look like a lot, but it is only an estimate of tax, not the final amount. You reconcile the difference at filing — sometimes a refund, sometimes a balance owing.',
      },
      {
        question: 'How much of my commission do I actually keep?',
        answer:
          'In Ontario, a salesperson on a $50,000 base keeps roughly 67-72% of each commission dollar after federal tax, provincial tax, CPP and EI — for example, about $20,200 of a $30,000 commission. The exact share depends on your total income and province.',
      },
      {
        question: 'Do I pay CPP and EI on commission?',
        answer:
          'Yes. For an employee, commission is pensionable and insurable just like salary, so CPP (and CPP2 above the first ceiling) and EI come off, up to the same annual maximums. Once you hit the yearly CPP/EI maximum, no more is deducted. Self-employed commission earners pay both halves of CPP and generally no EI.',
      },
      {
        question: 'Is commission self-employment income?',
        answer:
          'It depends. A T4 employee paid commission has employment income with tax, CPP and EI withheld at source. An independent contractor (often issued a T4A, like many real estate agents) has self-employment business income: no tax is withheld, you pay by instalments, you pay both halves of CPP, no EI, and you may need to charge GST/HST once revenue passes $30,000.',
      },
      {
        question: 'What can commission employees deduct to lower their tax?',
        answer:
          'If your pay varies with sales and you have a signed Form T2200 from your employer, you can claim commission-employee expenses on Form T777 (Line 22900) that salaried employees cannot — such as advertising, client meals (50%), and a portion of home insurance and property tax. The total is capped at the commission you earned that year, except for interest and capital cost allowance on your vehicle. A T2200 is required but does not by itself make an expense deductible.',
      },
    ],
    content: `
## Is commission taxed higher than salary? (No)

This is the biggest myth in sales pay: **commission is not taxed at a higher rate than salary.** A dollar of commission and a dollar of salary are taxed at the exact same federal and provincial brackets, and the same CPP and EI rules apply.

On your T4, commissions show up in Box 42 — but that amount is **already included** in Box 14 (total employment income). It is shown separately only so the CRA can see how much of your pay was commission. It is **not** added on top of your income.

So why does your commission cheque feel like it gets hammered? Because of **withholding**, not the tax rate.

## How much of your commission do you actually keep?

Here is the real math for an **Ontario** salesperson on a **$50,000 base salary**. The table shows how much of each commission you keep after federal tax, provincial tax, CPP and EI (2026):

| Commission earned | Total income | You keep (after tax) | Keep rate |
| --- | --- | --- | --- |
| $10,000 | $60,000 | $7,195 | 72% |
| $30,000 | $80,000 | $20,158 | 67% |
| $60,000 | $110,000 | $40,887 | 68% |

So a big commission year nets you roughly **two-thirds of the commission** — not the half-or-less that a lump-sum cheque's withholding makes it look like.

## Why your commission cheque looks so heavily taxed

When commission (or a bonus) is paid as a **separate lump-sum cheque**, the CRA tells employers to use the **"bonus method"** so they do not massively over-withhold. In short, it annualizes the payment: spread the commission across your pay periods, calculate the tax on your regular pay plus that slice, and withhold the difference.

The key point: **withholding is only an estimate of your tax, not the final tax.** Your real tax is always calculated on your **total** annual income when you file. CRA's own illustration shows a $5,000 payment withholding roughly $1,000 under the bonus method versus about $1,800 under the plain periodic method — but actual amounts vary by pay frequency, province and your regular pay.

Because commission is lumpy and can push you into a higher bracket, withholding often does not match your real tax:

- **Over-withheld** → you get a **refund** at filing.
- **Under-withheld** → you have a **balance owing.**

Neither is "extra tax" — it is just settling up. If you regularly come up short, ask your employer about **Form TD1X**, which can base your withholding on your estimated net annual commission.

## Do you pay CPP and EI on commission?

Yes. For an employee, commission is pensionable and insurable exactly like salary, so **CPP** (plus **CPP2** above the first ceiling) and **EI** are deducted up to the same annual maximums. Once you hit the yearly maximum, deductions stop for the rest of the year.

## Employee (T4) vs. self-employed (T4A) — realtors, contractors, agents

The tax **rate** is the same either way. What changes is everything around it:

| | T4 employee | Self-employed (T4A) |
| --- | --- | --- |
| Income type | Employment income | Business income |
| Tax withheld? | Yes, at source | No — pay by instalments |
| CPP | You + employer split | You pay **both** halves |
| EI | Yes | No (optional only) |
| GST/HST | No | Register once over $30,000 |
| Expenses | Limited (T2200 / T777) | Broad business expenses (T2125) |

Many **real estate agents** are self-employed, so they typically owe a larger balance at filing (no tax withheld) and pay both halves of CPP. **Insurance and financial commissions** are often GST/HST-exempt — a separate wrinkle from the $30,000 rule.

## Lower your tax: the commission-employee deduction (Line 22900)

This is the one real tax break unique to commission **employees**. With a signed **Form T2200** from your employer, you can deduct employment expenses on **Form T777** (Line 22900) that salaried employees cannot. To qualify, **all** of these must be true:

1. Your pay **varies with sales** volume or contracts (a fixed "commission" does not count);
2. Your contract requires you to **pay your own expenses**;
3. You **normally work away** from the employer's place of business;
4. You did **not** get a tax-free travel allowance.

What you can deduct that salaried employees cannot includes **advertising and promotion**, **client meals and entertainment** (50%), licences and liability insurance, and a portion of **home insurance and property tax** for a work-space at home.

The catch: except for **interest and capital cost allowance on your vehicle**, your total deductions cannot exceed the **commission you earned** that year — you cannot use sales expenses to create a loss. And a T2200 is **necessary but not sufficient**: each expense still has to genuinely qualify, be unreimbursed, and be receipted.

## Same $80,000, different province

A salesperson earning **$50,000 base + $30,000 commission = $80,000** keeps a different amount depending on where they live (2026 take-home):

| Province | Take-home on $80,000 |
| --- | --- |
| British Columbia | $61,157 |
| Alberta | $60,698 |
| Ontario | $60,303 |
| Quebec | $57,012 |
| Nova Scotia | $56,439 |

## See your own number

Add your **base + expected commission** together and drop the total into the [free take-home calculator](/) to see your real net pay for your province — it is the same math the tables above use. You can also [compare provinces](/compare-provinces) or see [how much CPP](/blog/how-much-cpp-will-i-pay-2026) and [EI](/blog/how-much-ei-will-i-pay-2026) come off.

*General information for 2026, not tax advice. Commission tax rules (the bonus method, the four T2200 conditions, Line 22900) are stable year to year, but dollar thresholds like the CPP/EI ceilings change annually — confirm current figures with the CRA.*
`,
  },
  {
    id: 'study-6',
    slug: 'canada-groceries-essentials-benefit-2026',
    title: 'Canada Groceries and Essentials Benefit 2026: Who Gets How Much (and When)',
    subtitle: 'The GST/HST credit becomes the Groceries and Essentials Benefit on July 3, 2026 — with maximum payments raised 25%, an increase that stays in place for five years.',
    excerpt:
      'Ottawa is replacing the GST/HST credit with the Canada Groceries and Essentials Benefit starting July 3, 2026. Here is what changes, how much you can get, the one-time June top-up, and the 2026 payment dates.',
    metaTitle: 'Canada Groceries and Essentials Benefit 2026: Amounts, Dates & Eligibility',
    metaDescription:
      'The Canada Groceries and Essentials Benefit replaces the GST/HST credit on July 3, 2026, with maximums raised 25% for five years. Amounts, the June top-up, payment dates, and who qualifies.',
    keywords: [
      'canada groceries and essentials benefit',
      'groceries and essentials benefit 2026',
      'GST HST credit replacement 2026',
      'CRA grocery rebate 2026',
      'when is the groceries benefit paid',
      'how much is the groceries and essentials benefit',
    ],
    category: 'news',
    tags: ['CRA', 'benefits', 'GST/HST credit', 'cost of living', '2026'],
    publishedAt: '2026-06-26',
    readTime: 5,
    imageUrl: '/blog/covers/groceries-essentials-benefit-2026.png',
    directAnswer:
      'The Canada Groceries and Essentials Benefit (CGEB) replaces the GST/HST credit starting with the July 3, 2026 payment. It keeps the same eligibility and quarterly schedule, but maximum amounts are 25% higher, an increase that lasts five years (2026 to 2031) — so a couple with two children can receive up to $1,358 from July 2026 to June 2027, versus $1,066 under the old GST/HST credit. Most people get it automatically once they have filed their taxes, and there is also a one-time top-up landing by June 2026 equal to 50% of your 2025–26 GST/HST credit.',
    faq: [
      {
        question: 'When does the Canada Groceries and Essentials Benefit start?',
        answer:
          'It replaces the GST/HST credit starting with the July 3, 2026 quarterly payment, then continues quarterly (the next payment is October 5, 2026).',
      },
      {
        question: 'How much is the Groceries and Essentials Benefit?',
        answer:
          'It depends on your income and family size. Maximums were raised 25% from July 2026, and the increase lasts five years — for example, a couple with two children can receive up to $1,358 from July 2026 to June 2027, versus $1,066 under the old GST/HST credit.',
      },
      {
        question: 'Do I need to apply for the Groceries and Essentials Benefit?',
        answer:
          'No. It is automatic once you have filed your tax return, even if you had no income. New residents of Canada may need to file a one-time form (RC151) to start receiving it.',
      },
      {
        question: 'Is the Groceries and Essentials Benefit taxable?',
        answer:
          'No. Like the GST/HST credit it replaces, the benefit is tax-free and does not count as income on your tax return.',
      },
      {
        question: 'What is the one-time top-up in June 2026?',
        answer:
          'Before the switch, the CRA is sending a one-time payment no later than June 2026 equal to 50% of your 2025–26 GST/HST credit — the CRA lists up to $267 for a single adult with no children and up to $533 for a couple with two children.',
      },
      {
        question: 'Does the benefit change my take-home pay?',
        answer:
          'No. It is a separate, tax-free payment from the CRA, not a payroll deduction, so it does not change your paycheque — it is extra money toward your budget.',
      },
    ],
    content: `
## What is the Groceries and Essentials Benefit?

The **Canada Groceries and Essentials Benefit (CGEB)** is the federal government's new, larger version of the **GST/HST credit**. It starts with the **July 3, 2026** quarterly payment and is meant to help offset the cost of groceries and everyday essentials.

The parts you already know stay the same: it is **tax-free**, paid **quarterly**, and you do **not** apply for it — the Canada Revenue Agency (CRA) works out your amount from your tax return. What changes is the size: **maximum payments are 25% higher**, an increase the CRA says will remain for five years, 2026 to 2031. It is one increase, not 25% more each year.

## How much can you get?

Your amount depends on your **income, marital status, and number of children**, exactly like the old GST/HST credit. The CRA's maximums:

| Household | Old GST/HST credit, July 2025–June 2026 (max) | Groceries & Essentials Benefit, July 2026–June 2027 (max) |
| --- | --- | --- |
| Single, no children | $533 | $679 |
| Couple, no children | $698 | $890 |
| Couple with two children | $1,066 | $1,358 |

That is a **$292 increase** for a couple with two children. Part of it is the 25% boost and part is the usual yearly inflation indexing.

Your own amount depends on your income and family size: lower-income households get the full amount, and it phases out as income rises, the same way the GST/HST credit always has.

## The one-time top-up landing by June 2026

Ahead of the switch, the CRA is sending a **one-time top-up** no later than **June 2026**, equal to **50% of the annual value of your 2025–26 GST/HST credit**. The CRA lists up to **$267 for a single adult with no children** and up to **$533 for a couple with two children** (up to $717 with four or more children) — a bonus on top of your regular payment. You don't need to do anything; if you qualified for the GST/HST credit, it arrives automatically.

## 2026 payment dates

| Date | Payment |
| --- | --- |
| April 2, 2026 | Final GST/HST credit (no increase) |
| July 3, 2026 | First Groceries & Essentials Benefit (increased) |
| October 5, 2026 | Groceries & Essentials Benefit |

Payments continue quarterly after that.

## Do you need to apply?

**No.** For almost everyone the benefit is **automatic** once you have filed your income tax return — even if you had no income. **New residents** of Canada may need to submit a one-time form (RC151) to get started. The single most important thing you can do to keep receiving it is **file your taxes on time every year**.

## What it means for your budget

The CGEB is money **on top of** your paycheque, not a payroll deduction — so it does not change your take-home pay, but it does change how far that pay goes. To see what you actually keep from work first, use the [free take-home pay calculator](/) for your province, then treat the benefit as a separate, tax-free top-up to your monthly budget. You can also check [how much CPP](/blog/how-much-cpp-will-i-pay-2026) and [EI](/blog/how-much-ei-will-i-pay-2026) come off your pay.

## Sources & disclaimer

Amounts and dates are from the CRA's own pages: [how much you can get](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/how-much.html), the [payment amounts table](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/how-much/payment-amounts.html), [benefit payment dates](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html) and the [one-time top-up](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/gst-hst-credit/one-time-top-up.html), checked September 22, 2026. An earlier version said the maximum would rise 25% every year; the CRA describes a single increase that lasts five years. Figures can change; your exact payment depends on your income and family situation. This is general information, not tax or financial advice — confirm current figures with the [CRA](https://www.canada.ca/en/revenue-agency.html).
`,
  },
  {
    id: 'study-7',
    slug: 'canada-child-benefit-increase-2026',
    title: 'Canada Child Benefit Increase 2026: New Amounts From the July 20 Payment',
    subtitle: 'The new CCB benefit year starts this month — up to $8,157 per child under 6 and $6,883 per child aged 6–17, tax-free.',
    excerpt:
      'The Canada Child Benefit rises 2% for the July 2026–June 2027 benefit year. Here are the new monthly and annual maximums, the income cut-off for the full amount, and when the higher payments start.',
    metaTitle: 'Canada Child Benefit Increase 2026: New CCB Amounts & July 20 Payment',
    metaDescription:
      'CCB rises 2% for 2026-27: up to $8,157/year per child under 6 and $6,883 for ages 6-17, starting with the July 20, 2026 payment. New amounts, income thresholds, and dates.',
    keywords: [
      'canada child benefit increase 2026',
      'CCB payment july 2026',
      'how much is CCB 2026',
      'canada child benefit amount 2026',
      'CCB payment dates 2026',
      'CCB income threshold 2026',
    ],
    category: 'news',
    tags: ['CRA', 'benefits', 'CCB', 'families', '2026'],
    publishedAt: '2026-07-15',
    readTime: 5,
    imageUrl: '/blog/covers/canada-child-benefit-2026.png',
    directAnswer:
      'For the new benefit year starting July 2026, the Canada Child Benefit rises 2%: up to $8,157 per year ($679.75 per month) for each child under 6, and up to $6,883 per year ($573.58 per month) for each child aged 6 to 17. Families with adjusted family net income under $38,237 (from the 2025 tax return) get the full amount; it phases down above that. The first payment at the new rates lands July 20, 2026, and the money is tax-free and automatic once you have filed your taxes.',
    faq: [
      {
        question: 'How much is the Canada Child Benefit in 2026?',
        answer:
          'For July 2026 to June 2027, the maximum is $8,157 per year ($679.75/month) for each child under 6 and $6,883 per year ($573.58/month) for each child aged 6 to 17 — a 2% increase over last year.',
      },
      {
        question: 'When do the higher CCB payments start?',
        answer:
          'With the July 20, 2026 payment — the first deposit of the new 2026–27 benefit year. Payments then continue monthly around the 20th.',
      },
      {
        question: 'What income do I need to get the full CCB?',
        answer:
          'If your adjusted family net income (AFNI) on your 2025 tax return is under $38,237, you receive the maximum for each child. Above that, the benefit is gradually reduced as income rises.',
      },
      {
        question: 'Is the Canada Child Benefit taxable?',
        answer:
          'No. The CCB is completely tax-free — it does not appear as income on your tax return and does not affect your tax refund.',
      },
      {
        question: 'Do I need to apply for the increase?',
        answer:
          'No. If you already receive the CCB and filed your 2025 tax return, the new amounts are calculated automatically. Both spouses must file a return every year, even with zero income.',
      },
      {
        question: 'How much more money is the 2026 CCB increase worth?',
        answer:
          'About $160 more per year for each child under 6 and about $135 more per year for each child aged 6 to 17, compared with the 2025–26 benefit year.',
      },
    ],
    content: `
## The new CCB benefit year starts this month

Every July, the **Canada Child Benefit (CCB)** resets for a new benefit year, indexed to inflation. For **July 2026 to June 2027** the indexation is **2%**, and the first payment at the new rates arrives on **July 20, 2026**.

## The new maximum amounts

| Child | 2025–26 max | 2026–27 max | Increase |
| --- | --- | --- | --- |
| Under 6 | $7,997/yr | **$8,157/yr ($679.75/mo)** | +$160/yr |
| Aged 6–17 | $6,748/yr | **$6,883/yr ($573.58/mo)** | +$135/yr |

For a family with **two children under 6**, the maximum is now about **$16,314 a year, tax-free** — roughly $1,360 a month.

## Who gets the full amount?

Your CCB is based on your **adjusted family net income (AFNI)** from your **2025 tax return**:

- **AFNI under $38,237** → you get the **maximum** for each child.
- Above that, the benefit **phases down gradually** as income rises — many middle-income families still receive a substantial monthly amount.

Because the CCB is income-tested, your **net family income** is the number that matters. If you are negotiating a raise or comparing job offers, it helps to know both your [take-home pay](/) and how a higher gross income interacts with income-tested benefits like the CCB.

## Key facts

- **Tax-free:** the CCB never appears as taxable income.
- **Automatic:** no application needed for the increase — but **both spouses must file a tax return every year**, even with zero income, or payments stop.
- **Monthly:** paid around the 20th of each month; the July 20, 2026 deposit is the first at the new rates.

## What it means for your family budget

The CCB is paid **on top of** your employment income — it does not change your paycheque. To plan your monthly budget, start with your real after-tax pay from the [free take-home pay calculator](/), then add your CCB. Families juggling work schedules can also estimate hourly pay with the [hourly wage calculator](/hourly-wage-calculator).

## Sources & disclaimer

Based on CRA indexation figures for the 2026–27 benefit year as reported in July 2026. Your exact amount depends on your family income, number and ages of children, and custody arrangements. This is general information, not tax or financial advice — confirm your amounts in CRA My Account or with the [CRA](https://www.canada.ca/en/revenue-agency.html).
`,
  },
  {
    id: 'study-8',
    slug: 'canada-workers-benefit-payments-2026',
    title: 'Canada Workers Benefit 2026: New Amounts and the July 10 Advance Payment',
    subtitle: 'Low- and modest-income workers get up to $272 (single) or $469 (family) per advance instalment — and the 2026 maximums are going up.',
    excerpt:
      'The Advanced Canada Workers Benefit paid its first 2026-27 instalment on July 10, 2026. Who qualifies, how much the advances are, the new 2026 maximums, and the October and January payment dates.',
    metaTitle: 'Canada Workers Benefit 2026: ACWB Payment Dates & New Amounts',
    metaDescription:
      'ACWB advance payments for 2026-27: up to ~$272 single / ~$469 family per instalment (July 10, October, January), with 2026 tax-year maximums rising to $1,665 single and $2,869 family.',
    keywords: [
      'canada workers benefit 2026',
      'ACWB payment dates 2026',
      'advanced canada workers benefit july 2026',
      'CWB amount 2026',
      'who qualifies for canada workers benefit',
      'CWB disability supplement 2026',
    ],
    category: 'news',
    tags: ['CRA', 'benefits', 'CWB', 'workers', '2026'],
    publishedAt: '2026-07-15',
    readTime: 5,
    imageUrl: '/blog/covers/canada-workers-benefit-2026.png',
    directAnswer:
      'The Canada Workers Benefit (CWB) is a refundable tax credit for low- and modest-income workers. Advance payments (ACWB) for the 2026–27 cycle are paid in three instalments — July 10, 2026, October 2026, and January 2027 — worth up to about $272 per instalment for a single worker and about $469 for a family, based on your 2025 tax return. For the 2026 tax year itself, the maximum basic CWB rises to $1,665 for singles and $2,869 for families, plus a disability supplement of up to $860. It is automatic: if you qualified on your 2025 return, the CRA pays you without any application.',
    faq: [
      {
        question: 'What is the Canada Workers Benefit?',
        answer:
          'A refundable federal tax credit that tops up the income of low- and modest-income workers. You must have working income (a job or self-employment) and be 19 or older (or live with a spouse or child). It is refundable, so you can receive it even if you owe no tax.',
      },
      {
        question: 'When are the ACWB payment dates in 2026?',
        answer:
          'Advance instalments for the 2026–27 cycle are paid July 10, 2026, in October 2026, and in January 2027. The remainder is settled when you file your 2026 tax return in spring 2027.',
      },
      {
        question: 'How much is the ACWB advance payment?',
        answer:
          'Each instalment is up to about $272 for a single worker and about $469 for a family — advances total 50% of your CWB entitlement from your 2025 return, split into three payments.',
      },
      {
        question: 'How much is the CWB for 2026?',
        answer:
          'For the 2026 tax year, the maximum basic amount rises to $1,665 for single workers and $2,869 for families, plus a disability supplement of up to $860. Amounts phase down as income rises past your province&apos;s threshold.',
      },
      {
        question: 'Do I need to apply for the Canada Workers Benefit?',
        answer:
          'No. The CRA calculates it automatically from your tax return (line 45300). If you qualified on your 2025 return, advance payments arrive automatically — the only requirement is filing your taxes.',
      },
      {
        question: 'Does working more hours reduce my CWB?',
        answer:
          'The CWB grows with working income at first, then phases out as net income rises past your province&apos;s threshold. A raise can reduce the credit but almost always leaves you ahead overall — use a take-home pay calculator to see your net gain.',
      },
    ],
    content: `
## What happened on July 10

The CRA paid the **first Advanced Canada Workers Benefit (ACWB) instalment** of the 2026–27 cycle on **July 10, 2026** — up to about **$272 for a single worker** and **$469 for a family**. If you qualified for the CWB on your 2025 tax return (line 45300), the money arrived automatically.

## What is the Canada Workers Benefit?

The **CWB** is a **refundable tax credit** for people who **work** but earn a low or modest income. Refundable means you get the money even if you owe no tax. There are two parts:

- a **basic amount**, and
- a **disability supplement** (up to **$860** for 2026) if you qualify for the disability tax credit.

## The numbers for 2026

| | Single worker | Family |
| --- | --- | --- |
| Max basic CWB, 2026 tax year | **$1,665** | **$2,869** |
| Advance instalment (Jul/Oct/Jan) | up to ~$272 | up to ~$469 |

Advance payments equal **50% of your entitlement** from your **2025 return**, split into three instalments — **July 10, 2026**, **October 2026**, and **January 2027**. The rest arrives after you file your 2026 return next spring.

## Who qualifies?

- You have **working income** (employment or self-employment) and your net income is below your **province&apos;s threshold** (the cut-offs differ by province and family type);
- You are **19 or older** on December 31, or live with a spouse/common-law partner or your child;
- Full-time students (13+ weeks) without dependants generally do **not** qualify.

## Will earning more cost me my CWB?

The CWB **grows** with your working income at first, then **phases out** as net income rises. A raise can shrink the credit, but you almost always come out ahead in total. To see the real effect of more hours or a higher wage on your pocket, run your numbers in the [hourly wage calculator](/hourly-wage-calculator) or the [take-home pay calculator](/) — and if you earn minimum wage, see the province-by-province [minimum-wage take-home study](/blog/minimum-wage-take-home-pay-canada-2026).

## Key dates

| Date | What |
| --- | --- |
| July 10, 2026 | First 2026–27 ACWB instalment (paid) |
| October 2026 | Second instalment |
| January 2027 | Third instalment |
| Spring 2027 | Balance settled when you file your 2026 return |

## Sources & disclaimer

Based on CRA figures for the 2026–27 ACWB cycle and 2026 tax-year indexation as reported in July 2026. Exact amounts depend on your income, province, and family situation. This is general information, not tax or financial advice — confirm your amounts in CRA My Account or with the [CRA](https://www.canada.ca/en/revenue-agency.html).
`,
  },
  {
    id: 'study-9',
    slug: 'minimum-wage-increases-october-2026',
    title: 'Minimum Wage Rose in 5 Provinces on October 1, 2026: What It Means for Your Paycheque',
    subtitle:
      'Ontario, Saskatchewan, Nova Scotia, Prince Edward Island, and Manitoba all raised their minimum wage on October 1, 2026 — we ran the new rates through the CanPay Insights tax engine to see what full-time workers actually gained.',
    excerpt:
      'Five provinces raised minimum wage on October 1, 2026: Ontario to $17.95, Saskatchewan to $15.70, Nova Scotia to $17.00, PEI to $17.30, and Manitoba to $16.40. A full-time Ontario worker gained about $501 a year after tax; a Manitoba worker gained about $578.',
    metaTitle: 'Minimum Wage Rose in 5 Provinces Oct 1, 2026',
    metaDescription:
      'Ontario, Saskatchewan, Nova Scotia, PEI & Manitoba raised minimum wage Oct 1, 2026. See the new hourly rates and exactly how much extra take-home pay each province gained.',
    keywords: [
      'minimum wage increase october 2026',
      'ontario minimum wage october 2026',
      'nova scotia minimum wage october 2026',
      'pei minimum wage october 2026',
      'manitoba minimum wage october 2026',
      'saskatchewan minimum wage october 2026',
      'minimum wage october 1 2026',
    ],
    category: 'news',
    tags: ['Minimum Wage', 'Ontario', 'Saskatchewan', 'Nova Scotia', 'PEI', 'Manitoba', '2026'],
    publishedAt: '2026-08-10',
    readTime: 6,
    imageUrl: '/blog/covers/minimum-wage-increases-october-2026.png',
    directAnswer:
      'On October 1, 2026, five provinces raised their general minimum wage: Ontario from $17.60 to $17.95, Saskatchewan from $15.35 to $15.70, Nova Scotia from $16.75 to $17.00, Prince Edward Island from $17.00 to $17.30, and Manitoba from $16.00 to $16.40. Running the new rates through the CanPay Insights tax engine, a full-time (2,080 hours/year) minimum wage worker gained about $501 more take-home pay a year in Ontario, $508 in Saskatchewan, $339 in Nova Scotia, $417 in PEI, and $578 in Manitoba, after federal tax, provincial tax, CPP, and EI.',
    faq: [
      {
        question: 'Which provinces raised minimum wage on October 1, 2026?',
        answer:
          'Ontario, Saskatchewan, Nova Scotia, Prince Edward Island, and Manitoba. All five increases took effect October 1, 2026, and all five came from provincial indexing formulas (tied to inflation, and in some provinces to wages as well) rather than one-off political decisions.',
      },
      {
        question: 'What is Ontario’s new minimum wage?',
        answer:
          'Ontario’s general minimum wage rose from $17.60 to $17.95 per hour on October 1, 2026, a 35-cent increase tied to Ontario’s 1.9% Consumer Price Index change, as required under the Employment Standards Act, 2000. The province says the increase affects more than 700,000 workers. The student minimum wage rose to $16.90 and the homeworker rate to $19.70.',
      },
      {
        question: 'How much extra did a full-time minimum wage worker take home?',
        answer:
          'For 2,080 hours a year (40 hours/week), the after-tax gain was about $578/year (~$48/month) in Manitoba, $508/year (~$42/month) in Saskatchewan, $501/year (~$42/month) in Ontario, $417/year (~$35/month) in PEI, and $339/year (~$28/month) in Nova Scotia. Manitoba gained the most because its raise was the largest, at 40 cents an hour.',
      },
      {
        question: 'Why did Nova Scotia raise its minimum wage twice in one year?',
        answer:
          'Nova Scotia raised its minimum wage on April 1, 2026 (to $16.75) and raised it again on October 1, 2026 (to $17.00), as recommended by its Minimum Wage Review Committee under a CPI-plus-1% formula. Prince Edward Island is on a similar path, aiming for $17.60 by April 2027.',
      },
      {
        question: 'What is the minimum wage in the rest of Canada after October 1, 2026?',
        answer:
          'The other eight provinces and territories did not change their minimum wage on October 1 — most adjust on a different date (commonly April 1 or annually in the fall). See our full province-by-province minimum wage take-home pay study for every current rate.',
      },
      {
        question: 'Does a higher minimum wage change CPP and EI deductions?',
        answer:
          'Yes, proportionally — CPP (5.95%) and EI (1.63%) apply to the extra gross pay just like income tax does, which is why the after-tax raise is smaller than the pre-tax raise. On Ontario’s 35-cent increase, for example, the extra $728 in gross annual pay becomes about $501 in extra take-home pay.',
      },
    ],
    content: `
## Five provinces, one date: October 1, 2026

Minimum wage rarely moves on a single national date, but this fall five provinces lined up: **Ontario, Saskatchewan, Nova Scotia, Prince Edward Island, and Manitoba** all raised their general minimum wage on **October 1, 2026**. Each increase came from a provincial indexing formula, not a one-off announcement, so the raises were modest — but they still changed what full-time workers take home.

We ran the new rates through the CanPay Insights tax engine (2026 federal and provincial brackets, CPP/CPP2, and EI) to see exactly how much of each raise survives payroll deductions.

### What's changing

| Province | Old rate | New rate (Oct 1) | Increase | Reason |
| --- | --- | --- | --- | --- |
| Ontario | $17.60 | **$17.95** | +$0.35 | CPI (1.9%), per the Employment Standards Act |
| Manitoba | $16.00 | **$16.40** | +$0.40 | 2025 inflation rate, rounded to nearest 5¢ |
| Saskatchewan | $15.35 | **$15.70** | +$0.35 | Annual indexation formula |
| Prince Edward Island | $17.00 | **$17.30** | +$0.30 | CPI + 1% formula |
| Nova Scotia | $16.75 | **$17.00** | +$0.25 | CPI + 1% formula (second increase of 2026) |

Manitoba's increase is the largest in cents (40); Ontario's affects the most workers — the province says **more than 700,000 workers** saw a bigger paycheque. Nova Scotia's move was its second of 2026: the province had already raised its minimum wage from $16.50 to $16.75 on April 1.

### What it's actually worth after tax

Full-time hours (40/week, 2,080/year), 2026 federal and provincial tax rates, basic personal amounts only:

| Province | New gross (full-time) | New take-home / year | New take-home / month | Extra vs. today | Extra / month |
| --- | --- | --- | --- | --- | --- |
| Manitoba | $34,112 | **$28,082** | $2,340 | +$578/yr | +$48 |
| Saskatchewan | $32,656 | **$27,597** | $2,300 | +$508/yr | +$42 |
| Ontario | $37,336 | **$30,911** | $2,576 | +$501/yr | +$42 |
| Prince Edward Island | $35,984 | **$29,470** | $2,456 | +$417/yr | +$35 |
| Nova Scotia | $35,360 | **$28,706** | $2,392 | +$339/yr | +$28 |

*Extra take-home = new annual take-home minus current annual take-home for the same worker in the same province, after federal tax, provincial tax, CPP/CPP2, and EI.*

### Why the gain is smaller than the raise looks

A 35-cent Ontario raise sounds like $728 more a year (35¢ × 2,080 hours) — but only about **$501** of that survives payroll deductions, because the extra income is taxed and subject to CPP and EI exactly like the rest of the paycheque. Manitoba keeps the largest share of its raise (about 69.5 cents of every extra dollar, with Ontario close behind at about 69 cents); Nova Scotia keeps the smallest share (about 65 cents), since it already has the highest deduction rate on minimum-wage income in the country.

### How these rates compare nationally

Even after October 1, Ontario's $17.95 and PEI's $17.30 remain below British Columbia ($18.25), Yukon ($18.51) and Nunavut ($20.17, the highest in the country since September 1). Manitoba's $16.40 and Nova Scotia's $17.00 stay in the middle of the pack, and Saskatchewan's $15.70 remains among the lowest. None of the other eight provinces and territories changed their minimum wage on October 1 — for the full current picture across all 13 jurisdictions, see our [minimum wage take-home pay study](/blog/minimum-wage-take-home-pay-canada-2026).

### See your own numbers

These figures assume a single worker with no other income or credits. To check your own paycheque under the new rate, use the [free take-home pay calculator](/), or go straight to your province: [Ontario paycheck calculator](/ontario-paycheck-calculator), the [Ontario take-home pay guide](/blog/ontario-take-home-pay-guide-2026), the [Manitoba take-home pay guide](/blog/manitoba-take-home-pay-guide-2026), the [Nova Scotia take-home pay guide](/blog/nova-scotia-take-home-pay-guide-2026), or the [PEI take-home pay guide](/blog/pei-take-home-pay-guide-2026).

## Sources & disclaimer

Rate and effective-date figures are based on official government announcements: the Government of Ontario (Employment Standards Act minimum wage indexing, April 2026), the Government of Nova Scotia (news release, December 2025 and April 2026), the Government of Manitoba (news release, April 2026), the Government of Saskatchewan (minimum wage page: "Effective October 1, 2026, the minimum wage will be $15.70 per hour"), and Prince Edward Island's published minimum wage schedule, cross-checked against contemporaneous reporting. Take-home figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial rates, full-time hours (2,080/year), a single worker, and basic personal amounts only — real paycheques vary with credits, benefits, and actual hours worked. This is general information, not tax advice.
`,
  },
  {
    id: 'study-10',
    slug: 'cpp-contribution-rate-cut-2027',
    title: 'CPP Contribution Rate Cut 2027: What It Actually Saves You',
    subtitle:
      'Ottawa is cutting the base CPP rate from 9.9% to 9.5% on January 1, 2027 — we ran the new employee rate through the CanPay Insights tax engine to see exactly how much extra you keep.',
    excerpt:
      'Bill C-30 cuts the base CPP contribution rate from 4.95% to 4.75% for employees starting January 1, 2027 — worth up to $142.20 more take-home pay a year for anyone earning $74,600 or more, and about $133 for a worker on $70,000. Self-employed Canadians save roughly double.',
    metaTitle: 'CPP Rate Cut 2027: Up to $142 More Take-Home Pay',
    metaDescription:
      'CPP’s base rate falls from 9.9% to 9.5% on Jan 1, 2027 — up to $142.20 more take-home pay a year for employees. See exact savings by salary.',
    keywords: [
      'cpp rate cut 2027',
      'cpp contribution rate 2027',
      'cpp 9.9 to 9.5',
      'base cpp rate cut',
      'how much will i save cpp 2027',
      'bill c-30 cpp',
    ],
    category: 'news',
    tags: ['CRA', 'CPP', 'Payroll Deductions', 'Federal Budget', '2027'],
    publishedAt: '2026-08-13',
    readTime: 6,
    imageUrl: '/blog/covers/cpp-contribution-rate-cut-2027.png',
    directAnswer:
      'Starting January 1, 2027, the base CPP contribution rate falls from 9.9% to 9.5% combined, with the employee share dropping from 4.95% to 4.75% and employers matching. The cut was legislated by Bill C-30, which received Royal Assent in June 2026. For an employee earning $70,000, the 2027 rate cut is worth about $133 more take-home pay a year, and anyone earning $74,600 or more saves the 2027 maximum of about $142.20. Self-employed workers, who pay both the employee and employer share, save roughly double. The CPP2 rate of 4% on income above the first ceiling is unchanged.',
    faq: [
      {
        question: 'What is the CPP contribution rate cut in 2027?',
        answer:
          'The base CPP contribution rate — the original, pre-2019-enhancement part of CPP — falls from 9.9% combined (employer + employee) to 9.5%, a 0.40 percentage point cut. For an individual employee, that means the rate drops from 4.95% to 4.75%; employers see the same cut. It takes effect January 1, 2027.',
      },
      {
        question: 'How much will I save from the CPP rate cut?',
        answer:
          'It depends on your income. Applying the 2027 rate cut of 0.20 percentage points to the current CPP earnings band ($3,500 to $74,600) works out to about $73 a year at a $40,000 salary, $113 at $60,000, $133 at $70,000 in 2027 (the government’s own example), and a maximum of about $142.20 in 2027 for anyone earning $74,600 or more. Self-employed workers, who pay both halves, save roughly double these amounts in 2027.',
      },
      {
        question: 'When does the CPP rate cut take effect?',
        answer:
          'January 1, 2027. It was announced in the federal government’s Spring Economic Update on April 28, 2026, and became law when Bill C-30 (the Spring Economic Update 2026 Implementation Act) received Royal Assent on June 18, 2026. It does not change anything on your 2026 paycheque.',
      },
      {
        question: 'Does the CPP rate cut affect CPP2?',
        answer:
          'No. The cut applies only to the base CPP rate on earnings up to the first ceiling (the YMPE, $74,600 in 2026). CPP2 — the extra 4% contribution on earnings between the first and second ceilings — is unchanged, so higher earners still pay CPP2 in full on top of the reduced base rate.',
      },
      {
        question: 'Will the CPP rate cut reduce my CPP pension?',
        answer:
          'No, according to the government and an independent actuarial review. Canada’s Chief Actuary submitted a report on May 28, 2026 confirming the reduced 9.5% base rate still clears the minimum contribution rate needed to sustain the base CPP plan long-term, so the cut does not reduce the benefits the base plan is designed to pay.',
      },
      {
        question: 'Is the CPP rate cut definitely happening?',
        answer:
          'Yes — it is now law. Bill C-30 passed and received Royal Assent on June 18, 2026, and all provincial finance ministers agreed to the change (CPP rate changes require provincial sign-off). The only remaining unknown is the exact 2027 CPP earnings ceiling (YMPE), which the CRA typically announces each November; this article uses the 2026 ceiling to estimate 2027 savings.',
      },
    ],
    content: `
## Your CPP deduction is about to get smaller

For the first time since the CPP enhancement began phasing in back in 2019, a piece of your CPP contribution is coming back **off** your paycheque instead of going up. Starting **January 1, 2027**, the **base CPP contribution rate** falls from **9.9% to 9.5%** combined (employer + employee) — a 0.40 percentage point cut. For an individual employee, that is a drop from **4.95% to 4.75%**.

It is now law: the change was announced in Ottawa's **Spring Economic Update** on April 28, 2026, and became law when **Bill C-30** (the *Spring Economic Update 2026 Implementation Act*) received **Royal Assent on June 18, 2026**. All provincial finance ministers signed off, which CPP rate changes require.

We ran the new rate through the CanPay Insights tax engine to see exactly what it is worth, salary by salary.

### What's changing

| | 2026 (current) | 2027 (after the cut) | Change |
| --- | --- | --- | --- |
| Base CPP rate, employee | 4.95% | **4.75%** | −0.20 pp |
| Enhanced ("first additional") CPP, employee | 1.00% | 1.00% (unchanged) | — |
| **Total CPP rate, employee** | **5.95%** | **5.75%** | −0.20 pp |
| CPP2 rate (income $74,600–$85,000) | 4.00% | 4.00% (unchanged) | — |
| Combined rate (employer + employee) | 9.90% | **9.50%** | −0.40 pp |

Only the base rate moves. The "first additional" enhancement (the part phased in 2019–2023) and CPP2 (the second additional contribution above the first ceiling) are untouched — so higher earners still pay CPP2 in full on top of the lower base rate.

### What it's worth on your paycheque

The 2027 CPP earnings ceiling (YMPE) has not been announced yet — the CRA typically confirms it each November. Using the 2026 ceiling ($74,600) as an estimate, here is what the rate cut is worth at different salaries:

| Annual salary | 2026 CPP (current) | 2027 CPP (after cut) | Annual savings |
| --- | --- | --- | --- |
| $40,000 | $2,172 | $2,099 | **+$73** |
| $50,000 | $2,767 | $2,674 | **+$93** |
| $60,000 | $3,362 | $3,249 | **+$113** |
| $70,000 | $3,957 | $3,824 | **+$133** |
| $74,600+ (max) | $4,230.45 | $4,088.25 | **+$142.20** |

*Figures are the employee share only, using 2026 CPP figures with the new 2027 base rate applied; CPP2 (for income above $74,600) is unaffected and not included. The $133 figure at $70,000 matches the federal government's own published example.*

Every dollar saved comes from the base rate alone, so the gain is capped once you reach the first ceiling — earning more above $74,600 does not save you anything extra on the base rate, though you still pay CPP2 on that portion exactly as before.

### Self-employed workers save about double

Self-employed Canadians pay both the employee and employer share of CPP, so the rate cut is worth roughly **twice** as much to them: about **$266 a year** at $70,000 of net self-employment income, and up to about **$284.40** at the maximum. Ottawa says the combined cut will reduce total CPP contributions across the country by more than **$3 billion a year**, spread across roughly **16 million contributors**.

### Why the government is doing this

The stated reason is affordability: "many hard-working Canadians continue to face affordability pressures as the cost of essential goods, housing, and everyday expenses remains high," the government said in announcing the measure. Because the CPP is self-financed through its own investment fund and contributions — not general tax revenue — the cut does not affect the federal budget's bottom line the way a tax cut would.

The bigger question was whether cutting the rate would leave the CPP short of money to pay future pensions. **Canada's Chief Actuary** reviewed the change and submitted a report on **May 28, 2026** confirming the reduced 9.5% base rate still clears the **minimum contribution rate** needed to sustain the base plan over the long term — so the cut is not expected to reduce the CPP retirement benefits the base plan pays out.

### How this fits with CPP2

If you already know about **CPP2**, the extra 4% contribution on income between the first and second CPP ceilings, this cut does not touch it. In 2027, a worker earning $90,000 will pay the new 4.75% base rate up to $74,600, the unchanged 1.00% enhancement on the same band, and the unchanged 4% CPP2 rate on the portion between $74,600 and $85,000. See [CPP2 explained](/blog/cpp2-second-additional-cpp-2026) and [how much CPP you pay by salary](/blog/how-much-cpp-will-i-pay-2026) for the full current-year picture.

### See your own number

These figures use the 2026 CPP earnings ceiling as an estimate for 2027; CanPay Insights will update this article with the exact 2027 ceiling once the CRA announces it this fall. For your current, exact take-home pay for 2026, use the [free payroll calculator](/) or the [CPP & EI calculator](/cpp-ei-calculator).

## Sources & disclaimer

Based on the Government of Canada's Spring Economic Update 2026 and the Department of Finance Canada announcement that Bill C-30 (the Spring Economic Update 2026 Implementation Act) received Royal Assent on June 18, 2026, cross-checked against contemporaneous news reporting on the rate cut and the Chief Actuary's May 28, 2026 report. Savings figures are calculated with the CanPay Insights tax engine, applying the new 2027 base rate to the current 2026 CPP earnings ceiling and exemption, since the official 2027 ceiling has not yet been published. This is general information, not tax or financial advice — confirm current CPP figures with the [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency.html) or [Department of Finance Canada](https://www.canada.ca/en/department-finance.html).
`,
  },
  {
    id: 'study-11',
    slug: 'bc-tax-rate-increase-2026',
    title: 'BC Tax Rate Jumps to 5.60%: Why Your Paycheque Shrank in July 2026',
    subtitle:
      "British Columbia's lowest income tax rate rose from 5.06% to 5.60% for 2026 — but the change wasn't finalized until payroll systems had already run six months at the old rate, so the CRA is now withholding at a prorated 6.14% through December to catch up.",
    excerpt:
      "BC's February 2026 budget raised the province's lowest tax rate from 5.06% to 5.60%. Because payroll tables didn't catch up until July, the CRA is withholding BC tax at a prorated 6.14% rate from July through December 2026 — which is why BC paycheques got smaller starting with the first July payday.",
    metaTitle: 'BC Tax Rate Jumps to 5.60% in 2026: Paycheque Impact',
    metaDescription:
      "BC's lowest tax rate rose from 5.06% to 5.60% for 2026. Since payroll caught up late, the CRA is withholding at 6.14% through December. What it costs you.",
    keywords: [
      'bc tax rate increase 2026',
      'why is my bc paycheque smaller',
      'bc tax rate 5.60',
      'bc payroll deductions july 2026',
      'bc income tax change 2026',
      'cra prorated tax rate bc',
    ],
    category: 'news',
    tags: ['BC', 'Provincial Budget', 'CRA', 'Payroll Deductions', '2026'],
    publishedAt: '2026-08-17',
    readTime: 6,
    imageUrl: '/blog/covers/bc-tax-rate-increase-2026.png',
    directAnswer:
      "British Columbia's lowest personal income tax rate rose from 5.06% to 5.60% for all of 2026, under a budget tabled February 17, 2026. Because payroll software had already withheld six months of pay at the old 5.06% rate before the change was finalized, the CRA's July 2026 payroll tables apply a prorated rate of 6.14% to BC's first tax bracket from July through December 2026, so the full year averages out to 5.60%. In practice, this made BC paycheques noticeably smaller starting with the first July payday, on top of the roughly $130–$165 a year the rate increase itself adds for anyone earning $40,000 or more.",
    faq: [
      {
        question: 'Why did my BC paycheque get smaller in July 2026?',
        answer:
          "Because BC's 2026 budget (tabled February 17, 2026) raised the province's lowest income tax rate from 5.06% to 5.60%, but the change wasn't reflected in payroll software until the CRA's mid-year T4127 update took effect on July 1, 2026. Since employers had already withheld six months of pay at the old, lower rate, the CRA is now withholding BC tax at a prorated 6.14% rate from July through December to make up the shortfall so the full-year total comes out to the correct 5.60% average.",
      },
      {
        question: "What is BC's new lowest tax rate for 2026?",
        answer:
          "5.60%, up from 5.06% in 2025 — a 0.54 percentage point increase. It applies to the first $50,363 of taxable income, BC's lowest tax bracket. The change is permanent, effective for the 2026 taxation year and beyond, not a one-time adjustment.",
      },
      {
        question: 'What is the 6.14% rate I keep seeing mentioned?',
        answer:
          "6.14% is not BC's real tax rate — it's a temporary payroll-withholding correction. Because employers withheld at the old 5.06% rate for January through June 2026, the CRA's July payroll formulas apply 6.14% to BC's first tax bracket for July through December 2026 only, so total withholding for the year matches the true 5.60% annual rate. It reverts to a level rate once a full year has passed under the new law.",
      },
      {
        question: 'How much more BC tax will I actually pay in 2026?',
        answer:
          "It depends on income. Comparing BC's 2025 and 2026 brackets and basic personal amounts directly: about $130 more for the year at a $40,000 salary, $165 more at $50,000 (the increase is largest right around this point, in the gap between the two years' bracket thresholds), and a stable roughly $157 more a year for salaries between about $60,000 and $95,000. These are CanPay Insights calculations from the official 2025 and 2026 BC brackets, using basic personal amounts only.",
      },
      {
        question: 'Will my BC paycheque go back to normal in 2027?',
        answer:
          "The size of the mid-year catch-up (the extra bite from the 6.14% prorated rate) is specific to the second half of 2026 — it exists only because employers under-withheld in the first half. Assuming no further provincial rate changes, 2027 payroll tables should apply BC's 5.60% rate evenly across the whole year, so paycheques should be more stable, though the total annual BC tax will still be higher than it was in 2025.",
      },
      {
        question: 'Does this rate change affect CPP or EI too?',
        answer:
          "No. This is a BC provincial income tax change only. CPP and EI rates and maximums were set at the start of 2026 and were not affected by BC's mid-year payroll update — see [how much CPP you pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you pay in 2026](/blog/how-much-ei-will-i-pay-2026) for those figures.",
      },
    ],
    content: `
## Why BC take-home pay dropped starting in July

If you work in British Columbia and noticed your paycheque was a little smaller starting with your first July 2026 payday — and nothing else about your job changed — this is almost certainly why: the province's lowest income tax rate went up, and payroll withholding only caught up to it halfway through the year.

British Columbia's budget, tabled **February 17, 2026**, raised the **lowest personal income tax rate from 5.06% to 5.60%** for the 2026 taxation year and beyond — a 0.54 percentage point increase on the first **$50,363** of taxable income. The government also raised the **BC tax reduction credit**, which softens the impact for lower earners, from **$575 to $690** for 2026.

The trouble is timing. The Canada Revenue Agency finalizes its annual **T4127 Payroll Deductions Formulas** guide before most provincial budgets are even tabled, so employers spent January through June 2026 withholding BC tax at the *old* 5.06% rate. Once BC's budget became law, the CRA had to correct course. Its July 2026 payroll update (the guide effective July 1, 2026) applies BC's lowest bracket at a **prorated 6.14% rate for July through December 2026** — higher than even the real 5.60% annual rate — so that six months of catch-up withholding brings the full year back in line with what BC residents actually owe.

### The rate, in one table

| Period | BC lowest-bracket rate | Why |
| --- | --- | --- |
| 2025 (all year) | 5.06% | Pre-budget rate |
| Jan – Jun 2026 | 5.06% | Payroll hadn't updated for the new budget yet |
| Jul – Dec 2026 | **6.14%** (prorated) | Catches up the shortfall from Jan–Jun |
| 2026, full-year average | **5.60%** | The real, legislated 2026 rate |
| 2027 onward (expected) | 5.60% | Applied evenly all year, assuming no further change |

### What it costs you for the pay period

The 6.14% figure only applies to income taxed in BC's first bracket, and only for July through December 2026 — it is a temporary correction, not BC's permanent rate. For someone earning $50,000 a year (fully inside the first bracket) paid biweekly, that works out to roughly **$21 more withheld per paycheque** from July through December compared with what a level 5.60% rate would have taken all year — because the second half of the year is carrying the whole correction on its own.

### What it costs you for the full year

Ignoring the mid-year withholding mechanics and just comparing BC's 2025 tax brackets and basic personal amounts against 2026's, here's what the rate increase is actually worth annually, using basic personal amounts only:

| Annual salary | 2025 BC tax (5.06% bracket) | 2026 BC tax (5.60% bracket) | Extra BC tax |
| --- | --- | --- | --- |
| $40,000 | $1,370 | $1,500 | **+$130** |
| $50,000 | $1,895 | $2,060 | **+$165** |
| $60,000 | $2,665 | $2,822 | **+$158** |
| $75,000 | $3,820 | $3,977 | **+$158** |
| $90,000 | $4,975 | $5,132 | **+$158** |

*Calculated by CanPay Insights from BC's published 2025 and 2026 tax brackets and basic personal amounts. The basic personal amount was $12,932 in 2025. It rose to $13,216 for 2026. The increase peaks around $50,000, in the narrow gap between the two years' bracket-one thresholds ($49,279 in 2025 vs. $50,363 in 2026), then settles to a flat roughly $158 a year for salaries between about $60,000 and $95,000. Figures exclude BC's income-tested tax reduction credit, which further lowers tax for net incomes under about $25,570.*

### The bottom line

BC's 2026 tax increase itself is modest — well under $200 a year for most workers. What actually surprised people was the *timing*: a mid-year jump in withholding that, on paper, looks bigger than the real annual change because it's cramming a full year's worth of extra tax into just six months of paycheques. By the time 2026 wraps up, total BC tax withheld should land close to the true 5.60%-rate amount; it's the last six months of the year carrying more than their fair share to get there.

For your own exact 2026 take-home pay by paycheque, use the free [BC paycheck calculator](/bc-paycheck-calculator) or see how BC compares to other provinces with [compare provinces](/compare-provinces). For the fuller picture on BC take-home pay this year, see the [BC take-home pay guide 2026](/blog/bc-take-home-pay-guide-2026).

## Sources & disclaimer

Based on the Province of British Columbia's official [personal income tax rates page](https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/tax-rates) and the Canada Revenue Agency's **T4127 Payroll Deductions Formulas — 123rd Edition, effective July 1, 2026**, cross-checked against professional tax-alert summaries of BC's February 17, 2026 budget from PwC Canada and Doane Grant Thornton. Annual comparison figures are calculated by CanPay Insights from the published 2025 and 2026 BC tax brackets and basic personal amounts; they are not themselves quoted from a government source and exclude the BC tax reduction credit. This is general information, not tax or financial advice — confirm your own payroll deductions with your employer or the [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency.html).
`,
  },
  {
    id: 'study-12',
    slug: 'federal-tax-cut-2026',
    title: 'The 14% Federal Tax Cut: 2026 Is the First Full Year — Up to $420 Back',
    subtitle:
      "Ottawa cut the lowest federal income tax rate from 15% to 14%, effective July 1, 2025. Because 2025 only got half a year at the new rate (a blended 14.5%), 2026 is the first full year at 14% — worth up to $420 per person, or $840 for a two-income couple.",
    excerpt:
      "The lowest federal tax rate dropped from 15% to 14%. 2025 was a blended 14.5% because the cut landed mid-year; 2026 is the first full year at 14%, so it delivers the full benefit — up to $420 per person. Here's what it adds to your take-home pay by salary.",
    metaTitle: 'Federal Tax Cut 2026: 14% Rate Worth Up to $420',
    metaDescription:
      "Canada's lowest federal tax rate was cut from 15% to 14%. 2026 is the first full year, worth up to $420 per person. See the savings by salary and paycheque.",
    keywords: [
      'federal tax cut 2026',
      '14 percent federal tax rate canada',
      'middle class tax cut 2026',
      'why is my paycheque bigger 2026',
      'federal income tax rate 2026',
      'how much is the federal tax cut worth',
    ],
    category: 'news',
    tags: ['Federal Tax', 'CRA', '2026', 'Take-Home Pay', 'Tax Cut'],
    publishedAt: '2026-08-20',
    readTime: 6,
    imageUrl: '/blog/covers/federal-tax-cut-2026.png',
    directAnswer:
      "The federal government reduced Canada's lowest personal income tax rate from 15% to 14%, effective July 1, 2025. Because the cut landed mid-year, the 2025 full-year rate was a blended 14.5%; 2026 is the first full calendar year at 14%, so it delivers the complete benefit. The maximum saving is $420 per person in 2026 (up to $840 for a two-income couple), reached once your taxable income passes the top of the first bracket ($58,523). Roughly 22 million Canadians benefit, which is why many workers' 2026 paycheques are slightly larger than their 2025 ones even with no raise.",
    faq: [
      {
        question: 'What is the new federal tax rate for 2026?',
        answer:
          "Canada's lowest federal personal income tax rate is 14% for 2026, down from 15%. It applies to the first $58,523 of taxable income — the first federal bracket. The higher brackets (20.5%, 26%, 29% and 33%) are unchanged. The rate cut took effect July 1, 2025, so 2025's full-year rate was a blended 14.5%; 2026 is the first full year at the flat 14%.",
      },
      {
        question: 'How much is the federal tax cut worth in 2026?',
        answer:
          "Up to $420 per person, and up to $840 for a two-income couple. The saving is the 1% rate cut applied to the income you have taxed in the first bracket above the basic personal amount — so it grows with income until you reach the top of that bracket, then flattens out. At a $30,000 salary it is about $135; at $50,000, about $335; and it maxes out at roughly $420 once taxable income passes $58,523.",
      },
      {
        question: 'Why is my paycheque bigger in 2026 than in 2025?',
        answer:
          "Because 2026 is the first full year at the lower 14% rate. The cut only started July 1, 2025, so CRA blended the 2025 rate to 14.5% — you got the lower rate for just half of 2025. In 2026 the full 14% applies to every pay period from January onward, so slightly less federal tax is withheld each cheque even if your pay is unchanged. Use the free [Ontario paycheck calculator](/ontario-paycheck-calculator) or [salary after tax tool](/salary-after-tax-canada) to see your own figure.",
      },
      {
        question: 'Does everyone get the full $420?',
        answer:
          "No. You only reach the maximum $420 if your taxable income is above the top of the first bracket ($58,523). Below that, the saving is smaller because the 1% rate cut only reduces tax on the first-bracket income you actually have above the basic personal amount ($16,452 federally in 2026). Someone earning $40,000 saves about $235; someone at or above roughly $59,000 saves the full ~$420. Higher earners get the same flat $420 — the cut only touches the first bracket.",
      },
      {
        question: 'Is the middle-class tax cut permanent?',
        answer:
          "Yes. The rate reduction was made law by Bill C-4, the Making Life More Affordable for Canadians Act, which received Royal Assent on March 12, 2026. The 14% rate applies to the 2026 tax year and future years, not just as a one-time measure. The government estimates it delivers over $27 billion in tax relief over five years, starting in 2025-26.",
      },
      {
        question: 'Does the rate cut change CPP, EI or provincial tax?',
        answer:
          "No. This is a federal income tax change only. Your CPP (5.95%), CPP2 (4%) and EI (1.63%) deductions are set separately and are unaffected — see [how much CPP you pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you pay in 2026](/blog/how-much-ei-will-i-pay-2026). Provincial income tax is also separate; some provinces moved their own rates for 2026, such as [BC's rise to 5.60%](/blog/bc-tax-rate-increase-2026).",
      },
    ],
    content: `
## The federal rate is 14% now — and 2026 is the first full year of it

If your 2026 paycheque looks slightly bigger than your 2025 one and you haven't had a raise, this is a big part of why. The federal government cut Canada's **lowest personal income tax rate from 15% to 14%**, and 2026 is the first full calendar year the lower rate applies from the very first pay period.

The cut took effect **July 1, 2025**. Because it landed halfway through that year, the Canada Revenue Agency set the **2025 full-year rate at a blended 14.5%** — you got 15% for the first half and 14% for the second. In **2026 the flat 14% applies all year**, so the full benefit finally shows up. The change was made permanent by **Bill C-4, the Making Life More Affordable for Canadians Act, which received Royal Assent on March 12, 2026**.

The 14% rate applies to the **first $58,523 of taxable income** — the first federal bracket. Everything above that is taxed at the unchanged higher rates (20.5%, 26%, 29% and 33%). Because the first bracket is the one every taxpayer passes through, **roughly 22 million Canadians** benefit, regardless of income.

### The rate, in one table

| Tax year | Lowest federal rate | Why |
| --- | --- | --- |
| 2024 and earlier | 15% | Pre-cut rate |
| 2025 (full year) | **14.5%** (blended) | Cut took effect July 1, 2025 — only half a year at 14% |
| 2026 (full year) | **14%** | First full year at the reduced rate |
| 2027 onward | 14% | Permanent under Bill C-4 |

## What the cut is worth to you

The maximum saving is **$420 per person in 2026**, and **up to $840 for a two-income couple**. But not everyone reaches the maximum. The saving is essentially the **1% rate cut applied to the income you have taxed in the first bracket** above the basic personal amount ($16,452 federally in 2026) — so it climbs with income until you hit the top of the first bracket ($58,523), then flattens.

| Annual salary | Approx. federal tax cut saving (2026) |
| --- | --- |
| $30,000 | ~$135 |
| $40,000 | ~$235 |
| $50,000 | ~$335 |
| $60,000 | ~$420 (maximum) |
| $75,000 | ~$420 (maximum) |
| $90,000 | ~$420 (maximum) |
| $120,000 | ~$420 (maximum) |

*Calculated by CanPay Insights using the 2026 federal bracket ($58,523 at 14%) and basic personal amount ($16,452). The saving is the difference between federal tax at 15% and at 14% on first-bracket income, net of the small offset from valuing credits at 14% instead of 15%. This matches the government's stated maximum of $420 per person. Figures use basic personal amounts only and exclude provincial tax and other credits.*

The maximum lands at about $420 once taxable income passes $58,523 — and it stays flat above that, because the cut only touches the first bracket. A worker earning $250,000 gets the same $420 from this measure as a worker earning $60,000.

### On your actual paycheque

Spread across the year, $420 is roughly **$16 more per biweekly cheque** (26 pay periods) for someone above the first-bracket threshold, or about **$35 a month**. Someone at $50,000 keeps about **$335 more for the year**, roughly **$13 a paycheque**. It is not dramatic on any single payday — but it is real money that shows up automatically, without filing anything, because employers' 2026 payroll tables already build in the 14% rate.

## How it stacks with everything else in 2026

The federal cut is one of several 2026 changes moving take-home pay in different directions. On its own it is a modest raise; some provincial moves partly offset it. For example, [British Columbia raised its lowest rate to 5.60%](/blog/bc-tax-rate-increase-2026) for 2026, and CPP/EI figures were reset at the start of the year. To see the combined, province-specific result on your own pay, use the free [salary after tax calculator](/salary-after-tax-canada), the [Ontario paycheck calculator](/ontario-paycheck-calculator), or [compare provinces](/compare-provinces) side by side.

### The bottom line

Canada's lowest federal income tax rate is **14% for 2026**, down from 15%, and 2026 is the **first full year** of it. It is automatic, permanent, and worth **up to $420 per person** ($840 per couple) — the reason many paycheques quietly grew in January 2026 with no raise attached. Check exactly what it means for your take-home with the [free take-home pay calculator](/).

## Sources & disclaimer

Based on the Government of Canada's announcement [Delivering a middle-class tax cut](https://www.canada.ca/en/department-finance/news/2025/05/delivering-a-middle-class-tax-cut.html) and the Prime Minister's office release [Canada's new government delivers middle-class tax cut](https://www.pm.gc.ca/en/news/news-releases/2025/06/30/canadas-new-government-delivers-middle-class-tax), cross-checked against professional summaries from Invesco Canada and BDO Canada and reporting by CBC News. The $420 maximum and the 15%-to-14% rate, July 1, 2025 effective date, 14.5% blended 2025 rate and 14% full-year 2026 rate are drawn from those government sources. Savings by salary are calculated by CanPay Insights from the published 2026 federal bracket and basic personal amount and are not themselves quoted from a government source. This is general information, not tax or financial advice — confirm current figures with the [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency.html) or [Department of Finance Canada](https://www.canada.ca/en/department-finance.html).
`,
  },
  {
    id: 'study-13',
    slug: 'saskatchewan-minimum-wage-october-2026',
    title: "Saskatchewan's Minimum Wage Rose to $15.70 on October 1, 2026",
    subtitle:
      "Saskatchewan raised its minimum wage from $15.35 to $15.70 an hour on October 1, 2026 — the province's indexation formula catching up while it remains Canada's second-lowest, ahead only of Alberta.",
    excerpt:
      "Saskatchewan's minimum wage rose from $15.35 to $15.70 on October 1, 2026, a 35-cent increase under the province's CPI-and-wages formula. A full-time worker gained about $508 more take-home pay a year — and Saskatchewan stays Canada's second-lowest minimum wage, just above Alberta's frozen $15.00.",
    metaTitle: 'Saskatchewan Minimum Wage Rose to $15.70 in 2026',
    metaDescription:
      "Saskatchewan's minimum wage rose from $15.35 to $15.70 on Oct 1, 2026. See the after-tax gain, calculated with the CanPay tax engine.",
    keywords: [
      'saskatchewan minimum wage 2026',
      'saskatchewan minimum wage october 2026',
      'saskatchewan minimum wage increase',
      'sk minimum wage $15.70',
      'saskatchewan take-home pay 2026',
      'lowest minimum wage canada 2026',
    ],
    category: 'news',
    tags: ['Saskatchewan', 'Minimum Wage', '2026'],
    publishedAt: '2026-08-24',
    readTime: 5,
    imageUrl: '/blog/covers/saskatchewan-minimum-wage-october-2026.png',
    directAnswer:
      "Saskatchewan's general minimum wage rose from $15.35 to $15.70 an hour on October 1, 2026, a 35-cent increase set under the province's indexation formula, which gives equal weight to changes in the Consumer Price Index and the average hourly wage in Saskatchewan. Running the new rate through the CanPay Insights tax engine, a full-time (2,080 hours/year) minimum wage worker in Saskatchewan gained about $508 more take-home pay a year — roughly $20 more per biweekly paycheque. Even after the increase, Saskatchewan keeps Canada's second-lowest minimum wage, ahead only of Alberta's $15.00, which has been frozen since 2018.",
    faq: [
      {
        question: "What is Saskatchewan's new minimum wage for October 2026?",
        answer:
          "$15.70 an hour, up from $15.35, effective October 1, 2026. It's a 35-cent increase set under Saskatchewan's indexation formula, which averages the change in the Consumer Price Index and the change in the average hourly wage for the province over the previous year — not a one-off political decision.",
      },
      {
        question: "Why wasn't Saskatchewan included when Ontario, Nova Scotia, PEI and Manitoba raised minimum wage on the same date?",
        answer:
          "Those four provinces confirmed their October 1, 2026 increases earlier in the year; Saskatchewan's own October 1 increase, confirmed by the provincial government on June 29, 2026, also landed on the same date. Five provinces — Ontario, Nova Scotia, Prince Edward Island, Manitoba, and Saskatchewan — all raised minimum wage on October 1, 2026, though each sets its rate independently.",
      },
      {
        question: 'How much extra did a full-time Saskatchewan minimum wage worker take home?',
        answer:
          "For 2,080 hours a year (40 hours/week), the raise added $728 in gross pay before deductions, but only about $508 survived federal tax, Saskatchewan provincial tax, CPP, and EI — roughly $20 more per biweekly paycheque, or about $42 a month. That's a CanPay Insights calculation using the 2026 tax engine, comparing $15.35/hour and $15.70/hour full-time pay in Saskatchewan.",
      },
      {
        question: "Is Saskatchewan still the lowest minimum wage in Canada?",
        answer:
          "No — Alberta is lowest, at $15.00 an hour, unchanged since October 2018. After the October 1, 2026 increase, Saskatchewan's $15.70 remains Canada's second-lowest, below every other province and territory, including New Brunswick at $15.90 (as of April 2026).",
      },
      {
        question: 'Does Saskatchewan review its minimum wage every year?',
        answer:
          "Yes. Saskatchewan has used the same CPI-plus-average-hourly-wage indexation formula since 2018, with increases typically taking effect each October 1. The formula is meant to keep pace with both inflation and overall wage growth in the province, rather than requiring a new law or budget announcement each time.",
      },
      {
        question: 'Does the minimum wage increase affect CPP and EI deductions?',
        answer:
          "Yes, proportionally — CPP (5.95%) and EI (1.63%) apply to the extra gross pay just like income tax does, which is why the after-tax raise ($508) is smaller than the pre-tax raise ($728). See [how much CPP you pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you pay in 2026](/blog/how-much-ei-will-i-pay-2026) for the full rates.",
      },
    ],
    content: `
## Saskatchewan's rate caught up on October 1

Saskatchewan's general minimum wage rose from **$15.35 to $15.70 an hour on October 1, 2026** — a 35-cent increase set under the province's indexation formula, which gives equal weight to the change in the Consumer Price Index and the change in Saskatchewan's average hourly wage over the previous year. The province confirmed the new rate on **June 29, 2026**.

That put Saskatchewan on the same effective date as four other provinces also raising their minimum wage on October 1, 2026: [Ontario, Nova Scotia, Prince Edward Island, and Manitoba](/blog/minimum-wage-increases-october-2026). Five provinces moved on the same day this fall, but each sets its own rate independently through its own formula or legislation.

We ran Saskatchewan's new rate through the CanPay Insights tax engine (2026 federal and provincial brackets, CPP, and EI) to see exactly how much of the raise survives payroll deductions.

### The rate, in one table

| | Rate | Change | Effective |
| --- | --- | --- | --- |
| Old rate | $15.35/hr | — | October 2025 – September 2026 |
| New rate | **$15.70/hr** | +$0.35 | Since October 1, 2026 |
| Formula | CPI + average hourly wage, averaged | — | Annual review |

### What it's actually worth after tax

Full-time hours (40/week, 2,080/year), 2026 federal and Saskatchewan tax rates, CPP, EI, and basic personal amounts only:

| Rate | Gross pay/year | Take-home pay/year | Take-home/biweekly | Extra vs. old rate | Extra/cheque |
| --- | --- | --- | --- | --- | --- |
| $15.35/hr (old) | $31,928 | $27,089 | $1,042 | — | — |
| $15.70/hr (since Oct 1) | **$32,656** | **$27,597** | **$1,061** | **+$508/yr** | **+$20** |

*Calculated by CanPay Insights using the 2026 tax engine for a single Saskatchewan worker with no other income or credits, paid biweekly (26 pay periods).*

### Why the after-tax gain is smaller than the raise looked

A 35-cent raise sounds like $728 more a year (35 cents × 2,080 hours) — but only about **$508** of that survived payroll deductions, because the extra income is taxed and subject to CPP and EI exactly like the rest of the paycheque. In practice, a Saskatchewan minimum wage worker keeps roughly **70 cents of every extra dollar** from this raise; the rest goes to federal tax, Saskatchewan provincial tax, CPP, and EI.

### Still Canada's second-lowest minimum wage

Even at $15.70, Saskatchewan stays near the bottom of the national ranking. Alberta remains the only province paying less, at a flat **$15.00 an hour** — frozen since October 2018, with no increase announced for 2026. New Brunswick, which raised its own rate to $15.90 in April 2026, now pays 20 cents more per hour than Saskatchewan's rate. For the full national picture across all 13 provinces and territories, see our [minimum wage take-home pay study](/blog/minimum-wage-take-home-pay-canada-2026).

### See your own numbers

These figures assume a single worker with no other income or credits. To check your own paycheque under the new rate, use the free [Saskatchewan paycheck calculator](/saskatchewan-paycheck-calculator), see the [Saskatchewan take-home pay guide](/blog/saskatchewan-take-home-pay-guide-2026), or compare it against every other province with [compare provinces](/compare-provinces).

## Sources & disclaimer

Rate and effective-date figures are based on the Government of Saskatchewan's June 29, 2026 announcement of its minimum wage increase and the province's published indexation formula, cross-checked against contemporaneous reporting by the Prince Albert Daily Herald and MBC Radio. Take-home figures are calculated with the CanPay Insights tax engine using 2026 federal and Saskatchewan provincial rates, full-time hours (2,080/year), a single worker, and basic personal amounts only — real paycheques vary with credits, benefits, and actual hours worked. This is general information, not tax advice.
`,
  },
  {
    id: 'study-14',
    slug: 'real-wage-growth-inflation-july-2026',
    title: 'Wages Rose 2.8% in July 2026 — Inflation Hit 3.0%, So Real Pay Fell',
    subtitle:
      "Statistics Canada's July Labour Force Survey and Consumer Price Index, released three weeks apart, show average wages growing slower than prices. We ran the numbers through the CanPay Insights tax engine to see what that costs after tax, in every province.",
    excerpt:
      "Average hourly wages rose 2.8% year-over-year in July 2026, but the Consumer Price Index rose 3.0% — a negative real wage gap. Run through the CanPay Insights tax engine, that costs a full-time worker on the national average wage roughly $290 to $370 a year in after-tax purchasing power, depending on province.",
    metaTitle: 'Wages Up 2.8%, Inflation 3.0%: Real Pay Fell in 2026',
    metaDescription:
      'StatCan: wages rose 2.8% in July 2026, inflation hit 3.0%. See the after-tax dollar gap in every province, from the CanPay Insights tax engine.',
    keywords: [
      'canada wage growth vs inflation 2026',
      'real wage growth canada 2026',
      'is my raise keeping up with inflation canada',
      'statistics canada wages july 2026',
      'canada inflation rate july 2026',
      'average wage canada 2026',
    ],
    category: 'news',
    tags: ['Wage Growth', 'Inflation', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-08-28',
    readTime: 7,
    imageUrl: '/blog/covers/real-wage-growth-inflation-july-2026.png',
    directAnswer:
      "Statistics Canada's Labour Force Survey (released August 7, 2026) put average hourly wage growth at 2.8% year-over-year in July, while the Consumer Price Index (released August 17, 2026) showed inflation at 3.0% year-over-year the same month — a negative real wage gap of about 0.2 percentage points. Run through the CanPay Insights tax engine for a full-time worker earning the national average wage, that gap works out to roughly $290 to $370 a year in lost after-tax purchasing power, depending on province, with Prince Edward Island losing the most and British Columbia the least.",
    faq: [
      {
        question: 'Did Canadian wages keep pace with inflation in July 2026?',
        answer:
          "No. Statistics Canada's Labour Force Survey reported average hourly wages up 2.8% year-over-year in July 2026 (reaching $37.17, up $1.01 from July 2025), while the Consumer Price Index rose 3.0% year-over-year the same month. Subtracting, real (inflation-adjusted) wage growth was roughly -0.2% — the typical paycheque grew, but slightly slower than the price of what it buys.",
      },
      {
        question: "How much did inflation cost an Ontario worker's raise, after tax?",
        answer:
          'Running the national average hourly wage through the CanPay Insights tax engine for a full-time (2,080 hours/year) Ontario worker: take-home pay rose from about $57,070 in July 2025 to $58,488 in July 2026 — a $1,419 raise after tax. But matching 3.0% inflation would have required $58,782 after tax, a shortfall of about $293 a year, or roughly 14 cents an hour.',
      },
      {
        question: 'Which province had the smallest and largest real pay gap?',
        answer:
          'Among the province and territory take-home figures we calculated, British Columbia had the smallest real (after-inflation) shortfall at about $288 a year for a full-time worker on the national average wage; Prince Edward Island had the largest, at about $365 a year. Every province and territory we checked showed a negative real gap in July 2026.',
      },
      {
        question: 'Why did wage growth slow down while inflation sped up in July 2026?',
        answer:
          "StatCan's data shows wage growth cooling from 3.3% year-over-year in June to 2.8% in July, even as hiring stayed strong (75,000 net new jobs, unemployment down to 6.4%). Over the same month, CPI accelerated from 2.8% to 3.0%, driven mainly by a 25.7% year-over-year jump in gasoline prices; food-purchased-from-stores inflation actually eased, to 3.1% from 3.9%. Core inflation excluding gasoline held at 2.2% for a third straight month.",
      },
      {
        question: 'Is national average wage growth the same as my own raise?',
        answer:
          "No. The 2.8% figure is StatCan's national average hourly wage across all employees — it describes the typical worker, not any one paycheque. Your own raise, tax bracket, province, and pay frequency all change the after-tax math. Use the free CanPay Insights [salary calculator](/salary-after-tax-canada) to see your own numbers, or [compare every province](/compare-provinces) side by side.",
      },
      {
        question: 'Where do these figures come from?',
        answer:
          "Wage and employment figures are from Statistics Canada's Labour Force Survey, July 2026 (released August 7, 2026). Inflation figures are from Statistics Canada's Consumer Price Index, July 2026 (released August 17, 2026). Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax rates, CPP/CPP2 (QPP/QPP2 and QPIP in Quebec), and EI, for a single full-time worker (2,080 hours/year) with basic personal amounts only.",
      },
    ],
    content: `
## Wages rose 2.8%. Prices rose faster.

Two Statistics Canada releases, three weeks apart, tell a simple story about the summer of 2026: paycheques are growing, but not quite fast enough.

- **August 7, 2026 — [Labour Force Survey, July 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260807/dq260807a-eng.htm):** average hourly wages rose **2.8%** year-over-year, reaching **$37.17** (up $1.01 from July 2025's $36.16). That's down from 3.3% growth in June.
- **August 17, 2026 — [Consumer Price Index, July 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260817/dq260817a-eng.htm):** the CPI rose **3.0%** year-over-year, up from 2.8% in June — driven mainly by a 25.7% year-over-year jump in gasoline prices. Core inflation excluding gasoline held at 2.2% for a third straight month, and grocery inflation actually eased to 3.1% from 3.9%.

Subtract one from the other and July 2026 posted a **negative real wage gap of about 0.2 percentage points** — the average Canadian paycheque grew, but slightly slower than the cost of living did. We ran the national average wage through the CanPay Insights tax engine to see exactly what that gap is worth after tax, in every province.

### Key findings

- **A full-time worker on the national average wage gained $2,101 in gross pay** year-over-year (2,080 hours × $1.01/hour) — but needed 3.0% more just to stand still against inflation.
- **After tax, every province and territory came up short.** The real (inflation-adjusted) gap ranged from about **-$288 a year in British Columbia** to **-$365 a year in Prince Edward Island**.
- **In Ontario**, take-home pay for that same worker rose from $57,070 to $58,488 — a $1,419 raise after tax, but about **$293 short** of matching inflation.
- **Gasoline, not groceries, drove July's inflation.** Grocery price growth actually slowed for a fourth straight month, while pump prices did the damage.

### What "real wage growth" costs, province by province

Figures use Statistics Canada's national average hourly wage (July 2025: $36.16; July 2026: $37.17) at full-time hours (2,080/year), run through the CanPay Insights tax engine with 2026 federal and provincial rates, CPP/CPP2, and EI. "Needed to match inflation" is July 2025 take-home pay multiplied by 1.03, the same CPI figure StatCan reported for July 2026.

| Province | Take-home July 2025 | Take-home July 2026 | Nominal after-tax gain | Needed to match 3.0% inflation | Real (after-inflation) gap |
| --- | --- | --- | --- | --- | --- |
| British Columbia | $57,857 | $59,305 | +$1,448 | $59,593 | -$288 |
| Ontario | $57,070 | $58,488 | +$1,419 | $58,782 | -$293 |
| Nunavut | $58,967 | $60,429 | +$1,462 | $60,736 | -$307 |
| Northwest Territories | $57,908 | $59,338 | +$1,430 | $59,645 | -$307 |
| Manitoba | $55,161 | $56,507 | +$1,346 | $56,815 | -$309 |
| Yukon | $57,799 | $59,221 | +$1,422 | $59,533 | -$312 |
| Alberta | $57,503 | $58,905 | +$1,402 | $59,229 | -$323 |
| Saskatchewan | $55,943 | $57,294 | +$1,351 | $57,621 | -$327 |
| Newfoundland and Labrador | $54,869 | $56,180 | +$1,311 | $56,516 | -$335 |
| New Brunswick | $55,236 | $56,557 | +$1,321 | $56,893 | -$336 |
| Nova Scotia | $53,551 | $54,819 | +$1,267 | $55,158 | -$339 |
| Quebec | $54,095 | $55,375 | +$1,280 | $55,717 | -$342 |
| Prince Edward Island | $54,444 | $55,713 | +$1,269 | $56,078 | -$365 |

*"Needed to match 3.0% inflation" is illustrative: it assumes the whole household budget inflates at the headline CPI rate, which will not match every worker's actual spending. Provinces with higher after-tax pay (and therefore higher nominal dollar increases) tend to show a slightly larger real-dollar gap even at the same 3.0% shortfall, because 3% of a bigger number is a bigger number.*

### Why the gap opened up

Three things moved in opposite directions at once in July:

1. **Hiring stayed strong, but raises cooled.** StatCan's Labour Force Survey showed 75,000 net new jobs in July and unemployment easing to 6.4% — a healthy jobs market — but wage growth slowed from 3.3% in June to 2.8% in July.
2. **Gasoline did the damage on the price side.** Pump prices were up 25.7% year-over-year in July, accelerating from 20.5% in June, and pulled headline CPI up to 3.0% — matching the top of the Bank of Canada's target range.
3. **Everything else was calmer.** Core inflation excluding gasoline held at 2.2%, and grocery price growth kept slowing (3.1% in July, down from 3.9% in June). The gap between wages and prices in July 2026 was mostly a gas-price story, not a broad cost-of-living surge.

### What it means for your own paycheque

The national average wage is exactly that — an average. Your own raise, tax bracket, province, and pay frequency will all move these numbers. If you got a raise this year, or are negotiating one, run your real numbers through the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what it's actually worth after federal tax, provincial tax, CPP, and EI, or use [compare provinces](/compare-provinces) to see how the same raise lands in a different province. CPP and EI deduction rates are covered in detail in [how much CPP you'll pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you'll pay in 2026](/blog/how-much-ei-will-i-pay-2026).

## Sources & disclaimer

Wage and employment figures are from Statistics Canada's [Labour Force Survey, July 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260807/dq260807a-eng.htm), released August 7, 2026. Inflation figures are from Statistics Canada's [Consumer Price Index, July 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260817/dq260817a-eng.htm), released August 17, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-15',
    slug: 'rsu-take-home-pay-canada-2026',
    title: 'Your $200,000 Offer Has $60,000 in Stock. Here Is What Lands.',
    subtitle:
      'RSUs are not taxed like investments. They are taxed like salary — at your highest bracket, on top of the salary that already used up the low ones. We ran a $140,000 base with $60,000 of vesting RSUs through the CanPay Insights tax engine for all 13 provinces.',
    excerpt:
      'A $60,000 RSU grant vesting in Ontario on a $140,000 salary leaves $32,617 after tax and CPP. Anyone budgeting it as a capital gain would expect $46,683 — a gap of $14,066. RSUs are employment income in full: no 50% deduction, taxed at the marginal rate.',
    metaTitle: 'RSU Take-Home Pay Canada 2026: What $60,000 in Stock Is Worth',
    metaDescription:
      'RSUs are taxed as salary, not capital gains. A $60,000 vest on a $140,000 Ontario salary nets $32,617. All 13 provinces compared, 2026 rates.',
    keywords: [
      'RSU tax Canada',
      'restricted stock units tax',
      'equity compensation Canada',
      'RSU take home pay',
      'stock vesting tax Canada 2026',
      'total compensation calculator Canada',
    ],
    category: 'news',
    tags: ['RSU', 'equity', 'total compensation', 'tax'],
    publishedAt: '2026-08-29',
    readTime: 7,
    imageUrl: '/blog/covers/rsu-take-home-pay-canada-2026.png',
    directAnswer:
      'RSUs are employment income in full at their vest-date value — there is no 50% deduction, and they are taxed at your marginal rate on top of your salary. On a $140,000 Ontario salary, a $60,000 RSU vest leaves $32,617 after tax and CPP; $27,383, or 45.6% of the grant, goes to deductions. The keep rate ranges from $37,990 in Nunavut to $31,044 in Quebec on identical numbers.',
    faq: [
      {
        question: 'Are RSUs taxed as capital gains in Canada?',
        answer:
          'No. When RSUs vest, their full fair market value on the vest date is employment income and appears in box 14 of your T4, taxed at your marginal rate. Only the change in share price AFTER the vest date is a capital gain, and only when you sell. Treating the whole grant as a capital gain is the single most expensive misunderstanding in equity compensation: on a $60,000 vest at a $140,000 Ontario salary it overstates what you keep by $14,066.',
      },
      {
        question: 'Do RSUs qualify for the 50% stock option deduction?',
        answer:
          'No. The deduction under paragraph 110(1)(d) of the Income Tax Act applies to qualifying stock options, not RSUs, and for options it is capped at $200,000 of underlying share value per year. RSUs have never qualified. The whole vest value is taxable.',
      },
      {
        question: 'Do RSUs affect CPP and EI?',
        answer:
          'CPP yes, EI no. The CRA treats a taxable non-cash benefit as pensionable, so vesting RSUs raise your CPP contributions if your salary has not already reached the ceiling. The same benefit is generally not insurable, so it never raises EI premiums. On a $140,000 salary both are already fully paid for the year, so a vest changes neither.',
      },
      {
        question: 'Is $200,000 of salary worth more than $140,000 salary plus $60,000 of RSUs?',
        answer:
          'On take-home pay, they are the same: both leave $131,278 in Ontario in 2026. RSUs are not taxed more harshly than salary. What differs is everything the tax does not measure — vesting schedules, share price risk, and the fact that you are paid in shares you may not be able to sell immediately.',
      },
      {
        question: 'What does a $60,000 RSU vest leave in my province?',
        answer:
          'On a $140,000 salary in 2026: Nunavut $37,990, Yukon $36,954, Alberta $36,796, Northwest Territories $36,015, Saskatchewan $35,464, British Columbia $34,865, New Brunswick $34,050, Newfoundland and Labrador $33,559, Manitoba $33,386, Ontario $32,617, Prince Edward Island $32,476, Nova Scotia $31,864, Quebec $31,044. The spread between the top and bottom province is $6,946 on an identical grant.',
      },
    ],
    content: `
Recruiters quote a package. "One hundred and forty base, sixty in stock, two hundred all in." The number that sticks is two hundred thousand.

The stock half does not arrive as two hundred thousand minus tax at some gentle investment rate. It arrives as **salary**, taxed at the top of your bracket, and on a $140,000 base in Ontario a $60,000 vest leaves **$32,617**.

## The mistake that costs the most

Ask someone what happens when their RSUs vest and a lot of them will say "it's stock, so it's a capital gain — half of it is taxable."

That is true of shares you *bought*. It is not true of shares your employer *gave you*.

When RSUs vest, their fair market value on the vest date is employment income in full. It goes in box 14 of your T4, next to your salary, and it is taxed at your marginal rate. There is no 50% inclusion and no 50% deduction — the deduction under paragraph 110(1)(d) is for qualifying stock options, and RSUs have never been eligible.

The size of that misunderstanding, on the numbers above:

| | On a $60,000 vest |
| --- | --- |
| What you keep | **$32,617** |
| What you would keep if it were a capital gain | $46,683 |
| The gap | **$14,066** |

Fourteen thousand dollars is not a rounding error. It is the difference between a down payment being ready this year and not.

## Stock is not taxed worse than salary — that is the other half of the story

Here is the part that surprises people in the opposite direction. Compare two offers in Ontario, both worth $200,000:

| Package | Take-home |
| --- | --- |
| $200,000, all salary | $131,278 |
| $140,000 salary + $60,000 RSUs | $131,278 |

Identical. RSUs are not punished by the tax system; they are simply treated as what they are — pay. The reason equity *feels* expensive is that it lands on top of a salary that has already spent the cheap brackets. The first $60,000 of anyone's income is taxed gently. Your $60,000 of stock is not the first $60,000 — it is the last, so it meets the highest rate you pay on anything.

That is worth saying plainly, because it changes the decision: **do not discount a stock-heavy offer for tax reasons.** Discount it for the reasons that are real — vesting schedules, share price risk, and the fact that shares are not rent money until they are sold.

## Where you live changes the answer by $6,946

Same $140,000 salary, same $60,000 vest, thirteen different answers:

| Province or territory | You keep | Lost to tax and CPP |
| --- | --- | --- |
| Nunavut | $37,990 | 36.7% |
| Yukon | $36,954 | 38.4% |
| Alberta | $36,796 | 38.7% |
| Northwest Territories | $36,015 | 40.0% |
| Saskatchewan | $35,464 | 40.9% |
| British Columbia | $34,865 | 41.9% |
| New Brunswick | $34,050 | 43.2% |
| Newfoundland and Labrador | $33,559 | 44.1% |
| Manitoba | $33,386 | 44.4% |
| Ontario | $32,617 | 45.6% |
| Prince Edward Island | $32,476 | 45.9% |
| Nova Scotia | $31,864 | 46.9% |
| Quebec | $31,044 | 48.3% |

The same grant is worth **$6,946** more in Nunavut than in Quebec.

## Two details that catch people out

**CPP yes, EI no.** The CRA treats a taxable non-cash benefit as pensionable but generally not insurable. So a vest can raise your CPP contributions, but never your EI premiums. On a $140,000 salary both are already fully paid for the year, so a vest changes neither — but on a $45,000 salary with a $40,000 vest, CPP moves and EI does not.

**Sell-to-cover is not tax planning.** Most employers sell a slice of the vesting shares to remit withholding. That covers the withholding estimate, not necessarily your actual bill. If the vest pushed you into a higher bracket than your employer assumed, the shortfall shows up next April.

**After the vest, the rules change.** Your cost basis is the vest-date price you were already taxed on. From that moment the shares behave like any other investment: gains and losses are capital, half-taxable, and only when you sell. Hold them and go up 20%? That part *is* a capital gain. The vest itself never was.

## Run your own numbers

The figures above are one salary in one year. Yours are different — a different base, a different vesting amount, a different province, maybe an RRSP contribution that changes the bracket the vest lands in.

The [CanPay Insights calculator](/) now takes vesting equity in the annual salary mode. Enter your base and the value vesting this year and it shows what actually reaches you, computed by the same engine that produced every number on this page.

---

Take-home figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP and CPP2 (QPP, QPP2 and QPIP for Quebec), and EI premiums, for a single filer with basic personal amounts only and no RRSP contribution. Equity is modelled as RSUs vesting in the year: employment income in full, pensionable for CPP, not insurable for EI. **Stock options are taxed differently** — the benefit is the spread at exercise, a 50% deduction may apply on up to $200,000 of underlying value a year, and CCPC rules differ again — and are not modelled here. Real outcomes vary with credits, benefits, other income, and your employer's withholding. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-16',
    slug: 'oas-increase-october-2026',
    title: 'OAS Rises 1.4% on October 28, 2026 — What Every Age Group Actually Gets',
    subtitle:
      "Old Age Security climbs for the fourth time in 2026, and this is the biggest single jump since January — a confirmed 1.4% for the October–December quarter, on top of July's 1.2%. Here is what changes for OAS, the Guaranteed Income Supplement, and the Allowance, using Canada.ca's own confirmed rates.",
    excerpt:
      'OAS payments increase 1.4% for the October–December 2026 quarter, arriving with the October 28 deposit — pushing the maximum monthly pension to roughly $762.50 for ages 65–74 and $838.75 for 75-and-over. Combined with three earlier 2026 increases, that is a confirmed 3.0% rise over the past year. GIS and the Allowance rise by the same 1.4%.',
    metaTitle: 'OAS Rises 1.4% on Oct 28, 2026: New Payment Amounts',
    metaDescription:
      'OAS increases 1.4% for Oct–Dec 2026, paid October 28 — about $762.50 (ages 65–74) and $838.75 (75+). New GIS and Allowance amounts too, from Canada.ca.',
    keywords: [
      'oas increase october 2026',
      'oas payment dates 2026',
      'old age security increase',
      'gis payment increase 2026',
      'when is the next oas payment',
      'cpp oas payment october 28',
    ],
    category: 'news',
    tags: ['OAS', 'Seniors', 'Government Benefits', '2026', 'Payment Dates'],
    publishedAt: '2026-08-31',
    readTime: 6,
    imageUrl: '/blog/covers/oas-increase-october-2026.png',
    directAnswer:
      'Old Age Security payments increase 1.4% for the October–December 2026 quarter, effective with the October 28, 2026 payment — the fourth OAS indexation of 2026, following a 1.2% rise in July, for a combined 3.0% increase over the past 12 months. Applying that confirmed rate to the confirmed July–September 2026 maximums works out to roughly $762.50 a month for ages 65–74 (up from $751.97) and $838.75 for ages 75-and-over (up from $827.17). The Guaranteed Income Supplement and the Allowance rise by the same 1.4%.',
    faq: [
      {
        question: 'How much is the OAS increase for October 2026?',
        answer:
          "Canada.ca confirms OAS benefits rise 1.4% for the October–December 2026 quarter, on top of a 1.2% increase already applied in July–September — a combined 3.0% increase over the 12 months from October 2025 to October 2026. It is the largest single quarterly bump of 2026 so far, after increases of just 0.3% in January and 0.1% in April.",
      },
      {
        question: 'When does the new OAS amount arrive?',
        answer:
          'October 28, 2026, per the official Government of Canada benefits payment calendar — the same day CPP is deposited. It is the tenth of twelve scheduled 2026 payment dates. Direct deposit typically lands that day; mailed cheques can take 5 to 10 business days longer.',
      },
      {
        question: 'What is the new maximum OAS payment?',
        answer:
          'Applying the confirmed 1.4% rate to the confirmed July–September 2026 maximums of $751.97 (ages 65–74) and $827.17 (ages 75+) works out to roughly $762.50 and $838.75 a month. Service Canada had not yet posted the rounded official October–December dollar figures on its quarterly rate card as of this writing — treat these as a close estimate, not the confirmed deposit amount.',
      },
      {
        question: 'Does the Guaranteed Income Supplement (GIS) go up too?',
        answer:
          'Yes. GIS, the Allowance, and the Allowance for the Survivor are indexed to the same quarterly CPI measure as the OAS pension, so they rise by the same 1.4%. The current (July–September 2026) maximum GIS for a single senior with no other income is $1,123.17 a month; at the same rate that would rise to roughly $1,138.89.',
      },
      {
        question: 'Why does OAS go up every quarter instead of once a year?',
        answer:
          'Unlike CPP, which is adjusted once a year every January, OAS is reviewed four times a year — January, April, July, and October — against the Consumer Price Index, so payments track inflation quarter by quarter rather than waiting a full year. The Old Age Security Act also guarantees benefits never fall: in a quarter where the CPI drops, OAS simply holds at the prior amount instead of decreasing.',
      },
      {
        question: 'Is OAS taxable, and does it affect my paycheque?',
        answer:
          "OAS does not touch payroll deductions on employment income — it is a separate deposit, not a paycheque. But it is taxable and reported on a T4A(OAS) slip, so if you are still working past 65, both incomes are taxed together on the same return. Use the free CanPay Insights [salary calculator](/salary-after-tax-canada) or [CPP/EI calculator](/cpp-ei-calculator) to see what a part-time or full-time paycheque actually nets out to alongside your pension.",
      },
    ],
    content: `
## OAS goes up for the fourth time this year — and this is the biggest jump since January

Every quarter, Old Age Security is indexed to inflation, and Canada.ca has now confirmed the rate for October, November, and December 2026: **1.4%**, arriving with the October 28, 2026 payment. It is the largest single quarterly increase since January, and it pushes the year-over-year climb to a confirmed **3.0%** — the fourth OAS indexation of 2026 alone.

### Key facts

- **1.4% increase, effective October 28, 2026** — Canada.ca's official OAS payment page confirms the rate for the October–December quarter.
- **3.0% over the past 12 months** — from October 2025 to October 2026, per the same source.
- **The biggest quarterly bump of 2026 so far**: January added 0.3%, April added just 0.1%, July added 1.2%, and October adds 1.4%.
- **GIS and the Allowance rise by the same 1.4%** — they are indexed to the same CPI measure as the OAS pension.

### What the October payment actually adds

Service Canada had not yet published the rounded October–December dollar figures on its quarterly rate card as of this writing — only the 1.4% rate itself is confirmed. Applying that confirmed rate to the confirmed July–September 2026 maximums gives a close estimate of what lands on October 28:

| Benefit | Jul–Sep 2026 (confirmed) | Oct–Dec 2026 (at +1.4%) | Monthly increase |
| --- | --- | --- | --- |
| OAS pension, ages 65–74 | $751.97 | ~$762.50 | +$10.53 |
| OAS pension, ages 75+ | $827.17 | ~$838.75 | +$11.58 |
| GIS, single senior, no other income | $1,123.17 | ~$1,138.89 | +$15.72 |
| GIS, with spouse receiving full OAS | $676.09 | ~$685.55 | +$9.46 |
| Allowance, ages 60–64 | $1,428.06 | ~$1,448.05 | +$19.99 |
| Allowance for the Survivor | $1,702.34 | ~$1,726.17 | +$23.83 |

*Oct–Dec figures are CanPay Insights' own calculation: the confirmed 1.4% indexation rate applied to the confirmed July–September 2026 maximums. Service Canada rounds its own published figures to the cent on the official quarterly rate card, which was not yet posted at the time of writing — treat these as a close estimate, not the final deposit amount.*

### A year of small increases adding up

Unlike CPP, which is adjusted once a year every January, OAS is reviewed four times a year against the Consumer Price Index, so it tracks inflation quarter by quarter instead of waiting twelve months:

- **January 2026: +0.3%** (2.0% year-over-year)
- **April 2026: +0.1%** (2.1% year-over-year)
- **July 2026: +1.2%** (2.3% year-over-year)
- **October 2026: +1.4%** (3.0% year-over-year)

No quarter has ever reduced the payment. The Old Age Security Act guarantees benefits never fall even if the CPI drops — in a deflationary quarter, OAS simply holds at the prior amount instead of decreasing.

### Does this affect your paycheque?

OAS is not payroll income and does not touch anyone's employer deductions — it lands as its own deposit. But a lot of recipients are still working, part-time, consulting, or seasonal, and both incomes land on the same tax return. OAS is taxable and reported on a T4A(OAS) slip alongside any T4 from a job. If you are weighing how a part-time paycheque adds up next to your pension, the free [CanPay Insights salary calculator](/salary-after-tax-canada) and [CPP/EI calculator](/cpp-ei-calculator) use the same 2026 rates behind every number on this page to show what actually lands, after tax, CPP, and EI.

### When it arrives

October 28, 2026 is the tenth of twelve scheduled 2026 payment dates for both CPP and OAS — they are deposited the same day. Direct deposit typically lands that day; mailed cheques can take 5 to 10 business days longer, per Service Canada.

## Sources & disclaimer

OAS, GIS, and Allowance payment amounts and the confirmed October–December 2026 indexation rate are from the Government of Canada's [Old Age Security payment amounts](https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html) page. The 2026 CPP/OAS payment calendar, including the October 28, 2026 date, is from the [Government of Canada benefits payment calendar](https://www.canada.ca/en/services/benefits/calendar.html). Historical January and April 2026 quarterly rates are corroborated by independent Canadian pension-news outlets. October–December dollar figures in the table above are CanPay Insights' own calculation (confirmed rate × confirmed prior amount) pending Service Canada's official published rate card, and may differ by a cent or two from the final rounded figures. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-17',
    slug: 'canada-disability-benefit-changes-september-2026',
    title: 'Canada Disability Benefit: $150 Payment and 5 Regulatory Changes, Effective September 1, 2026',
    subtitle:
      'A one-time $150 supplement, an early-application rule for 18-year-olds, and clawback protection all take legal effect the same day — alongside the confirmed $204.20 monthly maximum for the 2026–27 benefit year.',
    excerpt:
      'Five changes to the Canada Disability Benefit take legal effect September 1, 2026, led by a tax-free $150 lump-sum payment for anyone who has ever received the CDB — no application required. Here is every change, the current $204.20 monthly maximum, and how much you can earn from work before it is reduced.',
    metaTitle: 'CDB $150 Payment & 5 Changes, Effective Sept 1, 2026',
    metaDescription:
      'The Canada Disability Benefit adds a $150 one-time payment and 5 regulatory changes on Sept 1, 2026. New $204.20 max, income exemptions, and dates.',
    keywords: [
      'canada disability benefit $150 payment',
      'canada disability benefit september 2026',
      'CDB changes 2026',
      'canada disability benefit amount 2026',
      'CDB working income exemption',
      'canada disability benefit eligibility',
    ],
    category: 'news',
    tags: ['CRA', 'Disability', 'Government Benefits', '2026', 'Payment Dates'],
    publishedAt: '2026-09-03',
    readTime: 6,
    imageUrl: '/blog/covers/canada-disability-benefit-changes-september-2026.png',
    directAnswer:
      'Five regulatory changes to the Canada Disability Benefit (CDB) took legal effect September 1, 2026. The headline change is a one-time, tax-free $150 lump-sum payment for anyone who was approved for the Disability Tax Credit and has ever received a CDB payment — paid automatically, no application needed, to help cover the cost of getting a doctor to complete the DTC application. The other four changes let youth apply up to 6 months before turning 18, let Service Canada treat a recipient as single when their spouse cannot file taxes, stop interest from accruing on disputed overpayments during an appeal, and confirm CDB payments cannot be clawed back through other federal benefits like the Canada Child Benefit. Separately, the confirmed maximum regular CDB payment for the July 2026–June 2027 benefit year is $204.20 a month, up from $200.',
    faq: [
      {
        question: 'What is the $150 Canada Disability Benefit payment?',
        answer:
          'A one-time, tax-free lump-sum supplement of $150, meant to help offset the out-of-pocket fees doctors and nurse practitioners often charge to complete Form T2201, the Disability Tax Credit (DTC) certificate. It is separate from — and on top of — your regular monthly CDB payment.',
      },
      {
        question: 'Who qualifies for the $150 payment, and do I need to apply?',
        answer:
          'Anyone with an approved Disability Tax Credit certificate who received a Canada Disability Benefit payment before September 1, 2026 qualifies automatically, even if they are no longer currently receiving CDB payments. There is no application: the CRA and Service Canada pay it as a lump sum starting in September 2026.',
      },
      {
        question: 'Is the $150 supplement taxable?',
        answer:
          'No. Following amendments to the Income Tax Act, Canada Disability Benefit payments — including this supplement — are excluded from the calculation of income, so they are tax-free and do not reduce other income-tested federal benefits like the Canada Child Benefit or the GST/HST credit.',
      },
      {
        question: 'What is the maximum Canada Disability Benefit amount in 2026?',
        answer:
          'For the July 2026 to June 2027 benefit year, the confirmed maximum is $204.20 a month ($2,450.40 a year), up from $200 a month the year before. You receive the maximum if your adjusted family net income, after applicable working-income exemptions, is at or below the threshold for your household type.',
      },
      {
        question: 'How much can I earn from a job before my Canada Disability Benefit is reduced?',
        answer:
          'A single recipient can earn up to $10,210 in working income before it counts toward the income test; for a couple, up to $14,294 of combined working income is exempt. Above the relevant income threshold ($23,000 for a single person, $32,500 for a couple), the benefit is reduced by 20 cents per dollar of extra income — or 10 cents per dollar for each spouse if both receive the CDB.',
      },
      {
        question: 'What are the other four changes taking effect September 1, 2026?',
        answer:
          'Youth can now apply up to 6 months before turning 18, so payments can start right at their 18th birthday instead of after a processing delay. Service Canada can treat a recipient as single (rather than requiring a spouse’s tax return) when that spouse cannot file due to non-residency, forced separation, or family violence. No interest accrues on a disputed overpayment while a reconsideration, appeal, or judicial review is pending. And the definition of "adjusted income" was updated so CDB payments are formally excluded from triggering clawbacks of other federal benefits.',
      },
    ],
    content: `
## Five changes, one effective date

The Canada Disability Benefit (CDB) — the federal income supplement for working-age Canadians with disabilities — picked up five regulatory changes that took **legal effect on September 1, 2026**. They were published as amendments to the Canada Disability Benefit Regulations in the Canada Gazette on July 1, 2026, and the biggest one puts new money in recipients' hands with no paperwork at all.

### Key facts

- **A $150 lump-sum payment**, tax-free, for anyone with an approved Disability Tax Credit (DTC) certificate who has ever received a CDB payment — automatic, no application.
- **The regular CDB maximum is now $204.20 a month** ($2,450.40 a year) for the July 2026–June 2027 benefit year, up from $200.
- **Youth can apply up to 6 months before turning 18**, so payments can start right at adulthood.
- **CDB payments are formally shielded from clawing back other federal benefits**, like the Canada Child Benefit — though Alberta is currently the only province clawing the CDB back from a provincial disability program (AISH).

## The $150 payment, in detail

The supplement exists to offset a real barrier to the CDB itself: getting a doctor or nurse practitioner to sign Form T2201, the Disability Tax Credit application, which can cost real money out of pocket before a recipient ever sees a CDB deposit. The $150 is meant to cover that cost after the fact.

| | Detail |
| --- | --- |
| Amount | $150, one time, lump sum |
| Who qualifies | Approved for the DTC, and received a CDB payment before September 1, 2026 (current or former recipients both count) |
| Application | None required — paid automatically |
| Taxable? | No |
| When it arrives | Starting September 2026 |

## The current CDB amounts and income test

Separately from the $150 supplement, the **regular monthly CDB** itself is indexed each July. For the **2026–27 benefit year (July 2026 to June 2027)**, based on your **2025 tax return**:

| | Single | Couple (one or both receiving CDB) |
| --- | --- | --- |
| Maximum monthly payment | **$204.20** | $204.20 per eligible spouse |
| Maximum annual payment | $2,450.40 | $2,450.40 per eligible spouse |
| Income threshold for full amount | $23,000 (adjusted family net income) | $32,500 (adjusted family net income) |
| Working-income exemption | up to $10,210 | up to $14,294 combined |
| Reduction above the threshold | 20 cents per dollar | 20 cents per dollar (one spouse receiving) or 10 cents per dollar each (both receiving) |

To be eligible at all, you must be 18 to 64, have an approved Disability Tax Credit certificate, be a Canadian resident for tax purposes, and have filed your 2025 income tax return (your spouse or common-law partner must file too, unless the new spousal waiver below applies).

## Working and the CDB — how this touches your paycheque

The CDB is not payroll income and is not affected directly by your employer's deductions. But if you also work, the **working-income exemption** is where it meets your pay: a single recipient can earn up to **$10,210** from a job before that income counts against the CDB test at all, and a couple can earn up to **$14,294** combined. Past that, the benefit is reduced by 20 cents per extra dollar of income (or 10 cents per dollar for each spouse, if both receive the CDB).

One thing worth being precise about: the income figure used for that test is your **adjusted family net income** from your tax return, which is not the same number as your **take-home pay** after tax, CPP, and EI come off a cheque. If you are weighing a part-time job, more hours, or a raise against how it might affect your CDB, it helps to look at both numbers separately — use the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what actually lands in your bank account from work, and keep the CDB's net-income test as a separate calculation on top.

## The other four changes

- **Early application for youth.** Applicants can now submit up to **6 months before their 18th birthday**, so a first payment can start right when they turn 18 instead of after weeks of processing.
- **A waiver when a spouse can't file taxes.** If a recipient's spouse or common-law partner cannot file an income tax return because of non-residency, forced separation, or family violence (as defined in the Divorce Act), Service Canada can now calculate the CDB as if the recipient were single.
- **No interest during an appeal.** If Service Canada is reviewing a disputed overpayment through reconsideration, appeal, or judicial review, interest no longer accrues on the disputed amount while that process is underway.
- **Clawback protection made explicit.** Earlier amendments to the Income Tax Act already excluded CDB payments from counting as income for other federal benefits; the CDB Regulations' own definition of "adjusted income" was updated to match, closing the gap. This is a federal protection only — Alberta remains the sole province currently reducing a provincial disability benefit (AISH) because a recipient also gets the CDB.

## Sources & disclaimer

The $150 supplement, the five regulatory changes, and their September 1, 2026 effective date are confirmed by Employment and Social Development Canada's [Canada Disability Benefit program page](https://www.canada.ca/en/employment-social-development/programs/disability-benefit.html) and the [Regulations Amending the Canada Disability Benefit Regulations](https://gazette.gc.ca/rp-pr/p2/2026/2026-07-01/html/sor-dors123-eng.html) in the Canada Gazette, Part II. The $204.20 monthly maximum, income thresholds, and working-income exemptions for the 2026–27 benefit year are from Canada.ca's [Canada Disability Benefit amount page](https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html), corroborated by the [Canada Disability Benefit calculator](https://www.canadadisabilitybenefit.ca/calculations). This is general information, not financial, legal, or tax advice — confirm your own eligibility and amount with [Service Canada](https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html).
`,
  },
  {
    id: 'study-18',
    slug: 'wage-growth-slowdown-august-2026',
    title: 'Wage Growth Falls to 2.0% in August 2026 — Slowest Since 2017, and Low-Wage Workers Fell Furthest Behind',
    subtitle:
      "Statistics Canada's August Labour Force Survey shows the sharpest wage slowdown since 2017 and 42,000 lost jobs. We ran the numbers through the CanPay Insights tax engine to see what it costs after tax — and why the lowest-paid quarter of workers took the biggest hit.",
    excerpt:
      "Average hourly wages grew just 2.0% year-over-year in August 2026 — the slowest pace since November 2017 outside the pandemic — as the economy shed 42,000 jobs. Against the most recent 3.0% inflation reading, that is a real wage gap of roughly $700 to $750 a year after tax for the average full-time worker, and the bottom 25% of earners, at $18.66/hour, got the smallest raise of all: just 1.1%.",
    metaTitle: 'Wage Growth Falls to 2.0% in August 2026, Slowest Since 2017',
    metaDescription:
      'Canadian wages rose just 2.0% in August 2026, the slowest since 2017, while 42,000 jobs were lost. See the real, after-tax pay gap by province.',
    keywords: [
      'canada wage growth august 2026',
      'statistics canada labour force survey august 2026',
      'is my raise keeping up with inflation canada',
      'canada jobs report august 2026',
      'real wage growth canada 2026',
      'minimum wage workers inflation canada',
    ],
    category: 'news',
    tags: ['Wage Growth', 'Inflation', 'Jobs Report', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-09-07',
    readTime: 7,
    imageUrl: '/blog/covers/wage-growth-slowdown-august-2026.png',
    directAnswer:
      "Canadian wages grew just 2.0% year-over-year in August 2026 — the slowest pace since November 2017, excluding the pandemic — as the economy shed 42,000 jobs and the unemployment rate held at 6.4%. Against the most recent inflation reading of 3.0% (July 2026, the latest available), that gap works out to roughly $700 to $750 a year in lost after-tax purchasing power for a full-time worker on the national average wage, more than double July's gap. The lowest-paid quarter of workers, earning $18.66 an hour, got the smallest raise of all four wage quartiles: just 1.1%.",
    faq: [
      {
        question: 'How much did Canadian wages grow in August 2026?',
        answer:
          "Average hourly wages rose 2.0% year-over-year in August 2026, to $37.02 (up $0.71), according to Statistics Canada's Labour Force Survey released September 4, 2026. That is down sharply from 2.8% growth in July and 3.3% in June — and it is the slowest pace of wage growth since November 2017, when it was also 2.0%, excluding 2021's pandemic-distorted figures.",
      },
      {
        question: "How does August's wage growth compare to inflation?",
        answer:
          "Statistics Canada's most recent inflation reading, the July 2026 Consumer Price Index, put headline inflation at 3.0% year-over-year; the August CPI is not due until mid-September 2026. If prices kept rising near that 3.0% pace through August, wages growing at only 2.0% would leave a real (inflation-adjusted) gap of roughly one percentage point — about double July's 0.2-point gap — worth roughly $700 to $750 a year in after-tax purchasing power for a full-time worker on the national average wage, depending on province.",
      },
      {
        question: 'What happened to the job market in August 2026?',
        answer:
          'Employment fell by 42,000 (-0.2%), and the unemployment rate held at 6.4%. The employment rate — the share of people 15 and older who are working — slipped 0.1 points to 60.8%. It followed four strong months: employment had risen a cumulative 181,000 from April to July. Public-sector employment fell for a third straight month (-20,000 in August, -78,000 since May), while manufacturing added 22,000 jobs despite ongoing tariff pressure.',
      },
      {
        question: 'Did all workers get the same size raise?',
        answer:
          "No — lower-paid workers got smaller raises. Average hourly wages for the bottom 25% of earners rose just 1.1% year-over-year, to $18.66; the second-lowest quarter grew 1.3%, to $26.61. The top two quarters did better, both growing 2.1%, to $37.99 and $65.15. Run through the CanPay Insights tax engine for a full-time Ontario worker, the bottom quartile's raise was worth about $291 a year after tax — about $658 short of matching 3% inflation — versus a $1,577 after-tax raise for the top quartile.",
      },
      {
        question: 'Did youth employment get hit particularly hard?',
        answer:
          'Yes. Youth employment (ages 15 to 24) fell by 19,000 (-0.7%) in August, and the youth unemployment rate rose 0.3 percentage points to 12.9%, reversing part of a 1.7-point improvement seen between April and July.',
      },
      {
        question: 'Where do these figures come from?',
        answer:
          "Wage and employment figures are from Statistics Canada's Labour Force Survey, August 2026, released September 4, 2026. The 3.0% inflation figure is from Statistics Canada's Consumer Price Index, July 2026 (the most recently available reading as of publication), released August 17, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only.",
      },
    ],
    content: `
## Wage growth just hit a wall

Statistics Canada's [Labour Force Survey for August 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260904/dq260904a-eng.htm), released September 4, 2026, shows the sharpest deceleration in wage growth in years, alongside a surprise drop in employment.

### Key facts

- **Average hourly wages rose just 2.0% year-over-year** in August, to **$37.02** (up $0.71) — down from 2.8% growth in July and 3.3% in June.
- **The slowest pace of wage growth since November 2017** (also 2.0%), excluding 2021's pandemic-distorted numbers, per Statistics Canada's own release.
- **Employment fell by 42,000 (-0.2%)**, and the employment rate slipped 0.1 points to 60.8%. The unemployment rate held at 6.4%.
- **Public-sector jobs fell for a third straight month** — down 20,000 in August and 78,000 (-1.7%) since May.
- **Youth unemployment rose 0.3 points to 12.9%**, as youth employment fell 19,000 (-0.7%).
- **Low-wage workers got the smallest raises.** The bottom 25% of earners saw wages rise just 1.1% (to $18.66/hour); the top 25% grew 2.1% (to $65.15/hour).

### Wage growth by quartile — everyone got a raise, but not the same one

| Wage quartile | Average hourly wage, Aug 2026 | Year-over-year growth |
| --- | --- | --- |
| Bottom 25% | $18.66 | +1.1% |
| Second-lowest 25% | $26.61 | +1.3% |
| Third 25% | $37.99 | +2.1% |
| Top 25% | $65.15 | +2.1% |

The lowest-paid quarter of Canadian workers — earning under roughly $19 an hour — got barely a third of the percentage raise the top quarter did, even as the most recent inflation reading sat at 3.0%. That is the group for whom a slow raise bites hardest: minimum-wage and near-minimum-wage workers spend a larger share of every paycheque on rent, groceries, and other necessities that inflation hits directly.

## What the slowdown costs after tax

Since August's Consumer Price Index will not be released until mid-September 2026, the most recent available inflation reading is July's **3.0%** year-over-year. Using that as a stand-in for August, we ran the national average hourly wage (August 2025: $36.31; August 2026: $37.02) through the CanPay Insights tax engine for a full-time worker (2,080 hours/year) in every province, using 2026 federal and provincial tax rates, CPP/CPP2, and EI throughout, to isolate the wage effect from any tax-rate change.

| Province | Take-home Aug 2025 | Take-home Aug 2026 | Nominal after-tax gain | Needed to match 3.0% inflation | Real (after-inflation) gap |
| --- | --- | --- | --- | --- | --- |
| Nunavut | $59,184 | $60,212 | +$1,028 | $60,960 | -$748 |
| British Columbia | $58,072 | $59,090 | +$1,018 | $59,814 | -$724 |
| Northwest Territories | $58,120 | $59,125 | +$1,005 | $59,864 | -$738 |
| Yukon | $58,010 | $59,010 | +$999 | $59,751 | -$741 |
| Alberta | $57,712 | $58,697 | +$985 | $59,443 | -$746 |
| Ontario | $57,280 | $58,278 | +$997 | $58,999 | -$721 |
| Saskatchewan | $56,143 | $57,093 | +$950 | $57,828 | -$734 |
| New Brunswick | $55,432 | $56,360 | +$929 | $57,095 | -$734 |
| Manitoba | $55,360 | $56,307 | +$946 | $57,021 | -$714 |
| Newfoundland and Labrador | $55,064 | $55,986 | +$922 | $56,716 | -$730 |
| Quebec | $54,285 | $55,185 | +$900 | $55,913 | -$728 |
| Prince Edward Island | $54,633 | $55,524 | +$892 | $56,272 | -$747 |
| Nova Scotia | $53,740 | $54,630 | +$891 | $55,352 | -$721 |

*If August inflation lands near July's 3.0%, the real gap for a full-time worker on the national average wage roughly doubles from July's $288–$365 shortfall to about $714–$748. This is illustrative: it assumes a full year's household budget inflates at the headline CPI rate, which will not match every worker's actual spending, and August's actual CPI print could land above or below 3.0%.*

### The gap by wage level, not just by province

The province table above uses the national average wage across all quartiles. Looking instead at the bottom and top wage quartiles specifically, for a full-time Ontario worker:

| | Bottom 25% ($18.66/hr) | Top 25% ($65.15/hr) |
| --- | --- | --- |
| Take-home, Aug 2025 | $31,637 | $94,544 |
| Take-home, Aug 2026 | $31,928 | $96,121 |
| Nominal after-tax gain | +$291 | +$1,577 |
| Needed to match 3.0% inflation | $32,586 | $97,380 |
| Real (after-inflation) gap | -$658 | -$1,259 |

In raw dollars the top quartile's shortfall looks bigger, but as a share of income it is the opposite: the bottom quartile's $658 gap is about 2% of their annual take-home pay, versus roughly 1.3% for the top quartile — before accounting for the fact that lower earners spend a larger share of every dollar on necessities that are typically hit hardest by inflation.

## Why hiring and raises both cooled

Three threads run through August's report:

1. **A public sector pullback.** Public-sector employment has now fallen for three straight months, down 78,000 (-1.7%) since May — a meaningful drag after months of steady growth.
2. **A pause after a hot stretch.** Employment had climbed a cumulative 181,000 from April through July before August's 42,000 drop, so some slowdown was arguably overdue; several economists characterized the report as confirming a broader Q3 growth slowdown rather than a one-month blip.
3. **Manufacturing bucked the trend.** Despite ongoing tariff pressure, manufacturing added 22,000 jobs in August — a rare bright spot in an otherwise soft report.

## What it means for your own paycheque

The 2.0% figure is a national average across every wage level, industry, and province — it is not any one person's raise. If you got a raise this year, or are negotiating one, run the real numbers through the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what it is actually worth after federal tax, provincial tax, CPP, and EI, or use [compare provinces](/compare-provinces) to see how the same raise lands somewhere else. CPP and EI deduction rates for 2026 are covered in [how much CPP you'll pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you'll pay in 2026](/blog/how-much-ei-will-i-pay-2026). The July 2026 edition of this real-wage series, with that month's province-by-province figures, is available [here](/blog/real-wage-growth-inflation-july-2026).

## Sources & disclaimer

Wage and employment figures, including the wage-quartile breakdown and the "slowest since November 2017" comparison, are from Statistics Canada's [Labour Force Survey, August 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260904/dq260904a-eng.htm), released September 4, 2026. The 3.0% inflation figure is from Statistics Canada's [Consumer Price Index, July 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260817/dq260817a-eng.htm), released August 17, 2026 — the most recent CPI reading available as of publication, since the August 2026 CPI is not due until mid-September. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-19',
    slug: 'nunavut-nwt-minimum-wage-september-2026',
    title: "Nunavut's Minimum Wage Hits $20.17 — First in Canada Above $20, Effective September 1, 2026",
    subtitle:
      'Nunavut and the Northwest Territories both raised their minimum wage on September 1, 2026. We ran the new rates through the CanPay Insights tax engine to see what they are actually worth after tax.',
    excerpt:
      "Nunavut's minimum wage rose to $20.17 an hour on September 1, 2026 — the first minimum wage in Canada to cross $20, and now more than $2 above the federal minimum wage. The Northwest Territories raised its own rate to $17.20 the same day. After federal tax, territorial tax, CPP, and EI, a full-time Nunavut worker gains about $662 a year; a full-time NWT worker gains about $385.",
    metaTitle: "Nunavut's Minimum Wage Hits $20.17, First in Canada",
    metaDescription:
      "Nunavut's minimum wage rose to $20.17/hr on Sept 1, 2026, first in Canada above $20. NWT rose to $17.20. See the after-tax gain from the CanPay tax engine.",
    keywords: [
      'nunavut minimum wage 2026',
      'nunavut minimum wage $20.17',
      'northwest territories minimum wage 2026',
      'highest minimum wage in canada',
      'nwt minimum wage september 2026',
      'nunavut take home pay 2026',
    ],
    category: 'news',
    tags: ['Nunavut', 'Northwest Territories', 'Minimum Wage', '2026'],
    publishedAt: '2026-09-10',
    readTime: 6,
    imageUrl: '/blog/covers/nunavut-nwt-minimum-wage-september-2026.png',
    directAnswer:
      "Nunavut's minimum wage rose from $19.75 to $20.17 an hour on September 1, 2026 — the first minimum wage in Canada to pass $20, and now more than $2.00 above the federal minimum wage of $18.15. The Northwest Territories raised its own minimum wage the same day, from $16.95 to $17.20 an hour. Run through the CanPay Insights tax engine, a full-time (2,080 hours/year) Nunavut minimum-wage worker gains about $662 a year in take-home pay from the raise, and a full-time NWT worker gains about $385.",
    faq: [
      {
        question: "What is Nunavut's new minimum wage as of September 2026?",
        answer:
          "$20.17 an hour, up from $19.75, effective September 1, 2026 — a 42-cent increase of about 2.1%. It is set under Nunavut's annual indexation formula, which factors in the change in the Consumer Price Index for Iqaluit and Nunavut's average hourly wage over the previous year, and it makes Nunavut the first jurisdiction in Canada to pass $20 an hour in minimum wage.",
      },
      {
        question: "What is the Northwest Territories' new minimum wage?",
        answer:
          "$17.20 an hour, up from $16.95, also effective September 1, 2026 — a 25-cent increase of about 1.5%. The GNWT has used the same CPI-and-average-hourly-wage indexation formula for four consecutive years running.",
      },
      {
        question: 'Is Nunavut now the highest minimum wage in Canada?',
        answer:
          "Yes, by a wide margin. Nunavut's $20.17 is $1.66 above Yukon's $18.51 (the second-highest in Canada) and $1.92 above British Columbia's $18.25. It is also the first provincial or territorial minimum wage anywhere in Canada to cross the $20 mark.",
      },
      {
        question: 'How much extra take-home pay does the raise actually mean?',
        answer:
          "Run through the CanPay Insights tax engine for a full-time worker (2,080 hours/year, single, basic personal amounts only): a Nunavut minimum-wage worker's take-home pay rises from about $34,603 to $35,265 a year — a gain of roughly $662, or about $25 more per biweekly paycheque. An NWT minimum-wage worker's take-home pay rises from about $29,853 to $30,238 — a gain of roughly $385 a year, or about $15 more per paycheque.",
      },
      {
        question: 'How are Nunavut and NWT minimum wages set?',
        answer:
          "Both territories use an annual formula rather than a one-off political decision: Nunavut combines the change in the Consumer Price Index for Iqaluit and Nunavut with the change in the territory's average hourly wage; the Northwest Territories does the same with its own CPI and average hourly wage figures. Both reviews land on September 1 each year.",
      },
      {
        question: 'Did other provinces raise their minimum wage this fall too?',
        answer:
          "Yes — five provinces raised minimum wage on October 1, 2026: [Ontario, Nova Scotia, Prince Edward Island, and Manitoba](/blog/minimum-wage-increases-october-2026), plus [Saskatchewan](/blog/saskatchewan-minimum-wage-october-2026). Combined with Nunavut and NWT's September 1 increases, seven of Canada's 13 provinces and territories raised their minimum wage within a single six-week window this fall.",
      },
    ],
    content: `
## Canada's first $20-an-hour minimum wage

Nunavut's general minimum wage rose from **$19.75 to $20.17 an hour on September 1, 2026** — a 42-cent increase (about 2.1%) that makes it the first minimum wage anywhere in Canada to pass $20. The [Government of Nunavut announced the new rate on June 30, 2026](https://www.gov.nu.ca/en/newsroom/nunavuts-minimum-wage-increases-september-1-2017-hour-2026-06-30), calculated under the territory's annual formula, which combines the change in the Consumer Price Index for Iqaluit and Nunavut with the change in the territory's average hourly wage over the previous year.

The Northwest Territories raised its own minimum wage the same day, from **$16.95 to $17.20 an hour** — a 25-cent increase (about 1.5%), confirmed by the [Government of the Northwest Territories](https://www.gov.nt.ca/en/newsroom/nwt-minimum-wage-set-increase-sept-1-2026) and reported by [CBC News](https://www.cbc.ca/news/canada/north/n-w-t-minimum-wage-to-increase-by-25-cents-on-sept-1-9.7293281). It is the fourth consecutive year the GNWT has used its current CPI-and-average-hourly-wage formula.

We ran both new rates through the CanPay Insights tax engine (2026 federal and territorial brackets, CPP, and EI) to see exactly what they are worth after tax.

### The rates, in one table

| | Old rate | New rate (Sept 1, 2026) | Change | Formula basis |
| --- | --- | --- | --- | --- |
| Nunavut | $19.75/hr | **$20.17/hr** | +$0.42 (+2.1%) | Iqaluit/Nunavut CPI + average hourly wage |
| Northwest Territories | $16.95/hr | **$17.20/hr** | +$0.25 (+1.5%) | NWT CPI + average hourly wage |

### What it's actually worth after tax

Full-time hours (40/week, 2,080/year), 2026 federal and territorial tax rates, CPP, EI, and basic personal amounts only:

| Territory | Rate | Gross pay/year | Take-home pay/year | Take-home/month | Extra vs. old rate |
| --- | --- | --- | --- | --- | --- |
| Nunavut | $19.75/hr (old) | $41,080 | $34,603 | $2,884 | — |
| Nunavut | **$20.17/hr (new)** | **$41,954** | **$35,265** | **$2,939** | **+$662/yr** |
| NWT | $16.95/hr (old) | $35,256 | $29,853 | $2,488 | — |
| NWT | **$17.20/hr (new)** | **$35,776** | **$30,238** | **$2,520** | **+$385/yr** |

*Calculated by CanPay Insights using the 2026 tax engine for a single worker with no other income or credits, paid biweekly (26 pay periods).*

A minimum-wage worker keeps roughly 76 cents of every extra dollar in Nunavut ($662 of the $874 gross raise) and about 74 cents on the dollar in NWT ($385 of the $520 gross raise) — the rest goes to federal tax, territorial tax, CPP, and EI.

### Where Nunavut and NWT now rank nationally

Nunavut was already Canada's highest minimum wage before this increase; it now pulls further ahead. NWT's raise doesn't change its rank, but it widens the gap behind it:

| Rank | Province/territory | Minimum wage | Take-home/year |
| --- | --- | --- | --- |
| 1 | Nunavut | **$20.17** | $35,265 |
| 2 | Yukon | $18.51 | $32,152 |
| 3 | British Columbia | $18.25 | $31,889 |
| 4 | Ontario | $17.95 | $30,911 |
| 5 | Northwest Territories | **$17.20** | $30,238 |

*Yukon and BC's rates are unchanged as of this writing. Ontario rose to $17.95 on October 1, 2026. For the full 13-jurisdiction ranking, see our [minimum wage take-home pay study](/blog/minimum-wage-take-home-pay-canada-2026).*

Nunavut's $20.17 is now $1.66 above Yukon's $18.51 (the next-highest in Canada), $1.92 above BC's $18.25, and more than $2.00 above the federal minimum wage of $18.15 that applies to federally regulated employers. NWT, at $17.20, takes home $30,238 a year — within $673 of Ontario's $30,911 at $17.95 an hour, despite a wage rate 75 cents lower — a reminder that low territorial income tax, not just the hourly rate, drives take-home pay in the North.

### A busy fall for minimum wage across Canada

Nunavut and NWT's September 1 increases were the first of several this fall. Five more provinces raised their minimum wage on October 1, 2026: [Ontario, Nova Scotia, Prince Edward Island, and Manitoba](/blog/minimum-wage-increases-october-2026), plus [Saskatchewan](/blog/saskatchewan-minimum-wage-october-2026). Between September 1 and October 1, seven of Canada's 13 provinces and territories raised their minimum wage.

### See your own numbers

These figures assume a single worker with no other income or credits. Check your own paycheque with the free [Nunavut paycheck calculator](/nunavut-paycheck-calculator) or [Northwest Territories paycheck calculator](/northwest-territories-paycheck-calculator), read the [Nunavut take-home pay guide](/blog/nunavut-take-home-pay-guide-2026) or [Northwest Territories take-home pay guide](/blog/northwest-territories-take-home-pay-guide-2026), or compare either territory against every other province with [compare provinces](/compare-provinces).

## Sources & disclaimer

Rate and effective-date figures are based on the [Government of Nunavut's June 30, 2026 announcement](https://www.gov.nu.ca/en/newsroom/nunavuts-minimum-wage-increases-september-1-2017-hour-2026-06-30) and the [Government of the Northwest Territories' announcement](https://www.gov.nt.ca/en/newsroom/nwt-minimum-wage-set-increase-sept-1-2026), cross-checked against [CBC News](https://www.cbc.ca/news/canada/north/n-w-t-minimum-wage-to-increase-by-25-cents-on-sept-1-9.7293281) and Bloomberg Tax coverage of both increases. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and territorial tax rates, full-time hours (2,080/year), a single worker, and basic personal amounts only — real paycheques vary with credits, benefits, and actual hours worked. This is general information, not tax advice.
`,
  },
  {
    id: 'study-20',
    slug: 'ontario-trillium-benefit-2026',
    title: 'Ontario Trillium Benefit Hits $378, $1,307 in 2026-27',
    subtitle:
      'The Ontario Sales Tax Credit, Ontario Energy and Property Tax Credit, and Northern Ontario Energy Credit all rose about 1.9% for the July 2026–June 2027 benefit year. Here is what actually landed with the September 10 payment.',
    excerpt:
      "The Ontario Trillium Benefit's three components all rose for the 2026-27 benefit year: the Ontario Sales Tax Credit maxes out at $378 per person (up from $371), the Ontario Energy and Property Tax Credit at $1,307 for adults under 65 (up from $1,283), and the Northern Ontario Energy Credit at $189 for singles (up from $185). The September 10, 2026 payment was the third of twelve under the new rates.",
    metaTitle: 'Ontario Trillium Benefit Hits $378, $1,307 in 2026-27',
    metaDescription:
      'Ontario Trillium Benefit maximums rise to $378 (OSTC), $1,307 (OEPTC) and $189 (NOEC) for 2026-27. See phase-out thresholds and payment dates.',
    keywords: [
      'ontario trillium benefit 2026',
      'ontario trillium benefit amount',
      'ontario sales tax credit 2026',
      'ontario energy and property tax credit 2026',
      'ontario trillium benefit payment dates',
      'northern ontario energy credit 2026',
    ],
    category: 'news',
    tags: ['Ontario', 'CRA', 'Government Benefits', '2026', 'Payment Dates'],
    publishedAt: '2026-09-14',
    readTime: 7,
    imageUrl: '/blog/covers/ontario-trillium-benefit-2026.png',
    directAnswer:
      'For the July 2026 to June 2027 benefit year (based on your 2025 tax return), the Ontario Trillium Benefit\'s three credits all rose about 1.9%: the Ontario Sales Tax Credit (OSTC) now maxes out at $378 per adult and per child (up from $371), the Ontario Energy and Property Tax Credit (OEPTC) at $1,307 a year for those 18-64 and $1,488 for seniors 65+ (up from $1,283 and $1,461), and the Northern Ontario Energy Credit (NOEC) at $189 for a single person with no children and $290 for a couple or single parent (up from $185 and $285). The CRA pays the combined total on the 10th of each month; the September 10, 2026 deposit was the third of twelve payments under the new rates, and most recipients see the same amount they got in July and August unless their eligibility changed.',
    faq: [
      {
        question: 'How much is the Ontario Trillium Benefit in 2026?',
        answer:
          'It depends on your income, age, rent or property tax paid, family size, and whether you live in Northern Ontario, because the OTB is really three credits added together. For the July 2026-June 2027 benefit year, the maximums are $378 per adult and per child (Ontario Sales Tax Credit), up to $1,307 a year for the Ontario Energy and Property Tax Credit if you are 18-64 ($1,488 if you are 65 or older), and, in Northern Ontario only, up to $189 (single, no children) or $290 (couple or single parent) for the Northern Ontario Energy Credit. A childless single renter in Southern Ontario who qualifies for the full OSTC and OEPTC could get up to $1,685 a year, or about $140 a month.',
      },
      {
        question: 'When is the Ontario Trillium Benefit paid in 2026?',
        answer:
          'Monthly, on the 10th of each month (or the closest business day) from July 2026 to June 2027, based on your 2025 income tax return. The September payment landed September 10, 2026 — the third of twelve payments for this benefit year. If your total annual entitlement is $500 or less, the CRA pays it all at once in July instead of spreading it over 12 months.',
      },
      {
        question: 'Why did my Ontario Trillium Benefit go up this year?',
        answer:
          "All three OTB components are indexed for inflation each July. For the 2026-27 benefit year the maximums rose about 1.9% across the board: the Ontario Sales Tax Credit went from $371 to $378, the Ontario Energy and Property Tax Credit from $1,283 to $1,307 (non-seniors) and $1,461 to $1,488 (seniors), and the Northern Ontario Energy Credit from $185 to $189 (single) and $285 to $290 (couples/single parents). If your income and living costs didn't change much, your payment likely rose by a similar percentage.",
      },
      {
        question: 'At what income does the Ontario Trillium Benefit stop?',
        answer:
          'The Ontario Energy and Property Tax Credit is reduced by 2% of adjusted family net income above $29,047 (single, no children) or $36,309 (single parents and couples); the Ontario Sales Tax Credit is reduced by 4% of income above those same thresholds. For a childless single person claiming only the $1,685 combined OSTC and OEPTC maximum, the two credits are fully phased out (reduced to zero) at an adjusted net income of roughly $57,100. Families with children, higher rent, or higher property tax bills can qualify at higher incomes because their maximum entitlement is larger to begin with.',
      },
      {
        question: 'Do I need to apply for the Ontario Trillium Benefit?',
        answer:
          'No separate application — you claim it by completing the ON-BEN form with your annual income tax return. The CRA then calculates your OSTC, OEPTC, and (if you live in Northern Ontario) NOEC automatically from your reported income, rent or property tax paid, age, and family size, and combines them into one monthly OTB deposit.',
      },
      {
        question: 'How does the Ontario Trillium Benefit relate to my paycheque?',
        answer:
          "The OTB is not payroll income — it doesn't appear on a pay stub and isn't affected by your employer's deductions. But because eligibility phases out based on your adjusted family net income, a raise or new job can gradually reduce it even as your take-home pay from work rises. If you're comparing a raise against a possible OTB reduction, it helps to check your net pay from work separately with the free [CanPay Insights salary calculator](/salary-after-tax-canada) or [Ontario paycheck calculator](/ontario-paycheck-calculator), since the OTB's income test uses net income from your tax return, not your after-tax paycheque.",
      },
    ],
    content: `
## Three credits, one deposit, all up about 1.9%

The Ontario Trillium Benefit (OTB) — the combined monthly payment that folds together the Ontario Sales Tax Credit (OSTC), the Ontario Energy and Property Tax Credit (OEPTC), and, for Northern Ontario residents, the Northern Ontario Energy Credit (NOEC) — increased across all three components for the **July 2026 to June 2027 benefit year**, based on 2025 tax returns. The **September 10, 2026** deposit was the third payment issued under the new, higher maximums, following the first payment on July 10.

We pulled the exact caps from the Canada Revenue Agency's own [OTB calculation sheets](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets.html) to see exactly what changed.

### The new maximums, in one table

| Credit | 2025-26 maximum | 2026-27 maximum | Change |
| --- | --- | --- | --- |
| Ontario Sales Tax Credit (OSTC), per adult/child | $371 | **$378** | +$7 (+1.9%) |
| Ontario Energy and Property Tax Credit (OEPTC), age 18-64 | $1,283 | **$1,307** | +$24 (+1.9%) |
| Ontario Energy and Property Tax Credit (OEPTC), age 65+ | $1,461 | **$1,488** | +$27 (+1.8%) |
| Northern Ontario Energy Credit (NOEC), single, no children | $185 | **$189** | +$4 (+2.2%) |
| Northern Ontario Energy Credit (NOEC), couple/single parent | $285 | **$290** | +$5 (+1.8%) |

*Figures for the OEPTC and NOEC are from the CRA's official 2026 calculation sheets; OSTC and prior-year figures corroborated against multiple independent tax-benefit trackers.*

### What that adds up to for a real household

The OTB pays out the sum of whichever credits you qualify for. Assuming you claim the full maximum of each (income and housing costs below the phase-out point):

| Household | OSTC | OEPTC | NOEC (Northern only) | Max annual OTB | Max monthly |
| --- | --- | --- | --- | --- | --- |
| Single, no children, Southern Ontario | $378 | $1,307 | — | **$1,685** | $140 |
| Single senior (65+), Southern Ontario | $378 | $1,488 | — | **$1,866** | $156 |
| Single, no children, Northern Ontario | $378 | $1,307 | $189 | **$1,874** | $156 |
| Family of 4 (2 adults, 2 kids), Southern Ontario | $1,512 | $1,307 | — | **$2,819** | $235 |
| Family of 4 (2 adults, 2 kids), Northern Ontario | $1,512 | $1,307 | $290 | **$3,109** | $259 |

The OSTC pays a flat $378 for every adult and every child in the household, which is why it scales directly with family size; the OEPTC and NOEC are capped per household regardless of how many people live there.

### The income test: where it phases out

None of this is a flat payment — all three credits shrink as income rises. Using the CRA's official calculation sheets:

- **OEPTC** is reduced by **2%** of adjusted family net income above **$29,047** (single, no children) or **$36,309** (single parents and couples, with or without children).
- **OSTC** is reduced by **4%** of adjusted family net income above those same thresholds.

For a childless single person claiming only the OSTC and OEPTC (combined maximum $1,685, combined reduction rate 6% since both credits share the $29,047 threshold), the benefit is fully phased out around **$57,100** in adjusted net income. Higher-income families phase out at a higher dollar figure because their starting entitlement — more people, more rent or property tax — is larger to begin with.

### Payment schedule for the rest of the 2026-27 benefit year

The CRA pays the combined OTB on the 10th of each month (or the nearest business day) for twelve months, from July 2026 through June 2027:

| Payment | Date |
| --- | --- |
| 1st | July 10, 2026 |
| 2nd | August 10, 2026 |
| 3rd | **September 10, 2026** |
| 4th | October 2026 |
| 5th | November 2026 |
| 6th | December 2026 |
| ... | continues monthly through June 2027 |

If your total annual entitlement works out to **$500 or less**, the CRA pays the whole year's amount as one lump sum in July rather than spreading it over 12 months. You can also elect on your tax return to receive your entire annual entitlement as a single payment the following June instead of monthly instalments.

### How this fits alongside your paycheque

The OTB isn't payroll income — it never touches a pay stub, and it isn't taxed or affected by your employer's CPP, EI, or income tax withholding. But because it phases out with income, a raise at work can shrink your OTB even as your take-home pay grows, and the two numbers don't move at the same rate. If you're weighing a raise, more hours, or a new job against how it affects benefits like the OTB, keep the calculations separate: check what a raise actually nets you after tax with the free [CanPay Insights salary calculator](/salary-after-tax-canada) or the [Ontario paycheck calculator](/ontario-paycheck-calculator), and use your adjusted net income from your tax return — not your after-tax pay — for any benefit's income test.

For other federal benefits also paying out or changing this fall, see our coverage of the [Canada Child Benefit increase](/blog/canada-child-benefit-increase-2026), the [Canada Workers Benefit](/blog/canada-workers-benefit-payments-2026), and the [Canada Groceries and Essentials Benefit](/blog/canada-groceries-essentials-benefit-2026). For Ontario's tax brackets and take-home pay more broadly, see the [Ontario](/ontario-paycheck-calculator) page.

## Sources & disclaimer

2026-27 OEPTC and NOEC maximums, income thresholds, and phase-out rates are taken directly from the Canada Revenue Agency's official [2026 Ontario Energy and Property Tax Credit calculation sheets](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets.html) (single, no children; single with sole care of a child; and single seniors versions) and the [2026 Northern Ontario Energy Credit calculation sheets](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/2026-northern-ontario-energy-credit-noec-calculation-sheets.html). The $378 OSTC maximum is confirmed on the CRA's [Ontario Trillium Benefit](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-trillium-benefit-questions-answers.html) program pages; 2025-26 prior-year figures ($371, $1,283, $1,461, $185, $285) are corroborated across independent tax-benefit trackers and are internally consistent with the confirmed 2026-27 indexation rate of roughly 1.9%. Combined household totals and phase-out breakeven points are CanPay Insights' own calculations from these official maximums and thresholds. This is general information, not tax advice — confirm your own entitlement with the CRA's [Ontario Trillium Benefit](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-trillium-benefit-questions-answers.html) page or a tax professional.
`,
  },
  {
    id: 'study-21',
    slug: 'alberta-energy-rebate-2026',
    title: "Alberta's $100 Energy Rebate: Apply by September 30, 2026 or Miss Out",
    subtitle:
      'A one-time, tax-free $100 payment — $200 for a married or common-law couple — is available to about 3.4 million Albertans, but you have to apply for it yourself unless you already get certain provincial benefits. The window closes September 30, 2026.',
    excerpt:
      "Alberta's one-time Energy Rebate pays $100 per eligible adult (up to $200 for a couple) to residents 18+ who filed a 2025 tax return and have household income of $225,000 or less. Applications close September 30, 2026. Because the rebate is non-taxable, we ran it through the CanPay Insights tax engine: at most Alberta income levels, it takes a $139 to $156 pre-tax raise to net the same $100 after federal tax, provincial tax, CPP, and EI.",
    metaTitle: "Alberta's $100 Rebate Deadline: September 30, 2026",
    metaDescription:
      "Alberta's $100 Energy Rebate ($200 per couple) closes September 30, 2026. See eligibility, automatic enrollment, and what $100 tax-free is worth after tax.",
    keywords: [
      'alberta energy rebate 2026',
      'alberta $100 rebate',
      'alberta energy rebate deadline',
      'alberta energy rebate eligibility',
      'alberta affordability payment 2026',
      'alberta energy rebate how to apply',
    ],
    category: 'news',
    tags: ['Alberta', 'Government Benefits', '2026', 'Payment Dates'],
    publishedAt: '2026-09-17',
    readTime: 7,
    imageUrl: '/blog/covers/alberta-energy-rebate-2026.png',
    directAnswer:
      "The Alberta Energy Rebate pays $100 to each eligible adult — up to $200 for a married or common-law couple who both qualify — and applications close September 30, 2026. To qualify you must be 18 or older as of July 1, 2026, an Alberta resident, have filed a 2025 tax return, and have total household income of $225,000 or less. Most people have to apply themselves at alberta.ca/alberta-energy-rebate; only Albertans already receiving the Alberta Seniors Benefit, AISH/ADAP, or Income Support are automatically enrolled. Payments arrive by e-transfer within 14 days of applying and are non-taxable. Because it isn't taxed, the CanPay Insights tax engine shows the $100 is worth more than a $100 raise would be — at most Alberta income levels it would take a $139 to $156 pre-tax raise to net the same amount after payroll deductions.",
    faq: [
      {
        question: 'How much is the Alberta Energy Rebate and who qualifies?',
        answer:
          "It pays $100 per eligible adult. A married or common-law couple where both partners qualify gets $200 combined, since each applies separately. To qualify you must be 18 or older as of July 1, 2026, an Alberta resident, have filed a 2025 income tax return, and have total household income of $225,000 or less (the combined income of you and your spouse or common-law partner, if applicable). The province estimates about 3.4 million Albertans are eligible.",
      },
      {
        question: 'When is the deadline to apply for the Alberta Energy Rebate?',
        answer:
          'September 30, 2026. Applications opened July 1, 2026 through the online portal at alberta.ca/alberta-energy-rebate. There is no indication the province will extend the window or reopen it after that date, so anyone who has not yet applied and is not automatically enrolled should not wait.',
      },
      {
        question: 'Do I need to apply, or is it automatic?',
        answer:
          "Most eligible Albertans need to apply themselves through the online portal, using a verified Alberta.ca account, your Social Insurance Number, and (if applicable) your spouse or common-law partner's SIN, date of birth, and legal name as reported on your 2025 tax return. Only Albertans already receiving the Alberta Seniors Benefit, Assured Income for the Severely Handicapped (AISH) or the Alberta Disability Assistance Program (ADAP), or Income Support are automatically enrolled with no application required. New clients who join those programs after July 1, 2026 still need to apply.",
      },
      {
        question: 'Is the $100 rebate taxable, and does it affect other benefits?',
        answer:
          "No. The Alberta government says the rebate is non-taxable and will not affect your eligibility for, or the amount of, other government benefits. You do not report it on your tax return, and it does not appear as income for programs like the Canada Child Benefit, GST/HST credit (now the Canada Groceries and Essentials Benefit), or Old Age Security.",
      },
      {
        question: "What is the Alberta Energy Rebate replacing, and how much does it cost the province?",
        answer:
          "It replaces a planned Fuel Tax Relief Program that would have taken effect July 1, 2026; the province says the flat $100 payment provides about 50% more savings per person than three months of fuel tax relief would have, while letting people spend it on whatever they choose — groceries, rent, or fuel. Alberta's government has put the total cost of the program at roughly $350 million.",
      },
      {
        question: 'How does a $100 tax-free rebate compare to $100 of extra pay?',
        answer:
          "It's worth more, because none of it is lost to tax, CPP, or EI. Running the numbers through the CanPay Insights tax engine for a single Alberta worker in 2026, it would take a pre-tax raise of roughly $139 (at $40,000 salary) to $156 (at $150,000 salary) to net an extra $100 in take-home pay after payroll deductions — the rebate skips that entirely. For a full-time worker on Alberta's $15.00 minimum wage, whose net pay works out to about $12.98 an hour, $100 is worth roughly 7.7 hours of after-tax minimum-wage earnings.",
      },
    ],
    content: `
## A flat $100, but you have to ask for it — and the window is closing

Alberta's one-time **Energy Rebate** pays **$100 to each eligible adult**, delivered by e-transfer, with applications closing **September 30, 2026**. Unlike most of the benefits we cover, this one is not automatic for the vast majority of recipients — you have to apply through an online portal, and roughly 3.4 million eligible Albertans have had since July 1 to do it. With two weeks left, we pulled the exact terms from the Government of Alberta's own [program fact sheet](https://www.alberta.ca/alberta-energy-rebate) to make sure nothing is missed before the deadline.

### The basics

| | Detail |
| --- | --- |
| Amount | **$100** per eligible adult (**$200** for a married/common-law couple who both qualify) |
| Application window | July 1, 2026 – **September 30, 2026** |
| Age requirement | 18 or older as of July 1, 2026 |
| Residency | Alberta resident |
| Tax filing | Must have filed a 2025 income tax return |
| Household income limit | $225,000 or less (combined, if you have a spouse or common-law partner) |
| Payment method | E-transfer, within 14 days of applying |
| Taxable? | No — non-taxable and does not affect other benefits |
| Estimated reach | About 3.4 million Albertans, ~$350 million total |

A "household," for this program, is a single adult or a married/common-law couple — not everyone living at the same address. Roommates, adult children over 18, and other adult family members in the same home all count as separate households and must each apply on their own.

### Who gets it automatically, and who has to act

Most eligible Albertans are **not** enrolled automatically. You need to log into a verified Alberta.ca account, provide your Social Insurance Number (and your spouse's, if applicable), and submit an application at [alberta.ca/alberta-energy-rebate](https://www.alberta.ca/alberta-energy-rebate).

The exceptions — enrolled automatically, no application needed — are Albertans already receiving:

- The **Alberta Seniors Benefit**
- **Assured Income for the Severely Handicapped (AISH)**, including clients transitioned to the **Alberta Disability Assistance Program (ADAP)**
- **Income Support**

Anyone who joined one of those three programs after July 1, 2026 still needs to apply through the portal.

### Why this program exists

The rebate replaces a **Fuel Tax Relief Program** that had been scheduled to start July 1, 2026. The province says the flat $100 payment works out to about **50% more savings per person** than three months of fuel tax relief would have delivered, while giving households the flexibility to spend it on groceries, rent, or utilities rather than only fuel. It was announced in June 2026, alongside a provincial budget projecting a $9.4 billion deficit for 2026-27 — a notably smaller program than past Alberta rebate schemes like the "Ralph Bucks" payments, which cost about $1.4 billion during a surplus year.

## What $100, tax-free, is actually worth

The rebate's biggest practical advantage over a raise at work is that it skips payroll deductions entirely. To see exactly what that means, we ran the CanPay Insights tax engine for a single full-time worker in Alberta at several salary levels, using 2026 federal and provincial tax brackets, CPP/CPP2, and EI, and solved for the pre-tax raise it would take to net the same $100 after deductions:

| Alberta salary | Approx. net pay | Pre-tax raise needed to net $100 | Marginal deduction rate |
| --- | --- | --- | --- |
| $40,000 | $33,332 | **$138.72** | 27.9% |
| $60,000 | $47,691 | **$152.32** | 34.3% |
| $80,000 | $60,698 | **$149.88** | 33.3% |
| $100,000 | $74,459 | **$143.88** | 30.5% |
| $150,000 | $107,458 | **$156.25** | 36.0% |

At every income level shown, it takes a raise of roughly **$139 to $156** before tax to put an extra $100 in your pocket — the $100 rebate arrives with none of that friction. For a full-time worker earning Alberta's $15.00 minimum wage, whose take-home pay works out to about $26,989 a year (about $12.98 an hour after tax), the $100 rebate is worth roughly **7.7 hours** of after-tax minimum-wage work.

*Figures assume a single filer with no other income, credits, or deductions beyond the basic personal amount; your own marginal rate will vary with your actual income, credits, and pay frequency.*

### How to apply before the deadline

1. Log into (or create) a **verified Alberta.ca account**.
2. Make sure the mailing address on your Alberta driver's licence or ID matches your Alberta.ca account.
3. Go to [alberta.ca/alberta-energy-rebate](https://www.alberta.ca/alberta-energy-rebate) and provide your SIN (and your spouse or common-law partner's SIN, date of birth, and legal name, if applicable, as reported on your 2025 return).
4. Set up e-transfer as your payment method.
5. Submit — you cannot edit the application after submitting, and the province says to allow up to 14 days for review.

Albertans without reliable computer access can get help at an Alberta Supports centre, or call the rebate line at 780-401-4014 (toll-free 1-844-401-4014).

### This is a rebate, not a raise

The Alberta Energy Rebate doesn't touch payroll — it won't show up on a pay stub, and it isn't affected by your employer's CPP, EI, or income tax withholding. If you're trying to figure out what an actual raise, bonus, or new job offer is worth after tax in Alberta, that's a separate calculation: use the free [CanPay Insights salary calculator](/salary-after-tax-canada) or the [Alberta paycheck calculator](/alberta-paycheck-calculator), or see the [Alberta take-home pay guide](/blog/alberta-take-home-pay-guide-2026) for the province's full 2026 tax picture. For how Alberta's take-home pay compares to other provinces, see [compare provinces](/compare-provinces).

## Sources & disclaimer

Program terms — the $100/$200 payment amounts, eligibility criteria, application window, automatic-enrollment groups, and payment timing — are taken directly from the Government of Alberta's official [Alberta Energy Rebate](https://www.alberta.ca/alberta-energy-rebate) page and its published [program fact sheet](https://www.alberta.ca/system/files/tbf-alberta-energy-rebate-factsheet.pdf) (Treasury Board and Finance, July 1, 2026). The 3.4 million eligible Albertans and roughly $350 million total program cost are corroborated by contemporaneous CBC News and Global News reporting citing Alberta's government. Take-home pay and "raise needed to net $100" figures are CanPay Insights' own calculations, run through our tax engine using 2026 federal and provincial tax brackets, CPP/CPP2, and EI for a single full-time worker with basic personal amounts only — real paycheques vary with credits, benefits, and actual pay frequency. This is general information, not tax or financial advice; confirm your own eligibility at [alberta.ca/alberta-energy-rebate](https://www.alberta.ca/alberta-energy-rebate).
`,
  },
  {
    id: 'study-22',
    slug: 'nova-scotia-overtime-44-hours-2027',
    title: "Nova Scotia's Overtime Threshold Drops to 44 Hours: What the Extra Hours Are Worth",
    subtitle:
      'Bill 256, tabled September 8, 2026, cuts the weekly overtime threshold from 48 hours to 44, extends overtime to voluntary extra hours, and bans employers from keeping tips — changes that take effect April 1, 2027.',
    excerpt:
      "Nova Scotia has tabled Bill 256, cutting the overtime threshold from 48 hours a week to 44 and giving legal protection to tips for the first time. The overtime and tips changes take effect April 1, 2027. We ran the math: a worker earning the province's $17.00 minimum wage who regularly works 48-hour weeks would earn about $1,768 more a year once those four hours switch from straight time to time-and-a-half.",
    metaTitle: "NS Overtime Threshold Falls to 44 Hours in 2027",
    metaDescription:
      "Nova Scotia's Bill 256 cuts the overtime threshold from 48 to 44 hours a week, effective April 1, 2027, and protects tips. See what the extra hours are worth in real dollars.",
    keywords: [
      'nova scotia overtime threshold',
      'nova scotia overtime 44 hours',
      'bill 256 nova scotia',
      'nova scotia labour standards code 2026',
      'nova scotia overtime pay 2027',
      'nova scotia tips law',
    ],
    category: 'news',
    tags: ['Nova Scotia', 'Overtime', 'Labour Law', '2026'],
    publishedAt: '2026-09-27',
    readTime: 6,
    imageUrl: '/blog/covers/nova-scotia-overtime-44-hours-2027.png',
    directAnswer:
      "Nova Scotia's Bill 256, tabled September 8, 2026, lowers the weekly overtime threshold from 48 hours to 44 hours, extends overtime eligibility to extra hours worked voluntarily (not just when required by an employer), and bans employers from keeping workers' tips and gratuities. The overtime and tips provisions take effect April 1, 2027; wage-recovery measures follow once regulations are developed. Construction and agriculture workers are excluded. For a worker earning Nova Scotia's $17.00 minimum wage (effective October 1, 2026) who regularly works 48 hours a week, the change is worth about $34 more a week, or roughly $1,768 more a year, once hours 45 through 48 switch from straight time to time-and-a-half.",
    faq: [
      {
        question: "What is Nova Scotia's Bill 256?",
        answer:
          "Bill 256 is a set of amendments to Nova Scotia's Labour Standards Code, tabled in the provincial legislature on September 8, 2026. It lowers the weekly overtime threshold from 48 hours to 44 hours, extends overtime pay to extra hours an employee works voluntarily (previously overtime applied only when an employer required the extra hours), bans employers from keeping any part of a worker's tips or gratuities, and gives the province new tools to help recover unpaid wages from employers. The bill cleared the Legislature's Public Bills Committee on September 14, 2026; as of September 27 we had found no record of royal assent.",
      },
      {
        question: "When do Nova Scotia's new overtime rules take effect?",
        answer:
          "The overtime-threshold and tips provisions take effect April 1, 2027. The wage-recovery measures will come into force later, after the province consults stakeholders and develops the supporting regulations — no date has been set for that part.",
      },
      {
        question: "How much more will a Nova Scotia worker earn under the new 44-hour threshold?",
        answer:
          "It depends on the hourly wage and how many hours are worked. At Nova Scotia's $17.00 minimum wage (effective October 1, 2026), a worker who works a steady 48-hour week currently earns $816.00 with no overtime (48 x $17.00). Under the new 44-hour threshold, the same week pays 44 hours at $17.00 plus 4 hours at time-and-a-half ($25.50): 44 x $17.00 = $748.00, plus 4 x $25.50 = $102.00, for a total of $850.00 — $34.00 more per week, or about $1,768 more over a 52-week year. The gain scales with wage: it works out to roughly 2 x the hourly wage in extra pay per 48-hour week (4 hours x half-time premium).",
      },
      {
        question: "Does the new rule cover overtime hours an employee chooses to work?",
        answer:
          "Yes — this is a separate change from the lower threshold. Under the current Labour Standards Code, some workers only qualify for overtime pay when an employer requires the extra hours. Bill 256 extends overtime eligibility to extra hours an employee works voluntarily and the employer permits, not only hours the employer specifically requires.",
      },
      {
        question: "What does Nova Scotia's new tips law do?",
        answer:
          "It adds tip and gratuity protections to the Labour Standards Code for the first time, banning employers from keeping any portion of tips or gratuities that belong to the workers who earned them. Previously, tips were not directly addressed in the Code.",
      },
      {
        question: "Who is excluded from the new overtime and tips protections?",
        answer:
          "The Government of Nova Scotia says the new protections will not apply to workers in the construction and agriculture sectors. Managers, supervisors, and certain other categories already fall under separate overtime rules (typically time-and-a-half based on the minimum wage rather than the employee's regular wage) under the existing Labour Standards Code.",
      },
    ],
    content: `
## Overtime kicks in four hours sooner, starting in 2027

Nova Scotia has tabled **Bill 256**, a package of amendments to the province's **Labour Standards Code**, introduced in the Legislature on **September 8, 2026**. The headline change for anyone paid by the hour: the weekly **overtime threshold drops from 48 hours to 44 hours**. Two more changes travel with it — overtime pay for extra hours worked *voluntarily*, not just when an employer requires them, and a first-time legal ban on employers keeping any part of workers' **tips and gratuities**.

"At a time when affordability matters more than ever, this legislation is about putting more money in workers' pockets," Nova Scotia's Minister of Labour, Skills and Immigration, Nolan Young, said when the bill was tabled.

### What changes, and when

| Change | Detail | Effective date |
| --- | --- | --- |
| Overtime threshold | Falls from 48 hours/week to **44 hours/week** | April 1, 2027 |
| Overtime eligibility | Extends to extra hours worked **voluntarily** and permitted by the employer, not only hours the employer required | April 1, 2027 |
| Tips and gratuities | Employers **banned** from keeping any part of a worker's tips | April 1, 2027 |
| Wage recovery | New tools to help recover unpaid wages owed by employers | To be set, after stakeholder consultation and regulations |
| Excluded sectors | Construction and agriculture workers are **not** covered by the new overtime and tips provisions | — |

The bill cleared the Legislature's Public Bills Committee on September 14, 2026; as of September 27 we had found no record of royal assent, so it is proposed legislation, not yet law, though the government has committed to the April 1, 2027 effective date for the overtime and tips changes.

## What four extra overtime hours are actually worth

Nova Scotia's overtime rate for most employees is **1.5 times the regular wage** once the weekly threshold is crossed. Dropping the threshold from 48 to 44 hours means a worker who regularly works a 48-hour week gets **4 hours a week reclassified from straight time to time-and-a-half** — real money, not a rate change.

Using Nova Scotia's minimum wage of **$17.00/hour** (effective October 1, 2026) as an example, for someone working a steady 48-hour week:

| | Today (OT after 48 hrs) | Starting April 2027 (OT after 44 hrs) |
| --- | --- | --- |
| Regular hours | 48 x $17.00 = $816.00 | 44 x $17.00 = $748.00 |
| Overtime hours | — | 4 x $25.50 (1.5x) = $102.00 |
| **Weekly total** | **$816.00** | **$850.00** |
| Extra per week | — | **+$34.00** |
| Extra per year (52 weeks) | — | **+$1,768** |

That gain scales directly with wage — it works out to roughly **2 times the hourly wage in extra weekly pay**, for anyone regularly working a 48-hour week once the threshold falls:

| Hourly wage | Extra per 48-hour week | Extra per year (52 weeks) |
| --- | --- | --- |
| $17.00 (NS minimum wage, Oct. 2026) | +$34.00 | +$1,768 |
| $20.00 | +$40.00 | +$2,080 |
| $22.00 | +$44.00 | +$2,288 |
| $25.00 | +$50.00 | +$2,600 |
| $30.00 | +$60.00 | +$3,120 |

*Figures assume the employee's regular hourly wage (not the special minimum-wage-based overtime rate that applies to managers and a few other categories) and a consistent 48-hour work week; actual pay varies with hours worked, wage, and role. These are gross figures before payroll deductions — see the [Nova Scotia paycheck calculator](/nova-scotia-paycheck-calculator) for what any given paycheque nets after tax, CPP, and EI.*

## The other two changes, in plain terms

**Voluntary overtime now counts.** Under the current Code, some employees only earn overtime when an employer *requires* the extra hours — an employee who stays late by choice, with the employer's permission, might not have a clear right to time-and-a-half. Bill 256 closes that gap: permitted voluntary hours would qualify for overtime pay the same as required ones.

**Tips belong to the worker who earned them.** Nova Scotia's Labour Standards Code has not, until now, said anything specific about tips. Bill 256 would make it illegal for an employer to keep any part of a tip or gratuity intended for staff — a protection several other provinces, including Ontario, already have in some form.

**Not everyone is covered.** The province has said the new overtime and tips provisions will not extend to workers in the **construction** and **agriculture** sectors, which have long had separate overtime rules under the Code.

## Why this is a 2027 story worth knowing about now

Because the effective date is more than a year out, it's easy to file this under "not yet relevant." But the threshold and rate a worker will be paid under starting April 1, 2027 is locked in as proposed legislation today, which matters for anyone comparing a Nova Scotia job offer, negotiating scheduled hours, or budgeting around regularly working past 44 hours a week. If you want to see what any wage — minimum, current, or a raise you're negotiating — actually nets after Nova Scotia's federal and provincial deductions, CPP, and EI, run it through the [Nova Scotia paycheck calculator](/nova-scotia-paycheck-calculator) or the [free salary calculator](/salary-after-tax-canada). For how Nova Scotia's take-home pay compares with the rest of the country, see [minimum wage take-home pay by province](/blog/minimum-wage-take-home-pay-canada-2026) and [compare provinces](/compare-provinces).

## Sources & disclaimer

Bill 256's provisions — the 44-hour overtime threshold, voluntary-overtime eligibility, the tips and gratuities ban, wage-recovery tools, the April 1, 2027 effective date, and the construction/agriculture exclusion — are taken from the Government of Nova Scotia's official [news release](https://news.novascotia.ca/en/2026/09/08/changes-labour-standards-code-will-strengthen-protections-workers) of September 8, 2026, and corroborated by [CBC News](https://www.cbc.ca/news/canada/nova-scotia/labour-standards-code-amendments-legislation-9.7343106) and [Canadian HR Reporter](https://www.hrreporter.com/focus-areas/payroll/province-moves-to-lower-overtime-threshold-protect-tips/394870) coverage of the same bill. Nova Scotia's current overtime rule (1.5x the regular wage after 48 hours/week) is from the province's own [overtime pay guidance](https://novascotia.ca/lae/employmentrights/overtime.asp). The $17.00 minimum wage is Nova Scotia's rate effective October 1, 2026, as previously reported by CanPay Insights. Dollar comparisons are CanPay Insights' own arithmetic based on those published rates; they are gross wages before income tax, CPP, and EI, and assume a consistent 48-hour work week — real pay varies by hours actually worked, employer, and role. Bill 256 had not received royal assent as of publication and remains subject to change as it moves through the Legislature. This is general information, not legal or tax advice; confirm current status at the [Nova Scotia Legislature](https://nslegislature.ca/).
`,
  },
  {
    id: 'study-23',
    slug: 'ei-premium-rate-2027',
    title: 'EI Premium Rate for 2027 Confirmed: Maximum Insurable Earnings Jumps to $70,800',
    subtitle:
      'The Canada Employment Insurance Commission confirmed the 2027 EI rate on September 14, 2026 — the rate itself ticks up only a hair, but a higher earnings ceiling pushes the maximum annual premium up $38.05.',
    excerpt:
      'The 2027 EI premium rate is confirmed at $1.64 per $100 of insurable earnings, and the earnings ceiling rises to $70,800 from $68,900. The maximum employee premium climbs $38.05, to $1,161.12; most workers below the old ceiling see a smaller $4–$7 increase. Quebec\'s reduced rate actually falls slightly, to 1.29%.',
    metaTitle: '2027 EI Rate Confirmed: Up to $38 More a Year',
    metaDescription:
      "Canada's 2027 EI premium rate is $1.64 per $100, and max insurable earnings rise to $70,800. See exactly how much more comes off your paycheque by salary.",
    keywords: [
      'ei premium rate 2027',
      'ei rate 2027 canada',
      'maximum insurable earnings 2027',
      'ei max 2027',
      'how much ei will i pay 2027',
      'employment insurance 2027',
    ],
    category: 'news',
    tags: ['EI', 'CRA', 'Payroll Deductions', '2027'],
    publishedAt: '2026-09-27',
    readTime: 6,
    imageUrl: '/blog/covers/ei-premium-rate-2027.png',
    directAnswer:
      'The Canada Employment Insurance Commission confirmed on September 14, 2026 that the 2027 EI premium rate rises to $1.64 per $100 of insurable earnings (up from $1.63 in 2026), while the maximum insurable earnings climbs to $70,800 from $68,900. Together, those two changes push the maximum annual employee EI premium up $38.05, to $1,161.12, and the maximum employer premium up $53.27, to $1,625.57 per employee — both effective January 1, 2027. Workers earning under the 2026 ceiling see a much smaller increase of $4 to $7 a year; Quebec\'s reduced EI rate actually ticks down slightly, to 1.29%, though its own maximum still rises because of the higher earnings ceiling.',
    faq: [
      {
        question: 'What is the EI premium rate for 2027?',
        answer:
          'The Canada Employment Insurance Commission (CEIC) confirmed on September 14, 2026 that the 2027 employee EI premium rate is $1.64 per $100 of insurable earnings (1.64%), effective January 1, 2027. Employers pay 1.4 times the employee rate, or $2.30 per $100 (2.30%). This is a small increase from the 2026 employee rate of $1.63 per $100, and equal to the rate Canadians paid in 2025.',
      },
      {
        question: 'How much extra EI will I pay in 2027?',
        answer:
          'It depends on your income. Below the 2026 earnings ceiling of $68,900, the increase is modest: about $4 more a year at a $40,000 salary, $5 more at $50,000, and $6 more at $60,000. Anyone earning $70,800 or more in 2027 pays the new maximum of $1,161.12, up $38.05 from the 2026 maximum of $1,123.07 — the biggest single-dollar increase comes from the higher earnings ceiling, not the rate itself.',
      },
      {
        question: 'What is the maximum insurable earnings for 2027?',
        answer:
          "In 2027, the maximum insurable earnings rises to $70,800. That's up $1,900 from 2026's $68,900 ceiling. This is the income level at which EI premiums stop being deducted for the rest of the year — it typically rises each year in step with growth in Canada's average industrial wage.",
      },
      {
        question: 'Why is EI going up when the CPP rate is being cut in 2027?',
        answer:
          "They're set independently, by different rules. The base CPP rate is falling from 9.9% to 9.5% in 2027 under Bill C-30, a legislated federal budget decision. The EI premium rate is set every year by the CEIC under the Employment Insurance Act's seven-year break-even mechanism, based on the EI Operating Account's balance and forecast — it moves up or down independently of CPP. See our separate coverage of the [CPP rate cut](/blog/cpp-contribution-rate-cut-2027) for that change.",
      },
      {
        question: 'Does the EI change affect Quebec workers the same way?',
        answer:
          "Not quite. Because Quebec runs its own parental insurance plan (QPIP), Quebec workers pay a separately calculated, reduced federal EI rate. In 2027, that rate actually falls slightly to 1.29%. It was 1.30% in 2026, so a Quebec worker earning under the ceiling pays a few dollars less EI next year. But because the earnings ceiling still rises to $70,800 in 2027, the maximum a Quebec worker can pay still increases, from $895.70 to $913.32 — an increase of $17.62, less than half the $38.05 increase outside Quebec.",
      },
      {
        question: 'How much more will employers pay in EI premiums for 2027?',
        answer:
          "The maximum employer EI premium rises from $1,572.30 to $1,625.57 per employee outside Quebec, an increase of $53.27 (employers pay 1.4 times the employee rate, so they absorb more of the increase in dollar terms). The federal government says its EI Premium Reduction Program — which lowers premiums for employers who offer a qualifying short-term disability plan — will return about $1.7 billion to registered employers and employees in 2027.",
      },
    ],
    content: `
## Confirmed: EI premiums rise again in 2027, mostly because the ceiling moved

The **Canada Employment Insurance Commission (CEIC)** confirmed the 2027 EI premium rate on **September 14, 2026**. In 2027, the employee rate rises to **1.64%** of insurable earnings and the **maximum insurable earnings (MIE)** climbs to **$70,800**, both effective January 1, 2027. That's a small rate increase but a $1,900 jump in the ceiling from 2026's $68,900 and 1.63%. Combined, those two changes push the **maximum annual employee EI premium up $38.05** in 2027, from $1,123.07 to **$1,161.12**.

We ran the confirmed 2027 numbers through the same math the CanPay Insights tax engine uses for EI, to see exactly what it costs at different salaries — and why the story is different if you're in Quebec.

### What's changing

| | 2026 (current) | 2027 (confirmed) | Change |
| --- | --- | --- | --- |
| Employee EI rate | 1.63% | **1.64%** (2027) | +0.01 pp |
| Employer EI rate | 2.28% | **2.30%** (2027) | +0.02 pp |
| Maximum insurable earnings | $68,900 | **$70,800** (2027) | +$1,900 |
| Maximum employee premium | $1,123.07 | **$1,161.12** (2027) | +$38.05 |
| Maximum employer premium (per employee) | $1,572.30 | **$1,625.57** (2027) | +$53.27 |

The 2027 rate isn't a new high — it matches what Canadians paid in 2025. 2026 was actually a one-year dip, down to 1.63% from 1.64%, before the rate returned to 1.64% for 2027.

### What it costs by salary

Because EI is a flat rate up to the ceiling, most of the 2027 increase is small unless you earn near or above the old $68,900 ceiling:

| Annual salary | 2026 EI premium | 2027 EI premium | Change |
| --- | --- | --- | --- |
| $40,000 | $652.00 | $656.00 | +$4.00 |
| $50,000 | $815.00 | $820.00 | +$5.00 |
| $60,000 | $978.00 | $984.00 | +$6.00 |
| $68,900 (2026 ceiling) | $1,123.07 (max) | $1,129.96 | +$6.89 |
| $70,800+ (2027 ceiling) | $1,123.07 (max) | $1,161.12 (max) | **+$38.05** |

*Figures are the employee share only, calculated as insurable earnings × the 2026 or 2027 rate, capped at that year's maximum insurable earnings.*

The pattern is the same one we saw with the [2027 CPP rate cut](/blog/cpp-contribution-rate-cut-2027), just in reverse: the people who feel the full change are the ones earning at or above the ceiling, not the median earner.

### Quebec: the rate falls, but the ceiling still costs more

Quebec runs its own parental insurance plan (**QPIP**), so Quebec workers pay a separately calculated, reduced federal EI rate. For 2027, that reduced rate actually **falls**, from 1.30% to 1.29% — a rare EI decrease. But because the same $70,800 ceiling applies in Quebec too in 2027, the maximum a Quebec worker can pay still rises:

| Annual salary | 2026 EI (Quebec) | 2027 EI (Quebec) | Change |
| --- | --- | --- | --- |
| $40,000 | $520.00 | $516.00 | **−$4.00** |
| $50,000 | $650.00 | $645.00 | **−$5.00** |
| $60,000 | $780.00 | $774.00 | **−$6.00** |
| $68,900 | $895.70 (max) | $888.81 | **−$6.89** |
| $70,800+ (2027 ceiling) | $895.70 (max) | $913.32 (max) | **+$17.62** |

So a Quebec worker earning under $68,900 actually pays a few dollars *less* EI in 2027 — but a Quebec worker at or above the new ceiling still pays $17.62 more, less than half the $38.05 increase everyone else sees at the ceiling.

### Why EI moves independently of CPP

If you followed our earlier coverage of the [2027 CPP rate cut](/blog/cpp-contribution-rate-cut-2027), it's worth being clear these are two unrelated decisions. The base CPP rate is falling from 9.9% to 9.5% in 2027 because Bill C-30, a federal budget bill, legislated the cut. The EI rate isn't legislated year to year the same way — the *Employment Insurance Act* requires the CEIC to set a rate each September that keeps the EI Operating Account roughly break-even over a seven-year horizon, based on projected claims and forecast insurable earnings. That mechanism pushed the rate down slightly for 2026 and back up for 2027; it has nothing to do with the CPP fund, which is managed separately by the CPP Investment Board.

The federal government also points out that its **EI Premium Reduction Program**, which lowers premiums for employers offering a qualifying short-term disability plan, is expected to return about **$1.7 billion** to registered employers and employees in 2027.

### None of this shows up until your first 2027 paycheque

Nothing changes on your paycheque for the rest of 2026 — the new rate and ceiling take effect January 1, 2027. For your exact current EI premium, see [how much EI you pay by salary](/blog/how-much-ei-will-i-pay-2026), or use the [CPP & EI calculator](/cpp-ei-calculator) to see your full 2026 deduction breakdown. Quebec workers can see the QPIP side of the calculation with the [Quebec paycheck calculator](/quebec-paycheck-calculator).

## Sources & disclaimer

The 2027 EI premium rate, maximum insurable earnings, and maximum contribution figures are taken directly from the Government of Canada's official announcement, [Canada Employment Insurance Commission confirms 2027 Employment Insurance premium rate](https://www.canada.ca/en/employment-social-development/news/2026/09/canada-employment-insurance-commission-confirms-2027-employment-insurance-premium-rate.html) (Employment and Social Development Canada, September 14, 2026), cross-checked against contemporaneous reporting from Insurance Business Canada. The 2026 comparison figures (rate, ceiling, and maximums) match the constants used in the CanPay Insights tax engine. Salary-by-salary premium figures are CanPay Insights' own calculations — insurable earnings multiplied by each year's confirmed rate, capped at that year's maximum insurable earnings — and assume a single employee with no other insurable income. This is general information, not tax or financial advice; confirm your own EI deductions with the [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html).
`,
  },
  {
    id: 'study-24',
    slug: 'tfsa-rrsp-limits-2027',
    title: 'TFSA Room Set to Hit $7,500 in 2027 — RRSP Limit Confirmed at $35,390',
    subtitle:
      "The CRA has already confirmed the 2027 RRSP dollar limit. The TFSA increase isn't official until November, but the indexation math already points to $7,500 — we ran both through the tax engine to see what the extra room is actually worth.",
    excerpt:
      "The Canada Revenue Agency confirmed on October 30, 2025 that the 2027 RRSP dollar limit rises to $35,390, up $1,580 from $33,810. The 2027 TFSA limit isn't official yet, but the CPI-based indexing formula already points to $7,500, up from $7,000. Run through the CanPay Insights tax engine, the extra $1,580 of RRSP room is worth $284 to $457 in tax savings at a $90,000 salary, depending on province.",
    metaTitle: '2027 TFSA Limit Hits $7,500, RRSP Jumps to $35,390',
    metaDescription:
      'TFSA room is on track to rise to $7,500 in 2027, and the RRSP dollar limit is confirmed at $35,390. See what the extra room actually saves you by province.',
    keywords: [
      'tfsa limit 2027',
      'tfsa contribution limit 2027',
      'rrsp limit 2027',
      'rrsp contribution limit 2027',
      '2027 tfsa rrsp limits canada',
      'tfsa 7500 2027',
    ],
    category: 'news',
    tags: ['TFSA', 'RRSP', 'CRA', '2027'],
    publishedAt: '2026-09-28',
    readTime: 7,
    imageUrl: '/blog/covers/tfsa-rrsp-limits-2027.png',
    directAnswer:
      "The Canada Revenue Agency confirmed on October 30, 2025 that the 2027 RRSP dollar limit is $35,390, up from $33,810 in 2026 by $1,580. The 2027 TFSA limit is not official yet — the CRA typically confirms it in November — but the CPI-based indexing formula that sets it already points to $7,500, up from $7,000 in 2026, since the unrounded 2027 figure (about $7,300–$7,400 on current inflation data) clears the $7,250 threshold needed to round up to the next $500 increment. Run through the CanPay Insights tax engine, the extra $1,580 of 2027 RRSP room is worth $284 (Nunavut) to $457 (Nova Scotia) in immediate tax savings at a $90,000 salary, depending on province — the TFSA increase saves no tax today, since TFSA contributions are never deductible, but it is $500 more you can move from your take-home pay into an account that is never taxed again.",
    faq: [
      {
        question: 'What is the RRSP contribution limit for 2027?',
        answer:
          'The Canada Revenue Agency confirmed on October 30, 2025 that the 2027 RRSP dollar limit is $35,390, up from the 2026 limit of $33,810 by $1,580. Your own personal limit is 18% of your 2026 earned income up to that dollar cap, plus any unused room carried forward, minus any pension adjustment — you would need about $196,611 of 2026 earned income to reach the full $35,390 in new room for 2027.',
      },
      {
        question: 'What is the TFSA contribution limit for 2027?',
        answer:
          "It isn't official yet — the CRA confirmed the 2026 TFSA limit ($7,000) on December 1, 2025, and typically confirms the following year's limit around the same time each November. But the formula is public: the CRA compares the average Consumer Price Index for the 12 months ending September 30 against the same period a year earlier, applies that percentage increase to the prior unrounded figure, then rounds to the nearest $500. On the inflation trend through August 2026 (CPI up 3.0% year over year), the unrounded 2027 figure clears the roughly $7,250 threshold needed to round up from $7,000 to $7,500, making a $7,500 limit very likely barring an unexpected drop in inflation before the September 30 cutoff.",
      },
      {
        question: 'How much is the extra $1,580 of RRSP room actually worth?',
        answer:
          "It depends on your province and your marginal tax rate. At a $90,000 salary, contributing the full extra $1,580 rather than stopping at the 2026 limit saves $457.41 in tax in Nova Scotia (a 29.0% effective rate on that contribution), $450.30 in Newfoundland and Labrador, $442.40 in New Brunswick, $434.03 in PEI, $422.65 in Manitoba, $405.90 in Quebec, $397.72 in Saskatchewan, $357.08 in the Northwest Territories, $349.04 in Ontario, $347.60 in Alberta, $342.86 in British Columbia, $322.32 in Yukon, and $284.40 in Nunavut (18.0%, the lowest because Nunavut's tax brackets are the least steep at this income). Higher earners in higher tax brackets keep an even larger share of their RRSP contribution back as tax savings.",
      },
      {
        question: 'Does the TFSA increase save me any tax right now?',
        answer:
          "No. Unlike an RRSP contribution, a TFSA contribution is never tax-deductible — it doesn't lower your taxable income or your withholding this year. The entire benefit is that growth and withdrawals inside the account are never taxed. So the extra $500 of 2027 TFSA room doesn't change this year's paycheque at all; it just means $500 more of your existing take-home pay that you're allowed to shelter permanently from tax once you contribute it.",
      },
      {
        question: 'What is the cumulative TFSA contribution room by 2027?',
        answer:
          "For anyone who was a Canadian resident and at least 18 years old in 2009, when the TFSA began, cumulative room reached $109,000 by the end of 2026. If the 2027 limit is confirmed at $7,500 as expected, cumulative room would rise to $116,500 for that same person — assuming no withdrawals or missed years, since unused room carries forward indefinitely.",
      },
      {
        question: "Why isn't the FHSA annual limit rising for 2027 too?",
        answer:
          "Because it isn't indexed. The First Home Savings Account's $8,000 annual limit and $40,000 lifetime limit are fixed dollar amounts written directly into the Income Tax Act, unlike the RRSP and TFSA limits, which move with inflation or wage growth under their own indexing formulas. So the FHSA limit stays at $8,000 a year in 2027 even as the TFSA and RRSP limits rise.",
      },
    ],
    content: `
## One limit is already confirmed. The other is basically decided, five weeks early.

Two of the accounts most Canadians use to shelter take-home pay from tax get more room in 2027 — but they got there through very different processes, and only one is official yet.

The **Canada Revenue Agency confirmed on October 30, 2025** that the **2027 RRSP dollar limit is $35,390** — up from $33,810 in 2026, a **$1,580** increase. That's not a forecast: the RRSP limit is calculated from a legislated formula tied to growth in the average wage, and the CRA publishes it more than a year ahead on its ["What's new" registered-plans page](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/whats-new.html).

The **2027 TFSA limit is not confirmed yet**. The CRA typically announces next year's TFSA limit in November — it confirmed the 2026 limit ($7,000) on December 1, 2025 — so the 2027 number won't be official until roughly two months from now. But the formula behind it is public, and the input data (inflation through September 2026) is close to locked in. Multiple financial outlets, including [The Globe and Mail](https://www.theglobeandmail.com/investing/globe-advisor/advisor-news/article-why-the-2027-tfsa-contribution-limit-will-rise-to-7500/), have run the calculation and arrived at the same number: **$7,500**, up from $7,000.

We ran both figures through the CanPay Insights tax engine to see what the extra room is actually worth — because an RRSP dollar and a TFSA dollar of "room" are not worth the same thing.

### What's changing

| Account | 2026 limit | 2027 limit | Change | Status |
| --- | --- | --- | --- | --- |
| RRSP | $33,810 | **$35,390** | +$1,580 | Confirmed by CRA, October 30, 2025 |
| TFSA | $7,000 | **$7,500** (expected) | +$500 | Not yet official for 2027 — CRA confirms in November |
| FHSA | $8,000/yr | $8,000/yr | No change | Fixed by legislation, not indexed |

### Why the TFSA number isn't official yet, but is close to certain

The TFSA limit is indexed to inflation, but it only moves in **$500 increments** — the CRA compares the average Consumer Price Index for the 12 months ending September 30 against the same 12-month period a year earlier, applies that percentage change to the prior year's unrounded dollar figure, and rounds to the nearest $500. For 2026, that calculation used an average CPI of about 163.3 (October 2024–September 2025) against 160.1 the year before, for a 2.0% indexing rate.

Because August 2026 inflation already came in at **3.0% year over year** — reported by Statistics Canada on September 14, 2026 — the running 12-month average feeding the 2027 formula is comfortably past the roughly $7,250 threshold an unrounded figure needs to clear before it rounds up to the next $500 increment. Barring an unusual drop in the September 2026 inflation reading (which won't be published until mid-October), $7,500 is close to locked in — several independent trackers have reached the same conclusion. We're reporting it as "expected," not confirmed, because the CRA has not yet said so.

### What the extra RRSP room is actually worth, by province

An RRSP contribution reduces taxable income, so it doesn't cost you a dollar of take-home pay for every dollar you put in — part of it is money you'd have paid in tax anyway. We compared take-home pay at a $90,000 salary contributing to the current RRSP limit ($33,810) versus the confirmed 2027 limit ($35,390), using this year's federal and provincial tax brackets in the CanPay Insights tax engine:

| Province/territory | Tax saved on the extra $1,580 | Effective rate on that room |
| --- | --- | --- |
| Nova Scotia | **$457.41** | 29.0% |
| Newfoundland and Labrador | $450.30 | 28.5% |
| New Brunswick | $442.40 | 28.0% |
| Prince Edward Island | $434.03 | 27.5% |
| Manitoba | $422.65 | 26.8% |
| Quebec | $405.90 | 25.7% |
| Saskatchewan | $397.72 | 25.2% |
| Northwest Territories | $357.08 | 22.6% |
| Ontario | $349.04 | 22.1% |
| Alberta | $347.60 | 22.0% |
| British Columbia | $342.86 | 21.7% |
| Yukon | $322.32 | 20.4% |
| Nunavut | $284.40 | 18.0% |

*Calculated by comparing net annual pay at a $90,000 salary contributing $33,810 (this year's limit) versus $35,390 (the confirmed 2027 limit), both as a lump-sum annual contribution, using this year's federal and provincial tax brackets and basic personal amounts only. "Effective rate" is the share of the extra $1,580 that came back as reduced tax rather than reduced take-home cash.*

Nova Scotia tops the table because it combines a relatively steep provincial bracket at this income with the province's own surtax structure; Nunavut sits lowest because its territorial brackets are the shallowest in the country at $90,000. Earn more, and the value climbs further — at $150,000 in Ontario, for example, the same $1,580 of extra RRSP room is worth **$581.80** (a 36.8% effective rate), because that income sits in a higher federal bracket.

### At the very top of the room, in 2027 the cost is a little higher too

Someone earning enough to hit the full dollar limit every year — roughly $196,611 or more in 2026 earned income — sees the opposite side of the same math. The 2026 maximum contribution is $33,810. The 2027 maximum is $35,390. At a $200,000 salary, that extra $1,580 of 2027 room costs about $870 of extra take-home pay given up in Ontario, $937 in BC, $979 in Alberta, and $830 in Quebec, this year alone — the flip side of the same tax saving, since money that leaves the paycheque now comes back untaxed decades from now.

### The TFSA math is simpler, and it isn't about this year's tax bill

A TFSA contribution is never tax-deductible, so more TFSA room changes nothing about this year's paycheque or refund. The entire value is that whatever you put in — and whatever it earns — is never taxed again, on withdrawal or otherwise. So the extra $500 of expected 2027 room is best read plainly: it's $500 more of your existing take-home pay you'll be allowed to move into a permanently tax-free account, on top of whatever room you're already carrying forward. For anyone who has been a Canadian resident and at least 18 since the TFSA started in 2009, cumulative room reached $109,000 through 2026; a confirmed $7,500 for 2027 would take that to $116,500.

### The FHSA isn't part of this story

If you're also using a First Home Savings Account, its $8,000 annual and $40,000 lifetime limits are fixed dollar figures written into the Income Tax Act — they don't move with inflation the way the RRSP and TFSA limits do, so the FHSA stays at $8,000 a year in 2027 regardless of what happens with CPI.

### See it against your own paycheque

These figures use a single worker with no other income or credits. To see what an RRSP contribution is worth against your own salary and province, use the [free take-home pay calculator](/) with the RRSP field filled in, or go straight to your [provincial paycheck calculator](/salary-after-tax-canada). For the payroll deductions these room changes sit alongside, see the [CPP & EI calculator](/cpp-ei-calculator) or our coverage of the [2027 CPP rate cut](/blog/cpp-contribution-rate-cut-2027) and the [2027 EI premium rate](/blog/ei-premium-rate-2027).

## Sources & disclaimer

The confirmed 2026 and 2027 RRSP dollar limits ($33,810 and $35,390) and the confirmed 2026 TFSA limit ($7,000) are taken directly from the Canada Revenue Agency's ["What's new" registered plans administrators page](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/whats-new.html), which dates the RRSP 2027 announcement to October 30, 2025 and the TFSA 2026 announcement to December 1, 2025. The expected 2027 TFSA limit of $7,500 is not yet confirmed by the CRA; it is reported here as a well-supported projection, based on the published CPI-indexing methodology and cross-checked against independent calculations from [The Globe and Mail](https://www.theglobeandmail.com/investing/globe-advisor/advisor-news/article-why-the-2027-tfsa-contribution-limit-will-rise-to-7500/) and RBC Wealth Management's Morsky Group. The August 2026 CPI figure (3.0% year over year) is from Statistics Canada's [Consumer Price Index, August 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260914/dq260914a-eng.htm), released September 14, 2026. The FHSA's fixed, non-indexed $8,000 annual and $40,000 lifetime limits are confirmed on the CRA's own FHSA guidance pages. Provincial tax-savings figures are CanPay Insights' own calculations, using the CanPay Insights tax engine with 2026 federal and provincial brackets, a single worker with no other income or credits, and an annual lump-sum RRSP contribution — real tax savings vary with actual income, credits, and the year the contribution is claimed. This is general information, not tax or financial advice; confirm current and future contribution limits with the [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/whats-new.html) before contributing.
`,
  },
  {
    id: 'study-25',
    slug: 'tfsa-vs-rrsp-2026',
    title: 'TFSA vs RRSP in 2026: What $5,000 Saves You, Province by Province',
    subtitle: 'The RRSP wins when your tax rate today is higher than it will be when you withdraw. Here is what that rate actually is at four salaries.',
    excerpt:
      'Putting $5,000 into an RRSP in 2026 cuts income tax by $880 to $2,140 depending on salary and province. A TFSA saves nothing now but nothing is taxed later. The 2026 limits are $7,000 (TFSA) and $33,810 (RRSP).',
    metaTitle: 'TFSA vs RRSP 2026: Tax Saved on $5,000 by Province',
    metaDescription:
      'TFSA or RRSP in 2026? A $5,000 RRSP contribution saves $880 to $2,140 in tax depending on salary and province. 2026 limits: TFSA $7,000, RRSP $33,810.',
    keywords: ['tfsa vs rrsp', 'tfsa vs rrsp 2026', 'rrsp or tfsa', 'rrsp tax savings 2026', 'tfsa limit 2026', 'rrsp limit 2026'],
    category: 'tax',
    tags: ['TFSA', 'RRSP', 'Comparison', '2026'],
    publishedAt: '2026-10-01',
    readTime: 6,
    imageUrl: '/blog/covers/tfsa-rrsp-limits-2027.png',
    directAnswer:
      'An RRSP lowers your tax now and taxes the money when you withdraw it; a TFSA gives no deduction now and never taxes the money. In 2026 a $5,000 RRSP contribution saves about $1,423 in Ontario at an $80,000 salary but about $880 at $45,000, so the RRSP pays off most for higher earners who expect a lower income in retirement. The 2026 limits are $7,000 for a TFSA and $33,810 for an RRSP.',
    faq: [
      {
        question: 'What are the TFSA and RRSP limits for 2026?',
        answer: 'The 2026 TFSA limit is $7,000; someone who has been eligible since 2009 and never contributed has $109,000 of room. The 2026 RRSP dollar limit is $33,810, and your own limit is 18% of your 2025 earned income up to that amount, plus unused room. Both are confirmed by the Canada Revenue Agency.',
      },
      {
        question: 'How much tax does a $5,000 RRSP contribution save in 2026?',
        answer: 'It depends on your salary and province. On our 2026 calculations: $880 in Ontario at $45,000, $1,423 at $80,000 and $1,995 at $120,000; in Alberta $1,017, $1,464 and $1,626; in British Columbia $1,082, $1,354 and $1,708; in Quebec $1,231, $1,731 and $2,140.',
      },
      {
        question: 'Should I choose a TFSA or an RRSP?',
        answer: 'If your tax rate now is higher than you expect it to be when you withdraw, the RRSP usually comes out ahead. If it is lower, or you may need the money before retirement, the TFSA usually does. TFSA withdrawals are not taxed and do not count as income for benefits such as the GIS; RRSP withdrawals are taxed as income.',
      },
    ],
    content: `
## The short answer

An RRSP gives you a tax deduction now and taxes the money when it comes out. A TFSA gives no deduction now and never taxes the money. So the question is when your tax rate is higher: today, or the year you withdraw.

The 2026 limits are **$7,000** for a TFSA and **$33,810** for an RRSP (or 18% of your 2025 earned income, whichever is lower, plus any unused room).

## What $5,000 in an RRSP saves you in 2026

Income tax saved by a $5,000 RRSP contribution, single worker, no other income or credits:

| Salary | Ontario | British Columbia | Alberta | Quebec |
|---|---|---|---|---|
| $45,000 | $880 | $1,082 | $1,017 | $1,231 |
| $60,000 | $1,143 | $1,069 | $1,076 | $1,462 |
| $80,000 | $1,423 | $1,354 | $1,464 | $1,731 |
| $120,000 | $1,995 | $1,708 | $1,626 | $2,140 |

Put the same $5,000 in a TFSA and the saving today is $0. The difference shows up later: everything that comes out of the TFSA is tax-free, while every dollar out of the RRSP is taxed at whatever your rate is then.

## When each one wins

- **RRSP first** if you earn more now than you expect to in retirement. At $120,000 in Ontario, $5,000 in an RRSP saves almost $2,000 this year.
- **TFSA first** if your income is modest now, if you might need the money before retirement, or if you expect income-tested benefits later: TFSA withdrawals don't count as income for the Guaranteed Income Supplement or Old Age Security; RRSP withdrawals do.
- **Both** if you can: many people take the RRSP refund and put it into the TFSA.

## Flexibility

TFSA money can come out at any time, and the amount withdrawn is added back to your room on January 1 of the next year. RRSP withdrawals before retirement are taxed and the room is lost for good, except through the Home Buyers' Plan and the Lifelong Learning Plan.

## How we calculated

The tax savings above are CanPay Insights' own calculations: the 2026 federal and provincial income tax on the salary, minus the tax on the salary less $5,000, using the same tax engine that is checked against the CRA's payroll deduction tables before every release. Ontario includes the Ontario Health Premium, which an RRSP deduction also lowers. Your real saving depends on your other income and credits, and arrives as a smaller withholding or a refund when you file. The 2026 limits are from the Canada Revenue Agency's [registered plans "What's new" page](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/whats-new.html). This is general information, not financial advice. To see your own take-home pay with an RRSP contribution, use the [calculator](/).
`,
  },
  {
    id: 'study-26',
    slug: 'take-home-pay-75000-by-province-2026',
    title: '$75,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $75,000 salary through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories. Here is what is actually left to spend.',
    excerpt:
      'A $75,000 salary nets $58,819 a year in Nunavut but only $53,423 in Nova Scotia — a $5,396 gap, almost all of it provincial tax. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $75,000 by Province (2026)',
    metaDescription:
      'A $75,000 salary nets $53,423 to $58,819 depending on province in 2026, a $5,396 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      'take home pay 75000 canada',
      '75000 salary after tax',
      'take home pay by province 2026',
      '75k salary canada tax',
      'salary after tax canada province comparison',
      'how much is 75000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-10-01',
    readTime: 6,
    imageUrl: '/blog/covers/take-home-pay-75000-by-province-2026.png',
    directAnswer:
      'A $75,000 salary nets between $53,423 (Nova Scotia) and $58,819 (Nunavut) after federal tax, provincial tax, CPP/QPP, and EI in 2026 — a $5,396 gap driven almost entirely by provincial income tax. Ontario nets $56,926 a year ($4,744 a month), British Columbia $57,711, Alberta $57,362, and Quebec $53,965. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row-by-row against the CRA’s payroll deduction tables.',
    faq: [
      {
        question: 'How much is $75,000 after tax in Ontario?',
        answer:
          'A $75,000 salary nets $56,926 a year in Ontario in 2026, or $4,744 a month, after federal tax, Ontario tax, CPP, and EI — an effective deduction rate of 24.1%.',
      },
      {
        question: 'Which province keeps the most of a $75,000 salary?',
        answer:
          'Nunavut. A $75,000 salary there nets $58,819 a year, a 21.6% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $75,000 salary?',
        answer:
          'Nova Scotia. The same $75,000 salary nets just $53,423 there, a 28.8% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $75,000 salary?',
        answer:
          'CPP and EI together come to $5,370 a year in every province except Quebec, where CPP is replaced by the Quebec Pension Plan and QPIP, totalling $5,714 — the extra $344 is Quebec’s own parental insurance premium, which the rest of Canada does not pay.',
      },
      {
        question: 'Why is federal tax lower in Quebec but take-home pay still the lowest?',
        answer:
          'Quebec residents get a federal tax abatement worth $1,403 on a $75,000 salary, so federal tax is $6,856 instead of $8,259 everywhere else. But Quebec’s own provincial tax on that salary is $8,466, the highest in Canada, which more than cancels out the abatement.',
      },
      {
        question: 'What is the gap between the best and worst province on the same salary?',
        answer:
          '$5,396 a year, or about $450 a month, between Nunavut ($58,819) and Nova Scotia ($53,423) on an identical $75,000 salary — almost entirely explained by provincial tax, since federal tax and CPP/EI are nearly the same everywhere.',
      },
    ],
    content: `
## A $75,000 salary is not the same paycheque everywhere

Gross pay of $75,000 looks identical on an offer letter no matter where in Canada the job is. What lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $75,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/QPP + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$58,819** | $4,902 | $8,259 | $2,553 | $5,370 | $16,181 | 21.6% |
| 2 | Northwest Territories | **$57,763** | $4,814 | $8,259 | $3,609 | $5,370 | $17,237 | 23.0% |
| 3 | British Columbia | **$57,711** | $4,809 | $8,259 | $3,661 | $5,370 | $17,289 | 23.1% |
| 4 | Yukon | **$57,655** | $4,805 | $8,259 | $3,717 | $5,370 | $17,345 | 23.1% |
| 5 | Alberta | **$57,362** | $4,780 | $8,259 | $4,010 | $5,370 | $17,638 | 23.5% |
| 6 | Ontario | **$56,926** | $4,744 | $8,259 | $4,446 | $5,370 | $18,074 | 24.1% |
| 7 | Saskatchewan | **$55,806** | $4,650 | $8,259 | $5,566 | $5,370 | $19,194 | 25.6% |
| 8 | New Brunswick | **$55,102** | $4,592 | $8,259 | $6,270 | $5,370 | $19,898 | 26.5% |
| 9 | Manitoba | **$55,024** | $4,585 | $8,259 | $6,348 | $5,370 | $19,976 | 26.6% |
| 10 | Newfoundland and Labrador | **$54,737** | $4,561 | $8,259 | $6,635 | $5,370 | $20,263 | 27.0% |
| 11 | Prince Edward Island | **$54,316** | $4,526 | $8,259 | $7,056 | $5,370 | $20,684 | 27.6% |
| 12 | Quebec | **$53,965** | $4,497 | $6,856 | $8,466 | $5,714 | $21,035 | 28.0% |
| 13 | Nova Scotia | **$53,423** | $4,452 | $8,259 | $7,949 | $5,370 | $21,577 | 28.8% |

The spread between the best and worst outcome on an identical salary is **$5,396 a year** — about $450 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$8,259** in every province except Quebec. CPP and EI barely move either, at **$5,370** everywhere except Quebec. The entire $5,396 spread between the best and worst province comes from provincial income tax, which ranges from **$2,553** in Nunavut to **$7,949** in Nova Scotia — a more than threefold difference on the same income.

The three territories and British Columbia take the least, because their tax brackets and basic personal amounts are more generous at this income level. Atlantic Canada and Quebec take the most, because their provincial brackets climb faster.

## Quebec is a special case

Quebec workers pay **$1,403 less federal tax** on $75,000 than everyone else ($6,856 instead of $8,259) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay **$344 more** into CPP/QPP and QPIP combined than the rest of Canada ($5,714 versus $5,370).

None of that saves Quebec workers money overall: **provincial tax in Quebec is the highest in the country** at $8,466 on a $75,000 salary, more than enough to offset the federal discount. Net result: $53,965 take-home, second-lowest in Canada.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependents, no other credits — so the 13 numbers are directly comparable to each other. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator) and [EI Premium Rate for 2027](/blog/ei-premium-rate-2027). This is general information, not financial advice.
`,
  },
  {
    id: 'study-27',
    slug: 'take-home-pay-100000-by-province-2026',
    title: '$100,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $100,000 salary through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories — and the ranking is not the same as it is at $75,000.',
    excerpt:
      'A $100,000 salary nets $76,654 a year in Nunavut but only $68,867 in Nova Scotia — a $7,787 gap, almost all of it provincial tax. British Columbia overtakes the Northwest Territories at this income, a ranking flip that does not happen at $75,000. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $100,000 by Province (2026)',
    metaDescription:
      'A $100,000 salary nets $68,867 to $76,654 depending on province in 2026, a $7,787 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      '100000 salary after tax canada',
      '100k salary after tax canada',
      'take home pay 100k canada',
      'take home pay by province 2026',
      '100k salary canada tax',
      'how much is 100000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-10-08',
    readTime: 7,
    imageUrl: '/blog/covers/take-home-pay-100000-by-province-2026.png',
    directAnswer:
      'A $100,000 salary nets between $68,867 (Nova Scotia) and $76,654 (Nunavut) after federal tax, provincial tax, CPP/CPP2, and EI in 2026 — a $7,787 gap driven almost entirely by provincial income tax. Ontario nets $74,206 a year ($6,184 a month), British Columbia $75,373, Alberta $74,459, and Quebec $69,585. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row by row against the CRA’s payroll deduction tables, and the provincial ranking is not identical to the one at $75,000 — British Columbia and the Northwest Territories swap places.',
    faq: [
      {
        question: 'How much is $100,000 after tax in Ontario?',
        answer:
          'A $100,000 salary nets $74,206 a year in Ontario in 2026, or $6,184 a month, after federal tax, Ontario tax, CPP/CPP2, and EI — an effective deduction rate of 25.8%.',
      },
      {
        question: 'Which province keeps the most of a $100,000 salary?',
        answer:
          'Nunavut. A $100,000 salary there nets $76,654 a year, a 23.3% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $100,000 salary?',
        answer:
          'Nova Scotia. The same $100,000 salary nets just $68,867 there, a 31.1% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $100,000 salary?',
        answer:
          'Outside Quebec, $5,770 combined — and at this income it is the maximum possible: $4,230.45 of base CPP, $416 of CPP2 (the second tier, which applies between the $74,600 and $85,000 earnings bands), and the maximum EI premium of $1,123.07, since $100,000 clears every 2026 ceiling. In Quebec it is $6,221 combined (maximum QPP, QPP2, and EI, plus $430 of QPIP, which is not yet at its own $103,000 ceiling) — the extra $451 is Quebec’s own parental insurance premium, which the rest of Canada does not pay.',
      },
      {
        question: 'Why does the province ranking change between $75,000 and $100,000?',
        answer:
          'At $75,000, British Columbia ranks third, behind Nunavut and the Northwest Territories. At $100,000, BC moves into second place, overtaking the Northwest Territories by about $169 a year. BC’s tax brackets stay flatter through the low-to-middle range and only climb at $100,728, right at the edge of this income, while the Northwest Territories’ rate structure rises more steadily across the same range — a small difference, but enough to flip the order.',
      },
      {
        question: 'What is the gap between the best and worst province on the same salary?',
        answer:
          '$7,787 a year, or about $649 a month, between Nunavut ($76,654) and Nova Scotia ($68,867) on an identical $100,000 salary — almost entirely explained by provincial tax, since federal tax and CPP/CPP2/EI are nearly the same everywhere.',
      },
    ],
    content: `
## A $100,000 salary is not the same paycheque everywhere

We already showed this at [$75,000](/blog/take-home-pay-75000-by-province-2026). The same holds at a rounder, more commonly searched number: $100,000 gross pay looks identical on an offer letter no matter where in Canada the job is, and what lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $100,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/CPP2 + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$76,654** | $6,388 | $13,302 | $4,275 | $5,770 | $23,346 | 23.3% |
| 2 | British Columbia | **$75,373** | $6,281 | $13,302 | $5,556 | $5,770 | $24,627 | 24.6% |
| 3 | Northwest Territories | **$75,204** | $6,267 | $13,302 | $5,724 | $5,770 | $24,796 | 24.8% |
| 4 | Yukon | **$74,998** | $6,250 | $13,302 | $5,931 | $5,770 | $25,002 | 25.0% |
| 5 | Alberta | **$74,459** | $6,205 | $13,302 | $6,470 | $5,770 | $25,542 | 25.5% |
| 6 | Ontario | **$74,206** | $6,184 | $13,302 | $6,723 | $5,770 | $25,794 | 25.8% |
| 7 | Saskatchewan | **$72,288** | $6,024 | $13,302 | $8,641 | $5,770 | $27,712 | 27.7% |
| 8 | Manitoba | **$71,445** | $5,954 | $13,302 | $9,484 | $5,770 | $28,555 | 28.6% |
| 9 | New Brunswick | **$71,215** | $5,935 | $13,302 | $9,714 | $5,770 | $28,785 | 28.8% |
| 10 | Newfoundland and Labrador | **$70,603** | $5,884 | $13,302 | $10,326 | $5,770 | $29,397 | 29.4% |
| 11 | Prince Edward Island | **$69,789** | $5,816 | $13,302 | $11,140 | $5,770 | $30,211 | 30.2% |
| 12 | Quebec | **$69,585** | $5,799 | $11,054 | $13,140 | $6,221 | $30,415 | 30.4% |
| 13 | Nova Scotia | **$68,867** | $5,739 | $13,302 | $12,062 | $5,770 | $31,133 | 31.1% |

The spread between the best and worst outcome on an identical salary is **$7,787 a year** — about $649 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$13,302** in every province except Quebec. CPP/CPP2 and EI don't move either, at **$5,770** everywhere except Quebec — and at this income, that figure is the maximum possible outside Quebec: $100,000 clears every 2026 ceiling, so every worker pays the full $4,230.45 of base CPP, the full $416 of CPP2, and the full $1,123.07 EI premium, regardless of province. The entire $7,787 spread between the best and worst province comes from provincial income tax, which ranges from **$4,275** in Nunavut to **$12,062** in Nova Scotia — close to a threefold difference on the same income.

The three territories and British Columbia take the least, because their tax brackets and basic personal amounts are more generous at this income level. Atlantic Canada and Quebec take the most, because their provincial brackets climb faster.

## The ranking isn't fixed — it shifts with income

At [$75,000](/blog/take-home-pay-75000-by-province-2026), the order running down from the top was Nunavut, Northwest Territories, British Columbia, Yukon, Alberta, Ontario. At $100,000, British Columbia and the Northwest Territories trade places: BC moves into second, ahead of the Northwest Territories, by about $169 a year.

The reason is bracket shape, not a bigger tax cut. BC's tax rate stays relatively flat through the low-to-middle range and only climbs again just past $100,728 — almost exactly the salary in this study — while the Northwest Territories' bracket structure rises more steadily across the same stretch of income. Push the salary from $75,000 to $100,000 and BC's provincial tax grows more slowly than the Northwest Territories' does, enough to flip two provinces that were in the opposite order 25,000 dollars lower. Nobody's bracket table changed; the salary used to compare them did.

## Quebec is a special case

Quebec workers pay **$2,248 less federal tax** on $100,000 than everyone else ($11,054 instead of $13,302) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay an extra **$451** into QPP/QPP2/EI and QPIP combined ($6,221 versus $5,770 outside Quebec), though QPIP itself ($430) hasn't hit its own $103,000 ceiling yet at this salary.

None of that saves Quebec workers money overall: **provincial tax in Quebec is the highest in the country** at $13,140 on a $100,000 salary, more than enough to offset the federal discount. Net result: $69,585 take-home, second-lowest in Canada.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependents, no other credits — so the 13 numbers are directly comparable to each other and to the [$75,000 version](/blog/take-home-pay-75000-by-province-2026) of this same study. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator). This is general information, not financial advice.
`,
  },
  {
    id: 'study-28',
    slug: 'ei-temporary-measures-extended-2027',
    title: 'EI Relief for Laid-Off Workers Extended to 2027: What It Is Actually Worth',
    subtitle:
      'On August 25, 2026, Ottawa extended three temporary EI relief measures inside a $7.5 billion tariff-support package, and added a fourth. Here is what each one is worth in dollars if you lose your job.',
    excerpt:
      'Three temporary EI measures that were due to expire October 10, 2026 were quietly extended into 2027 as part of an August 25 tariff-support package — the waived one-week wait is worth up to $729, and the extra 20 weeks for long-tenured workers up to $14,580.',
    metaTitle: 'EI Relief Extended to 2027: Worth Up To $14,580',
    metaDescription:
      'Ottawa extended EI tariff relief into 2027 in a $7.5B package (Aug 25, 2026). See what the waived wait and extra weeks are worth, by salary.',
    keywords: [
      'ei temporary measures 2027',
      'ei waiting period waiver 2027',
      'ei extended october 2027',
      'ei severance rules canada',
      'ei long-tenured workers extra weeks',
      'ei tariff support package',
    ],
    category: 'news',
    tags: ['EI', 'Employment Insurance', '2027', 'Tariffs'],
    publishedAt: '2026-10-11',
    readTime: 7,
    imageUrl: '/blog/covers/ei-temporary-measures-extended-2027.png',
    directAnswer:
      'On August 25, 2026, the federal government extended three temporary EI relief measures that were due to expire October 10, 2026, as part of a $7.5 billion tariff-support package. The one-week EI waiting-period waiver and the rule that stops severance and vacation pay from delaying benefits are both extended by one year, to claims that start by October 9, 2027. The extra 20 weeks of regular benefits for long-tenured workers (raising the maximum from 45 to 65 weeks) is extended by eight months, to claims that start by June 12, 2027. A new, separate measure also removes the EI penalty, for claims starting October 11, 2026 to October 9, 2027, for workers who voluntarily left a job, as long as their most recent job loss was through no fault of their own. The waived waiting week alone is worth up to $729 — the 2026 maximum weekly EI benefit — and the extra 20 weeks can be worth up to $14,580 to a long-tenured worker at the earnings ceiling.',
    faq: [
      {
        question: 'Did the EI tariff relief measures expire on October 10, 2026?',
        answer:
          "No. Three temporary EI measures were originally scheduled to expire October 10, 2026, but the federal government extended them on August 25, 2026, as part of a $7.5 billion support package for workers and businesses affected by U.S. tariffs. The one-week waiting-period waiver and the separation-earnings rule now cover claims that start by October 9, 2027; the extra 20 weeks for long-tenured workers cover claims that start by June 12, 2027. Some older articles still show the original October 10, 2026 date.",
      },
      {
        question: 'How much is the waived one-week EI waiting period worth?',
        answer:
          'Exactly one week of your EI benefit — 55% of your average insurable earnings, up to the 2026 weekly maximum of $729. At a $40,000 salary that is $423; at a $60,000 salary, $635; at $68,900 or more (the 2026 maximum insurable earnings), the full $729. Normally, EI claimants wait one unpaid week before payments start; this measure pays that first week too.',
      },
      {
        question: 'What are the extra 20 weeks for long-tenured workers worth?',
        answer:
          'Up to $14,580 for a worker at the 2026 maximum insurable earnings ($68,900), since the extension raises the maximum regular-benefit period from 45 weeks to 65 weeks — 20 extra weeks at the $729 weekly maximum. At a $50,000 salary, the 20 extra weeks are worth $10,580. To qualify as "long-tenured," you need to have received fewer than 36 weeks of regular or fishing benefits in the previous three years and to have paid at least 30% of the maximum annual EI premium in at least 7 of the previous 10 years.',
      },
      {
        question: 'How does severance pay normally affect EI, and what changed?',
        answer:
          'Normally, severance pay, pay in lieu of notice, and vacation pay owed on termination ("separation earnings") are allocated against your EI claim starting from your last day of work, which can delay your first payment by weeks or months depending on how large the payout is. The temporary measure, now extended to claims that start by October 9, 2027, stops separation earnings from being deducted from EI benefits at all, so benefits can begin right away regardless of any severance payout.',
      },
      {
        question: 'What is the new rule for workers who quit a job?',
        answer:
          'Announced August 25, 2026 as a new, one-year measure for claims starting October 11, 2026 to October 9, 2027, it removes the usual EI penalty for having voluntarily left a job, as long as your most recent job loss was through no fault of your own. In practice: if you quit one job and were then laid off from the next one, you are no longer disqualified from EI because of the earlier voluntary departure.',
      },
      {
        question: 'Do these measures apply in Quebec?',
        answer:
          "Yes. All four measures are part of the federal EI regular-benefits program, which covers Quebec workers the same way it covers the rest of Canada (Quebec's own QPIP program only replaces the maternity and parental portion of EI, not regular unemployment benefits).",
      },
    ],
    content: `
## The EI relief measures were not allowed to lapse — they were extended into 2027

Three temporary EI measures, introduced in 2025 to cushion the impact of U.S. tariffs on Canadian workers, were scheduled to expire on **October 10, 2026**. That deadline was in enough headlines that it is still easy to find articles saying the measures end this month.

They are not. On **August 25, 2026**, the federal government extended all three measures, and added a fourth, as part of a **$7.5 billion** support package for workers and businesses responding to the Canada–U.S. tariff dispute (announced alongside Canadian counter-tariffs on $27.6 billion of U.S. goods).

### What actually changed on August 25, 2026

| Measure | Original end date | New end date | Extension |
| --- | --- | --- | --- |
| One-week EI waiting period waived | October 10, 2026 | **Claims starting by October 9, 2027** | +1 year |
| Severance/vacation pay no longer delays EI | October 10, 2026 | **Claims starting by October 9, 2027** | +1 year |
| Extra 20 weeks for long-tenured workers (45 → 65 weeks max) | October 10, 2026 | **Claims starting by June 12, 2027** | +8 months |
| Voluntary-leave penalty removed (new) | — | **Claims starting October 11, 2026 to October 9, 2027** | new measure |

### What the waived waiting week is actually worth

Normally, every EI claimant serves one unpaid week before payments start. Waiving it is worth exactly one week of your EI benefit — 55% of your average insurable earnings, capped at the 2026 maximum insurable earnings of $68,900:

| Annual salary | Weekly EI benefit (55%, capped) | Value of the waived waiting week | Value of 20 extra weeks (long-tenured) |
| --- | --- | --- | --- |
| $40,000 | $423 | $423 | $8,460 |
| $50,000 | $529 | $529 | $10,580 |
| $60,000 | $635 | $635 | $12,700 |
| $68,900+ (2026 ceiling) | **$729** (max) | $729 | **$14,580** |

The extra 20 weeks only apply to "long-tenured workers" — those with fewer than 36 weeks of regular or fishing benefits in the previous three years, who paid at least 30% of the maximum annual EI premium in at least 7 of the previous 10 years. For someone who qualifies and is laid off near the earnings ceiling, that extension alone is worth more than $14,000.

### Severance no longer starts the clock

Under the normal rules, a severance package, pay in lieu of notice, or an accumulated vacation payout is treated as earnings and allocated against your claim starting from your last day of work — which can push your first EI payment back by weeks or months, depending on the size of the payout. The extended measure, now covering claims that start by October 9, 2027, stops that allocation entirely for qualifying claims, so benefits can start as soon as the (also-waived) waiting period clears, regardless of any lump sum from your employer.

### New: quitting one job no longer disqualifies you from EI at the next one

The fourth measure, introduced fresh on August 25, 2026, is not an extension — it is new. For claims starting October 11, 2026 to October 9, 2027, workers who voluntarily left a job are no longer penalized when applying for EI, as long as their most recent job loss was through no fault of their own. In plain terms: quit Job 1, take Job 2, get laid off from Job 2 — the voluntary departure from Job 1 no longer blocks your EI claim.

### What this doesn't change

None of this affects regular payroll deductions or your take-home pay while you're working — EI premiums are unchanged by this announcement. It only affects what you'd receive, and when, if you make an EI claim. For how much EI is deducted from your paycheque today, see [how much EI you pay in 2026](/blog/how-much-ei-will-i-pay-2026) and the confirmed [2027 EI premium rate](/blog/ei-premium-rate-2027), or check your full deduction breakdown with the [CPP/EI calculator](/cpp-ei-calculator).

## Sources & disclaimer

The $7.5 billion support package and the extension of the three temporary EI measures were confirmed in the Department of Finance Canada news release of August 25, 2026, [Canada announces targeted countermeasures and substantive support for workers and businesses in response to U.S. tariffs](https://www.canada.ca/en/department-finance/news/2026/08/canada-announces-targeted-countermeasures-and-substantive-support-for-workers-and-businesses-in-response-to-us-tariffs.html), cross-checked against the Government of Canada's temporary EI measures page (updated October 6, 2026), which gives the new claim-start dates. The original October 10, 2026 end dates come from the March 2026 ESDC release; the June 15, 2025 start date, the long-tenured-worker qualifying criteria, and the 2026 maximum insurable earnings ($68,900) and maximum weekly benefit ($729) are from the Government of Canada's [temporary EI measures](https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html) and [EI regular benefits](https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html) pages. Dollar values for the waived waiting week and extra weeks are CanPay Insights' own calculations (55% of insurable earnings, capped at $68,900, rounded to the nearest dollar) and assume a single claimant with no other insurable income. This is general information, not legal or financial advice — confirm your own situation with [Service Canada](https://www.canada.ca/en/services/benefits/ei.html).
`,
  },
  {
    id: 'study-29',
    slug: 'wage-growth-september-2026',
    title: 'Wages Grew 2.3% in September 2026 — But Canada Lost 68,000 Jobs and Unemployment Hit 6.5%',
    subtitle:
      "Statistics Canada's September Labour Force Survey shows wage growth speeding up from August's 2.0% even as the economy shed its steepest month of jobs since the spring and unemployment climbed back to where it started the year. We ran the new average wage through the CanPay Insights tax engine to see what it is worth after tax.",
    excerpt:
      'Average hourly wages rose 2.3% year-over-year in September 2026, up from 2.0% in August, even as employment fell by 68,000 and the unemployment rate climbed to 6.5% — back to its January level. Against the most recent 3.0% inflation reading, the after-tax real-wage gap narrowed to roughly $530 to $580 a year for a full-time worker on the national average wage, smaller than August\'s $700-plus gap.',
    metaTitle: 'September 2026: 68,000 Jobs Lost, Wages Up 2.3%',
    metaDescription:
      'Canada shed 68,000 jobs in September 2026 and unemployment hit 6.5%, even as wages grew 2.3%. See the after-tax real-wage gap by province.',
    keywords: [
      'canada wage growth september 2026',
      'statistics canada labour force survey september 2026',
      'canada jobs report september 2026',
      'canada unemployment rate 6.5 percent',
      'real wage growth canada 2026',
      'is my raise keeping up with inflation canada',
    ],
    category: 'news',
    tags: ['Wage Growth', 'Jobs Report', 'Inflation', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-10-12',
    readTime: 7,
    imageUrl: '/blog/covers/wage-growth-september-2026.png',
    directAnswer:
      "Canadian wages grew 2.3% year-over-year in September 2026 — up from 2.0% in August — even as the economy lost 68,000 jobs, its steepest monthly drop since the spring, and the unemployment rate rose to 6.5%, back to where it stood in January. Against the most recent inflation reading of 3.0% (August 2026, the latest available), that gap works out to roughly $530 to $580 a year in lost after-tax purchasing power for a full-time worker on the national average wage, narrower than August's gap of more than $700 because wage growth sped up while inflation held flat.",
    faq: [
      {
        question: 'How much did Canadian wages grow in September 2026?',
        answer:
          "Average hourly wages rose 2.3% year-over-year in September 2026, to $37.64 (up $0.86), according to Statistics Canada's Labour Force Survey released October 9, 2026. That is faster than August's 2.0% growth, though still slower than June's 3.3% or July's 2.8%.",
      },
      {
        question: 'What happened to jobs and unemployment in September 2026?',
        answer:
          'Employment fell by 68,000 (-0.3%), split almost evenly between full-time (-35,000) and part-time (-33,000) work — a much larger drop than the roughly 9,000-job gain economists had forecast. The unemployment rate rose 0.1 points to 6.5%, up from a two-year low of 6.4% in July and August, and back to the level it was at in January 2026. The employment rate fell to 60.6% (its second straight monthly decline) and the participation rate fell to 64.8%, the lowest outside 2020 since December 1997.',
      },
      {
        question: 'Where were the September 2026 job losses concentrated?',
        answer:
          'Losses were heaviest in Quebec (-49,000), British Columbia (-20,000), and Ontario (-20,000), while Alberta (+23,000), Newfoundland and Labrador (+1,800), and Prince Edward Island (+1,000) gained jobs. By industry, educational services lost 35,000 jobs, health care and social assistance lost 23,000 (its first monthly decline since December 2022), and manufacturing lost 13,000. The public sector lost 70,000 jobs, a fourth straight monthly decline, and self-employment fell by 23,000.',
      },
      {
        question: 'How does September wage growth compare to inflation?',
        answer:
          "Statistics Canada's most recent inflation reading, the August 2026 Consumer Price Index, put headline inflation at 3.0% year-over-year — unchanged from July; the September CPI is not due until October 19, 2026. If prices kept rising near that 3.0% pace through September, wages growing at 2.3% would leave a real (inflation-adjusted) gap of about 0.7 percentage points, worth roughly $530 to $580 a year in after-tax purchasing power for a full-time worker on the national average wage, depending on province — narrower than August's gap of more than $700 because wage growth accelerated while inflation held flat.",
      },
      {
        question: 'Is 6.5% unemployment a multi-year high?',
        answer:
          "No. The unemployment rate hit a recent peak of 6.9% in April 2026 before falling to 6.4% in July and August; September's 6.5% is back to where the rate stood in January 2026, not a new high. Economists characterized September's job losses as concentrated in non-trade-facing sectors (education, health care, public administration), making it premature to blame the decline directly on U.S. tariffs, though some noted it could mark the start of a slower hiring stretch rather than a one-month blip.",
      },
      {
        question: 'Where do these figures come from?',
        answer:
          "Wage and employment figures are from Statistics Canada's Labour Force Survey, September 2026, released October 9, 2026. The 3.0% inflation figure is from Statistics Canada's Consumer Price Index, August 2026 (the most recently available reading as of publication), released September 14, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only.",
      },
    ],
    content: `
## A bigger raise, a weaker job market

Statistics Canada's [Labour Force Survey for September 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.htm), released October 9, 2026, tells two different stories at once: wage growth sped up, and the job market took its worst month in a while.

### Key facts

- **Average hourly wages rose 2.3% year-over-year** in September, to **$37.64** (up $0.86) — faster than August's 2.0%, though still below June's 3.3% and July's 2.8%.
- **Employment fell by 68,000 (-0.3%)**, split almost evenly between full-time (-35,000) and part-time (-33,000) work. Economists had forecast a small gain of roughly 9,000 jobs.
- **The unemployment rate rose to 6.5%**, up from a two-year low of 6.4% in July and August, and back to its January 2026 level. It remains below April's recent peak of 6.9%.
- **The employment rate fell to 60.6%** (a second straight monthly decline) and the **participation rate fell to 64.8%**, its lowest level outside 2020 since December 1997.
- **The public sector lost 70,000 jobs**, a fourth straight monthly decline.
- **Losses were concentrated in Quebec (-49,000), BC (-20,000), and Ontario (-20,000)**, while Alberta (+23,000) and the Atlantic provinces of Newfoundland and Labrador (+1,800) and PEI (+1,000) gained jobs.

### Where the jobs were lost — and gained

| Province/sector | Change, September 2026 |
| --- | --- |
| Quebec | -49,000 (-1.1%) |
| British Columbia | -20,000 (-0.7%) |
| Ontario | -20,000 (-0.2%) |
| Manitoba | -4,400 (-0.6%) |
| Alberta | **+23,000 (+0.9%)** |
| Newfoundland and Labrador | **+1,800 (+0.7%)** |
| Prince Edward Island | **+1,000 (+1.0%)** |
| Educational services | -35,000 (-2.2%) |
| Health care & social assistance | -23,000 (-0.8%, first drop since Dec. 2022) |
| Manufacturing | -13,000 (-0.7%) |
| Self-employment | -23,000 (-0.8%) |
| Other services | **+17,000 (+2.1%)** |

KPMG economist Daniel Hyun cautioned it would be premature to blame the losses on U.S. tariffs, since most came from non-trade-facing sectors like education, health care, and public administration. The report was the Bank of Canada's last look at the labour market before its October 28, 2026 interest-rate decision.

## What the faster raise is worth after tax

Since September's Consumer Price Index will not be released until October 19, 2026, the most recent available inflation reading is August's **3.0%** year-over-year — unchanged from July. Using that as a stand-in for September, we ran the national average hourly wage (September 2025: $36.78; September 2026: $37.64) through the CanPay Insights tax engine for a full-time worker (2,080 hours/year) in every province, using 2026 federal and provincial tax rates, CPP/CPP2, and EI throughout, to isolate the wage effect from any tax-rate change.

| Province | Take-home Sep 2025 | Take-home Sep 2026 | Nominal after-tax gain | Needed to match 3.0% inflation | Real (after-inflation) gap |
| --- | --- | --- | --- | --- | --- |
| Nunavut | $59,865 | $61,110 | +$1,245 | $61,660 | -$551 |
| Northwest Territories | $58,786 | $60,003 | +$1,218 | $60,549 | -$546 |
| British Columbia | $58,746 | $59,979 | +$1,233 | $60,509 | -$529 |
| Yukon | $58,672 | $59,883 | +$1,211 | $60,432 | -$549 |
| Alberta | $58,364 | $59,557 | +$1,193 | $60,115 | -$557 |
| Ontario | $57,940 | $59,149 | +$1,208 | $59,679 | -$530 |
| Saskatchewan | $56,772 | $57,923 | +$1,151 | $58,475 | -$553 |
| New Brunswick | $56,047 | $57,171 | +$1,125 | $57,728 | -$557 |
| Manitoba | $55,987 | $57,133 | +$1,146 | $57,667 | -$533 |
| Newfoundland and Labrador | $55,674 | $56,790 | +$1,116 | $57,344 | -$554 |
| Prince Edward Island | $55,223 | $56,303 | +$1,080 | $56,880 | -$577 |
| Quebec | $54,881 | $55,971 | +$1,090 | $56,527 | -$556 |
| Nova Scotia | $54,329 | $55,408 | +$1,079 | $55,959 | -$551 |

*The real gap narrowed from August's roughly $714–$748 shortfall (national average wage) to about $529–$577 in September, because wage growth sped up from 2.0% to 2.3% while inflation held flat at 3.0%. This is illustrative: it assumes a full year's household budget inflates at the headline CPI rate, which will not match every worker's actual spending, and September's actual CPI print (due October 19, 2026) could land above or below 3.0%.*

## A report with two different headlines

1. **Hiring stalled hard.** September's 68,000-job drop followed a 41,700-job drop in August — the steepest two-month stretch of losses since the spring, and a clear miss against a forecast gain.
2. **The public sector kept shedding jobs.** Down 70,000 in September, the fourth consecutive monthly decline, with education and health care — normally stable public-sector fields — posting their first notable drops in years.
3. **But the raises got a little bigger.** Wage growth accelerated for the first time in three months, from June's 3.3% down to August's 2.0%, then back up to 2.3% in September.

## What it means for your own paycheque

The 2.3% figure is a national average across every wage level, industry, and province — it is not any one person's raise, and a weaker job market can make it harder to negotiate for more. If you are weighing a raise, a new offer, or the risk of a layoff, run the real numbers through the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what it is actually worth after federal tax, provincial tax, CPP, and EI, or use [compare provinces](/compare-provinces) to see how the same salary lands somewhere else. If a layoff is a real possibility, the temporary EI relief measures — including a waived one-week waiting period and extra weeks for long-tenured workers — were [extended into 2027](/blog/ei-temporary-measures-extended-2027). CPP and EI deduction rates for 2026 are covered in [how much CPP you'll pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you'll pay in 2026](/blog/how-much-ei-will-i-pay-2026). The August 2026 edition of this real-wage series, with that month's province-by-province figures, is available [here](/blog/wage-growth-slowdown-august-2026).

## Sources & disclaimer

Wage and employment figures, including the provincial and sector breakdowns, are from Statistics Canada's [Labour Force Survey, September 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.htm), released October 9, 2026. The 3.0% inflation figure is from Statistics Canada's [Consumer Price Index, August 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260914/dq260914a-eng.htm), released September 14, 2026 — the most recent CPI reading available as of publication, since the September 2026 CPI is not due until October 19, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-30',
    slug: 'take-home-pay-55000-by-province-2026',
    title: '$55,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $55,000 salary — close to a typical full-time wage — through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories.',
    excerpt:
      'A $55,000 salary nets $45,152 a year in Nunavut but only $41,523 in Nova Scotia — a $3,629 gap, almost all of it provincial tax. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $55,000 by Province (2026)',
    metaDescription:
      'A $55,000 salary nets $41,523 to $45,152 depending on province in 2026, a $3,629 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      'take home pay 55000 canada',
      '55000 salary after tax',
      'take home pay by province 2026',
      '55k salary canada tax',
      'salary after tax canada province comparison',
      'how much is 55000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-10-15',
    readTime: 6,
    imageUrl: '/blog/covers/take-home-pay-55000-by-province-2026.png',
    directAnswer:
      'A $55,000 salary nets between $41,523 (Nova Scotia) and $45,152 (Nunavut) after federal tax, provincial tax, CPP/QPP, and EI in 2026 — a $3,629 gap driven almost entirely by provincial income tax. Ontario nets $43,861 a year ($3,655 a month), British Columbia $44,203, Alberta $44,146, and Quebec $42,192. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row by row against the CRA’s payroll deduction tables.',
    faq: [
      {
        question: 'How much is $55,000 after tax in Ontario?',
        answer:
          'A $55,000 salary nets $43,861 a year in Ontario in 2026, or $3,655 a month, after federal tax, Ontario tax, CPP, and EI — an effective deduction rate of 20.3%.',
      },
      {
        question: 'Which province keeps the most of a $55,000 salary?',
        answer:
          'Nunavut. A $55,000 salary there nets $45,152 a year, a 17.9% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $55,000 salary?',
        answer:
          'Nova Scotia. The same $55,000 salary nets just $41,523 there, a 24.5% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $55,000 salary?',
        answer:
          'CPP and EI together come to $3,961 a year in every province except Quebec, where CPP is replaced by the Quebec Pension Plan and QPIP, totalling $4,196 — the extra $235 is Quebec’s own parental insurance premium, which the rest of Canada does not pay.',
      },
      {
        question: 'Why is federal tax lower in Quebec but take-home pay still near the bottom?',
        answer:
          'Quebec residents get a federal tax abatement worth $792 on a $55,000 salary, so federal tax is $3,840 instead of $4,632 everywhere else. But Quebec’s own provincial tax on that salary is $4,772, among the highest in Canada, which more than cancels out the abatement.',
      },
      {
        question: 'Does the provincial ranking change at a lower salary like $55,000 versus a higher one?',
        answer:
          'Slightly. At $75,000, the order from most to least take-home pay runs Nunavut, Northwest Territories, British Columbia, Yukon, Alberta, Ontario, Saskatchewan, New Brunswick, Manitoba, Newfoundland and Labrador, Prince Edward Island, Quebec, Nova Scotia. At $55,000, Yukon edges ahead of British Columbia, and Newfoundland and Labrador edges ahead of Manitoba, while Quebec moves ahead of Prince Edward Island — small reorderings caused by where each province sets its lower tax brackets and basic personal amount, but Nunavut and Nova Scotia stay at the top and bottom either way.',
      },
    ],
    content: `
## A $55,000 salary is not the same paycheque everywhere

Gross pay of $55,000 — close to a typical full-time wage in Canada — looks identical on an offer letter no matter where in Canada the job is. What lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $55,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/QPP + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$45,152** | $3,763 | $4,632 | $1,255 | $3,961 | $9,848 | 17.9% |
| 2 | Northwest Territories | **$44,430** | $3,702 | $4,632 | $1,978 | $3,961 | $10,570 | 19.2% |
| 3 | Yukon | **$44,290** | $3,691 | $4,632 | $2,118 | $3,961 | $10,710 | 19.5% |
| 4 | British Columbia | **$44,203** | $3,684 | $4,632 | $2,205 | $3,961 | $10,797 | 19.6% |
| 5 | Alberta | **$44,146** | $3,679 | $4,632 | $2,262 | $3,961 | $10,854 | 19.7% |
| 6 | Ontario | **$43,861** | $3,655 | $4,632 | $2,546 | $3,961 | $11,139 | 20.3% |
| 7 | Saskatchewan | **$43,188** | $3,599 | $4,632 | $3,219 | $3,961 | $11,812 | 21.5% |
| 8 | New Brunswick | **$42,795** | $3,566 | $4,632 | $3,612 | $3,961 | $12,205 | 22.2% |
| 9 | Newfoundland and Labrador | **$42,537** | $3,545 | $4,632 | $3,870 | $3,961 | $12,463 | 22.7% |
| 10 | Manitoba | **$42,453** | $3,538 | $4,632 | $3,954 | $3,961 | $12,547 | 22.8% |
| 11 | Quebec | **$42,192** | $3,516 | $3,840 | $4,772 | $4,196 | $12,808 | 23.3% |
| 12 | Prince Edward Island | **$42,167** | $3,514 | $4,632 | $4,240 | $3,961 | $12,833 | 23.3% |
| 13 | Nova Scotia | **$41,523** | $3,460 | $4,632 | $4,885 | $3,961 | $13,477 | 24.5% |

The spread between the best and worst outcome on an identical salary is **$3,629 a year** — about $300 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$4,632** in every province except Quebec. CPP and EI barely move either, at **$3,961** everywhere except Quebec. The entire $3,629 spread between the best and worst province comes from provincial income tax, which ranges from **$1,255** in Nunavut to **$4,885** in Nova Scotia — nearly a fourfold difference on the same income.

The three territories and British Columbia take the least, because their tax brackets and basic personal amounts are more generous at this income level. Atlantic Canada and Quebec take the most, because their provincial brackets climb faster and their basic personal amounts are smaller.

## Quebec is a special case

Quebec workers pay **$792 less federal tax** on $55,000 than everyone else ($3,840 instead of $4,632) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay **$235 more** into CPP/QPP and QPIP combined than the rest of Canada ($4,196 versus $3,961).

None of that saves Quebec workers money overall: **provincial tax in Quebec is $4,772** on a $55,000 salary, among the highest in the country, more than enough to offset the federal discount. Net result: $42,192 take-home, fourth-lowest in Canada.

## The ranking shifts slightly at lower income

This is not simply a scaled-down version of the $75,000 or $100,000 comparisons. At $75,000, the order from most to least take-home pay runs Nunavut, Northwest Territories, British Columbia, Yukon, Alberta, Ontario, Saskatchewan, New Brunswick, Manitoba, Newfoundland and Labrador, Prince Edward Island, Quebec, Nova Scotia. At $55,000, Yukon edges ahead of British Columbia, Newfoundland and Labrador edges ahead of Manitoba, and Quebec moves ahead of Prince Edward Island. Nunavut and Nova Scotia stay at the top and bottom of the list either way, but the middle of the pack reorders because each province sets its lowest tax bracket and basic personal amount differently — what matters most at $55,000 is not the same as what matters most at $75,000 or $100,000.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependants, no other credits — so the 13 numbers are directly comparable to each other. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For the same comparison at higher salaries, see [$75,000 by province](/blog/take-home-pay-75000-by-province-2026) and [$100,000 by province](/blog/take-home-pay-100000-by-province-2026). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator) and [EI Premium Rate for 2027](/blog/ei-premium-rate-2027). This is general information, not financial advice.
`,
  },
  {
    id: 'study-31',
    slug: 'canada-inflation-september-2026',
    title: "Canada's Inflation Jumped to 3.1% in September — Gas Prices Did Nearly All of the Damage",
    subtitle:
      "Statistics Canada's September Consumer Price Index shows headline inflation accelerating for a second straight month, almost entirely because of a 27.8% jump in gasoline prices, even as prices excluding gas kept cooling. We checked what the gap between September's wage growth and this inflation reading is actually costing take-home pay.",
    excerpt:
      "Canada's inflation rate climbed to 3.1% in September 2026, up from 3.0% in August, as gasoline prices surged 27.8% year over year. With wages up only 2.3% the same month, a full-time worker on the national average wage is now about $587 to $632 behind inflation after tax, depending on province.",
    metaTitle: 'Canada Inflation Hits 3.1% in September 2026',
    metaDescription:
      "Canada's CPI rose to 3.1% in September 2026 as gas jumped 27.8%. See the after-tax real-wage gap this creates in every province.",
    keywords: [
      'canada inflation september 2026',
      'cpi september 2026 canada',
      'canada inflation rate today',
      'gas prices inflation canada 2026',
      'real wage gap canada 2026',
      'is my raise keeping up with inflation canada',
    ],
    category: 'news',
    tags: ['Inflation', 'CPI', 'Real Wages', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-10-19',
    readTime: 7,
    imageUrl: '/blog/covers/canada-inflation-september-2026.png',
    directAnswer:
      "Canada's Consumer Price Index rose 3.1% year over year in September 2026, Statistics Canada reported on October 19, 2026, up from 3.0% in August and driven mainly by a 27.8% jump in gasoline prices. Inflation excluding gasoline actually eased, to 2.2% from 2.4%. Against September's 2.3% wage growth, a full-time worker on the national average wage is now losing roughly $587 to $632 a year in after-tax purchasing power, depending on province.",
    faq: [
      {
        question: "What is Canada's inflation rate for September 2026?",
        answer:
          "Canada's headline Consumer Price Index rose 3.1% year over year in September 2026, Statistics Canada reported on October 19, 2026 — up from 3.0% in August. Prices rose 0.1% month over month, or 0.4% on a seasonally adjusted basis.",
      },
      {
        question: 'Why did inflation accelerate in September?',
        answer:
          "Gasoline did nearly all of it: pump prices jumped 27.8% year over year, up from 22.8% in August, and energy overall rose 19.0% (from 15.4%), with fuel oil and other fuels up 57.8%. Excluding gasoline, CPI actually eased to 2.2% from 2.4%, and food bought in stores slowed to 1.7% growth, its slowest pace since May 2024.",
      },
      {
        question: 'Is underlying inflation getting worse, or is this just gas prices?',
        answer:
          "Mostly gas. CPI excluding gasoline slowed to 2.2% in September from 2.4% in August, and grocery inflation slowed too. September's acceleration was concentrated in categories tied to oil and fuel prices, which move up and down month to month more than the rest of the basket.",
      },
      {
        question: "How much is September's inflation costing my paycheque?",
        answer:
          "Statistics Canada's Labour Force Survey put September wage growth at 2.3% year over year, 0.8 percentage points behind the 3.1% CPI reading. Running the same national average hourly wage ($36.78 in September 2025, $37.64 in September 2026) through the CanPay Insights tax engine for a full-time worker (2,080 hours/year) in every province, the after-tax, inflation-adjusted shortfall is roughly $587 to $632 a year depending on province — wider than the $529–$577 estimate CanPay Insights published on October 12 using August's 3.0% rate as a placeholder, because the actual September print came in hotter.",
      },
      {
        question: "Does this affect the Bank of Canada's October 28 interest rate decision?",
        answer:
          "September's CPI, released October 19, 2026, is the last inflation reading the Bank of Canada will see before its October 28, 2026 announcement; the next CPI report is not due until mid-November. CanPay Insights does not forecast monetary policy — this article reports the inflation data and what it costs take-home pay, not a rate prediction.",
      },
    ],
    content: `
## Gasoline did nearly all of the damage

Statistics Canada's [Consumer Price Index for September 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.htm), released October 19, 2026, puts headline inflation at **3.1% year over year**, up from 3.0% in August — the second straight monthly acceleration. Prices rose 0.1% month over month, or 0.4% on a seasonally adjusted basis.

### Key facts

- **Headline CPI rose 3.1% year over year**, up from 3.0% in August.
- **Gasoline jumped 27.8% year over year**, up from 22.8% in August — the single biggest driver of the acceleration.
- **Energy overall rose 19.0%** (from 15.4%), and **fuel oil and other fuels rose 57.8%** (from 43.7%).
- **Excluding gasoline, CPI actually eased to 2.2%** from 2.4% in August.
- **Food purchased from stores slowed to 1.7%**, its slowest pace since May 2024.
- **Shelter costs rose 1.8%** (from 1.5%), with rent up 2.8% (unchanged) and mortgage interest costs still down 0.2% year over year.

### What got more expensive, and what didn't

| Category | September 2026 (YoY) | August 2026 (YoY) |
| --- | --- | --- |
| Headline CPI | **3.1%** | 3.0% |
| CPI excluding gasoline | 2.2% | 2.4% |
| Gasoline | **+27.8%** | +22.8% |
| Energy (all) | +19.0% | +15.4% |
| Fuel oil & other fuels | +57.8% | +43.7% |
| Shelter | +1.8% | +1.5% |
| Rent | +2.8% | +2.8% |
| Mortgage interest cost | -0.2% | -0.2% |
| Food purchased from stores | +1.7% | +2.8% |

The pattern is clear: almost everything tied to oil and fuel got sharply more expensive, while the rest of the basket — including groceries — kept cooling. That is why the headline number rose even as the "excluding gasoline" measure StatCan highlights fell.

## What September's inflation is costing your paycheque

Statistics Canada's [Labour Force Survey for September](https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.htm), released October 9, 2026, put average hourly wage growth at **2.3% year over year** — 0.8 percentage points behind this inflation reading. On October 12, CanPay Insights ran that wage data through the CanPay tax engine using August's 3.0% CPI as a stand-in for September, since the real number was not out yet. Now that it is, here is the same calculation with the actual number: September's CPI came in at 3.1%. The table below uses that figure for a full-time worker (2,080 hours/year) on the national average wage ($36.78/hour in September 2025, $37.64/hour in September 2026) in every province, holding 2026 federal and provincial tax rates, CPP/CPP2, and EI constant throughout so only the wage changes:

| Province | Take-home, Sept 2026 | Nominal after-tax gain | Needed to match 3.1% inflation | Real (after-inflation) gap |
| --- | --- | --- | --- | --- |
| Nunavut | $61,110 | +$1,245 | $61,721 | -$611 |
| Northwest Territories | $60,003 | +$1,217 | $60,608 | -$605 |
| British Columbia | $59,979 | +$1,233 | $60,567 | -$588 |
| Yukon | $59,883 | +$1,211 | $60,491 | -$608 |
| Alberta | $59,557 | +$1,193 | $60,173 | -$616 |
| Ontario | $59,149 | +$1,209 | $59,736 | -$587 |
| Saskatchewan | $57,923 | +$1,151 | $58,532 | -$609 |
| New Brunswick | $57,171 | +$1,124 | $57,784 | -$613 |
| Manitoba | $57,133 | +$1,146 | $57,723 | -$590 |
| Newfoundland and Labrador | $56,790 | +$1,116 | $57,400 | -$610 |
| Prince Edward Island | $56,303 | +$1,080 | $56,935 | **-$632** |
| Quebec | $55,971 | +$1,090 | $56,582 | -$611 |
| Nova Scotia | $55,408 | +$1,079 | $56,013 | -$605 |

*This is illustrative: it assumes a full year's household budget inflates at the headline CPI rate, which will not match every worker's actual spending — someone who drives a lot felt September harder than someone who doesn't. The "needed" column is each province's September 2025 take-home pay multiplied by 1.031, the actual CPI reading; the gap is the actual September 2026 take-home pay minus that figure.*

## A gap wider than first estimated

The real-wage shortfall now runs from **-$587 in Ontario to -$632 in Prince Edward Island**, compared with the **-$529 to -$577** range CanPay Insights published on October 12 using August's 3.0% rate as a placeholder for September. The difference — roughly $55 to $60 a year, depending on province — is exactly what you'd expect from inflation coming in a tenth of a point hotter than assumed (3.1% actual versus 3.0% assumed) while wage growth held at 2.3%. It is a small revision, but it moves in one direction only: worse for take-home pay, not better.

## The last data point before the Bank of Canada's October decision

September's CPI, released October 19, 2026, is the final inflation reading the Bank of Canada will see before its **October 28, 2026** interest rate announcement — the next CPI report is not due until mid-November. This article reports the inflation data and what it costs take-home pay; it does not forecast what the Bank of Canada will do with it.

## What it means for your own paycheque

The 3.1% figure is a national average across every household's actual spending — if you drive often or heat with oil, September likely cost you more than that; if you don't, less. If a raise or new offer is in front of you, run the real numbers through the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what it is worth after federal tax, provincial tax, CPP, and EI, or use [compare provinces](/compare-provinces) to see how the same salary lands somewhere else. For the wage and jobs data behind September's real-wage estimate, see [wages grew 2.3% in September 2026](/blog/wage-growth-september-2026). CPP and EI deduction rates for 2026 are covered in [how much CPP you'll pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you'll pay in 2026](/blog/how-much-ei-will-i-pay-2026).

## Sources & disclaimer

Inflation figures are from Statistics Canada's [Consumer Price Index, September 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.htm), released October 19, 2026. Wage and employment figures are from Statistics Canada's [Labour Force Survey, September 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.htm), released October 9, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-32',
    slug: 'take-home-pay-65000-by-province-2026',
    title: '$65,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $65,000 salary — a common round number for early- and mid-career workers — through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories. Here is what is actually left to spend.',
    excerpt:
      'A $65,000 salary nets $52,092 a year in Nunavut but only $47,626 in Nova Scotia — a $4,466 gap, almost all of it provincial tax. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $65,000 by Province (2026)',
    metaDescription:
      'A $65,000 salary nets $47,626 to $52,092 depending on province in 2026, a $4,466 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      'take home pay 65000 canada',
      '65000 salary after tax',
      'take home pay by province 2026',
      '65k salary canada tax',
      'salary after tax canada province comparison',
      'how much is 65000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-10-22',
    readTime: 6,
    imageUrl: '/blog/covers/take-home-pay-65000-by-province-2026.png',
    directAnswer:
      'A $65,000 salary nets between $47,626 (Nova Scotia) and $52,092 (Nunavut) after federal tax, provincial tax, CPP/QPP, and EI in 2026 — a $4,466 gap driven almost entirely by provincial income tax. Ontario nets $50,556 a year ($4,213 a month), British Columbia $51,044, Alberta $50,910, and Quebec $48,180. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row-by-row against the CRA’s payroll deduction tables.',
    faq: [
      {
        question: 'How much is $65,000 after tax in Ontario?',
        answer:
          'A $65,000 salary nets $50,556 a year in Ontario in 2026, or $4,213 a month, after federal tax, Ontario tax, CPP, and EI — an effective deduction rate of 22.2%.',
      },
      {
        question: 'Which province keeps the most of a $65,000 salary?',
        answer:
          'Nunavut. A $65,000 salary there nets $52,092 a year, a 19.9% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $65,000 salary?',
        answer:
          'Nova Scotia. The same $65,000 salary nets just $47,626 there, a 26.7% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $65,000 salary?',
        answer:
          'CPP and EI together come to $4,719 a year in every province except Quebec, where CPP is replaced by the Quebec Pension Plan and QPIP, totalling $4,999 — the extra $280 is Quebec’s own parental insurance premium, which the rest of Canada does not pay.',
      },
      {
        question: 'Why is federal tax lower in Quebec but take-home pay still the lowest among nearby provinces?',
        answer:
          'Quebec residents get a federal tax abatement worth $1,073 on a $65,000 salary, so federal tax is $5,234 instead of $6,307 everywhere else. But Quebec’s own provincial tax on that salary is $6,587, among the highest in Canada, which more than cancels out the abatement — Quebec nets $48,180, less than Ontario, BC, Alberta, and every other province except Nova Scotia and PEI.',
      },
      {
        question: 'What is the gap between the best and worst province on the same salary?',
        answer:
          '$4,466 a year, or about $372 a month, between Nunavut ($52,092) and Nova Scotia ($47,626) on an identical $65,000 salary — almost entirely explained by provincial tax, since federal tax and CPP/EI are nearly the same everywhere.',
      },
    ],
    content: `
## A $65,000 salary is not the same paycheque everywhere

Gross pay of $65,000 — a common round number for early- and mid-career workers across Canada — looks identical on an offer letter no matter where in Canada the job is. What lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $65,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/QPP + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$52,092** | $4,341 | $6,307 | $1,882 | $4,719 | $12,908 | 19.9% |
| 2 | Northwest Territories | **$51,184** | $4,265 | $6,307 | $2,790 | $4,719 | $13,816 | 21.3% |
| 3 | Yukon | **$51,113** | $4,259 | $6,307 | $2,861 | $4,719 | $13,887 | 21.4% |
| 4 | British Columbia | **$51,044** | $4,254 | $6,307 | $2,930 | $4,719 | $13,956 | 21.5% |
| 5 | Alberta | **$50,910** | $4,242 | $6,307 | $3,065 | $4,719 | $14,090 | 21.7% |
| 6 | Ontario | **$50,556** | $4,213 | $6,307 | $3,419 | $4,719 | $14,444 | 22.2% |
| 7 | Saskatchewan | **$49,588** | $4,132 | $6,307 | $4,387 | $4,719 | $15,412 | 23.7% |
| 8 | New Brunswick | **$49,038** | $4,086 | $6,307 | $4,936 | $4,719 | $15,962 | 24.6% |
| 9 | Manitoba | **$48,829** | $4,069 | $6,307 | $5,145 | $4,719 | $16,171 | 24.9% |
| 10 | Newfoundland and Labrador | **$48,726** | $4,060 | $6,307 | $5,248 | $4,719 | $16,274 | 25.0% |
| 11 | Prince Edward Island | **$48,463** | $4,039 | $6,307 | $5,511 | $4,719 | $16,537 | 25.4% |
| 12 | Quebec | **$48,180** | $4,015 | $5,234 | $6,587 | $4,999 | $16,820 | 25.9% |
| 13 | Nova Scotia | **$47,626** | $3,969 | $6,307 | $6,348 | $4,719 | $17,374 | 26.7% |

The spread between the best and worst outcome on an identical salary is **$4,466 a year** — about $372 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$6,307** in every province except Quebec. CPP and EI barely move either, at **$4,719** everywhere except Quebec. The entire $4,466 spread between the best and worst province comes from provincial income tax, which ranges from **$1,882** in Nunavut to **$6,348** in Nova Scotia — more than a threefold difference on the same income.

The three territories, British Columbia, and Alberta take the least, because their tax brackets and basic personal amounts are more generous at this income level. Atlantic Canada and Quebec take the most, because their provincial brackets climb faster.

## Quebec is a special case

Quebec workers pay **$1,073 less federal tax** on $65,000 than everyone else ($5,234 instead of $6,307) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay **$280 more** into CPP/QPP and QPIP combined than the rest of Canada ($4,999 versus $4,719).

None of that saves Quebec workers money overall: **provincial tax in Quebec is $6,587** on a $65,000 salary, among the highest in Canada, more than enough to offset the federal discount. Net result: $48,180 take-home — less than every other province except Nova Scotia and Prince Edward Island.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependents, no other credits — so the 13 numbers are directly comparable to each other and to the [$75,000](/blog/take-home-pay-75000-by-province-2026) and [$55,000](/blog/take-home-pay-55000-by-province-2026) versions of this same study. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For the same comparison at other salaries, see [$55,000 by province](/blog/take-home-pay-55000-by-province-2026), [$75,000 by province](/blog/take-home-pay-75000-by-province-2026), and [$100,000 by province](/blog/take-home-pay-100000-by-province-2026). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator) and [EI Premium Rate for 2027](/blog/ei-premium-rate-2027). This is general information, not financial advice.
`,
  },
  {
    id: 'study-33',
    slug: 'take-home-pay-85000-by-province-2026',
    title: '$85,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $85,000 salary through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories. Here is what is actually left to spend.',
    excerpt:
      'A $85,000 salary nets $65,779 a year in Nunavut but only $59,455 in Nova Scotia — a $6,324 gap, almost all of it provincial tax. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $85,000 by Province (2026)',
    metaDescription:
      'A $85,000 salary nets $59,455 to $65,779 depending on province in 2026, a $6,324 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      'take home pay 85000 canada',
      '85000 salary after tax',
      'take home pay by province 2026',
      '85k salary canada tax',
      'salary after tax canada province comparison',
      'how much is 85000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-10-26',
    readTime: 6,
    imageUrl: '/blog/covers/take-home-pay-85000-by-province-2026.png',
    directAnswer:
      'A $85,000 salary nets between $59,455 (Nova Scotia) and $65,779 (Nunavut) after federal tax, provincial tax, CPP/QPP, and EI in 2026 — a $6,324 gap driven almost entirely by provincial income tax. Ontario nets $63,679 a year ($5,307 a month), British Columbia $64,603, Alberta $64,034, and Quebec $60,060. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row by row against the CRA’s payroll deduction tables.',
    faq: [
      {
        question: 'How much is $85,000 after tax in Ontario?',
        answer:
          'A $85,000 salary nets $63,679 a year in Ontario in 2026, or $5,307 a month, after federal tax, Ontario tax, CPP, and EI — an effective deduction rate of 25.1%.',
      },
      {
        question: 'Which province keeps the most of a $85,000 salary?',
        answer:
          'Nunavut. A $85,000 salary there nets $65,779 a year, a 22.6% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $85,000 salary?',
        answer:
          'Nova Scotia. The same $85,000 salary nets just $59,455 there, a 30.1% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $85,000 salary?',
        answer:
          'CPP and EI together come to $5,770 a year in every province except Quebec, where CPP is replaced by the Quebec Pension Plan and QPIP, totalling $6,157 — the extra $387 is Quebec’s own parental insurance premium, which the rest of Canada does not pay.',
      },
      {
        question: 'Why is federal tax lower in Quebec but take-home pay still the lowest?',
        answer:
          'Quebec residents get a federal tax abatement worth $1,733 on a $85,000 salary, so federal tax is $8,494 instead of $10,227 everywhere else. But Quebec’s own provincial tax on that salary is $10,290, the highest in Canada, which more than cancels out the abatement.',
      },
      {
        question: 'What is the gap between the best and worst province on the same salary?',
        answer:
          '$6,324 a year, or about $527 a month, between Nunavut ($65,779) and Nova Scotia ($59,455) on an identical $85,000 salary — almost entirely explained by provincial tax, since federal tax and CPP/EI are nearly the same everywhere.',
      },
    ],
    content: `
## A $85,000 salary is not the same paycheque everywhere

Gross pay of $85,000 looks identical on an offer letter no matter where in Canada the job is. What lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $85,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/QPP + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$65,779** | $5,482 | $10,227 | $3,225 | $5,770 | $19,221 | 22.6% |
| 2 | British Columbia | **$64,603** | $5,384 | $10,227 | $4,401 | $5,770 | $20,397 | 24.0% |
| 3 | Northwest Territories | **$64,569** | $5,381 | $10,227 | $4,434 | $5,770 | $20,431 | 24.0% |
| 4 | Yukon | **$64,423** | $5,369 | $10,227 | $4,581 | $5,770 | $20,577 | 24.2% |
| 5 | Alberta | **$64,034** | $5,336 | $10,227 | $4,970 | $5,770 | $20,966 | 24.7% |
| 6 | Ontario | **$63,679** | $5,307 | $10,227 | $5,324 | $5,770 | $21,321 | 25.1% |
| 7 | Saskatchewan | **$62,238** | $5,186 | $10,227 | $6,766 | $5,770 | $22,762 | 26.8% |
| 8 | Manitoba | **$61,432** | $5,119 | $10,227 | $7,572 | $5,770 | $23,568 | 27.7% |
| 9 | New Brunswick | **$61,390** | $5,116 | $10,227 | $7,614 | $5,770 | $23,610 | 27.8% |
| 10 | Newfoundland and Labrador | **$60,977** | $5,081 | $10,227 | $8,027 | $5,770 | $24,023 | 28.3% |
| 11 | Prince Edward Island | **$60,354** | $5,030 | $10,227 | $8,650 | $5,770 | $24,646 | 29.0% |
| 12 | Quebec | **$60,060** | $5,005 | $8,494 | $10,290 | $6,157 | $24,940 | 29.3% |
| 13 | Nova Scotia | **$59,455** | $4,955 | $10,227 | $9,549 | $5,770 | $25,545 | 30.1% |

The spread between the best and worst outcome on an identical salary is **$6,324 a year** — about $527 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$10,227** in every province except Quebec. CPP and EI barely move either, at **$5,770** everywhere except Quebec. The entire $6,324 spread between the best and worst province comes from provincial income tax, which ranges from **$3,225** in Nunavut to **$10,290** in Quebec — more than a threefold difference on the same income.

The three territories and British Columbia take the least, because their tax brackets and basic personal amounts are more generous at this income level. Quebec and Atlantic Canada take the most, because their provincial brackets climb faster.

## Quebec is a special case

Quebec workers pay **$1,733 less federal tax** on $85,000 than everyone else ($8,494 instead of $10,227) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay **$387 more** into CPP/QPP and QPIP combined than the rest of Canada ($6,157 versus $5,770).

That federal break isn't enough: **provincial tax in Quebec is the highest in the country** at $10,290 on a $85,000 salary, more than cancelling out the federal abatement. Net result: $60,060 take-home — second-lowest in Canada, just ahead of Nova Scotia.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependents, no other credits — so the 13 numbers are directly comparable to each other and to the [$55,000](/blog/take-home-pay-55000-by-province-2026), [$65,000](/blog/take-home-pay-65000-by-province-2026), [$75,000](/blog/take-home-pay-75000-by-province-2026), and [$100,000](/blog/take-home-pay-100000-by-province-2026) versions of this same study. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For the same comparison at other salaries, see [$55,000 by province](/blog/take-home-pay-55000-by-province-2026), [$65,000 by province](/blog/take-home-pay-65000-by-province-2026), [$75,000 by province](/blog/take-home-pay-75000-by-province-2026), and [$100,000 by province](/blog/take-home-pay-100000-by-province-2026). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator) and [EI Premium Rate for 2027](/blog/ei-premium-rate-2027). This is general information, not financial advice.
`,
  },
  {
    id: 'study-34',
    slug: 'take-home-pay-45000-by-province-2026',
    title: '$45,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $45,000 salary — close to full-time minimum wage in several provinces — through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories.',
    excerpt:
      'A $45,000 salary nets $37,574 a year in Nunavut but only $34,997 in Nova Scotia — a $2,577 gap, almost all of it provincial tax. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $45,000 by Province (2026)',
    metaDescription:
      'A $45,000 salary nets $34,997 to $37,574 depending on province in 2026, a $2,577 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      'take home pay 45000 canada',
      '45000 salary after tax',
      'take home pay by province 2026',
      '45k salary canada tax',
      'salary after tax canada province comparison',
      'how much is 45000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-10-29',
    readTime: 6,
    imageUrl: '/blog/covers/take-home-pay-45000-by-province-2026.png',
    directAnswer:
      'A $45,000 salary nets between $34,997 (Nova Scotia) and $37,574 (Nunavut) after federal tax, provincial tax, CPP/QPP, and EI in 2026 — a $2,577 gap driven almost entirely by provincial income tax. Ontario nets $36,554 a year ($3,046 a month), British Columbia $36,872, Alberta $36,937, and Quebec $35,456. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row by row against the CRA’s payroll deduction tables.',
    faq: [
      {
        question: 'How much is $45,000 after tax in Ontario?',
        answer:
          'A $45,000 salary nets $36,554 a year in Ontario in 2026, or $3,046 a month, after federal tax, Ontario tax, CPP, and EI — an effective deduction rate of 18.8%.',
      },
      {
        question: 'Which province keeps the most of a $45,000 salary?',
        answer:
          'Nunavut. A $45,000 salary there nets $37,574 a year, a 16.5% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $45,000 salary?',
        answer:
          'Nova Scotia. The same $45,000 salary nets just $34,997 there, a 22.2% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $45,000 salary?',
        answer:
          'CPP and EI together come to $3,203 a year in every province except Quebec, where CPP is replaced by the Quebec Pension Plan and QPIP, totalling $3,393 — the extra $190 is Quebec’s own parental insurance premium, which the rest of Canada does not pay.',
      },
      {
        question: 'Why is federal tax lower in Quebec but take-home pay still near the bottom?',
        answer:
          'Quebec residents get a federal tax abatement worth $573 on a $45,000 salary, so federal tax is $2,765 instead of $3,338 everywhere else. But Quebec’s own provincial tax on that salary is $3,386, among the highest in Canada, which more than cancels out the abatement.',
      },
      {
        question: 'Does Alberta really beat British Columbia and Yukon at this income level?',
        answer:
          'Yes, narrowly. At $45,000, Alberta nets $36,937 a year — just $4 ahead of Yukon ($36,933) and $65 ahead of British Columbia ($36,872) — because Alberta’s basic personal amount and low starting bracket matter more at this income than at $75,000 or $100,000, where British Columbia, Yukon, and the Northwest Territories pull ahead of Alberta instead. Nunavut and Nova Scotia stay at the top and bottom of the list regardless of salary.',
      },
    ],
    content: `
## A $45,000 salary is not the same paycheque everywhere

Gross pay of $45,000 — close to what a full-time minimum-wage job pays in several provinces — looks identical on an offer letter no matter where in Canada the job is. What lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $45,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/QPP + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$37,574** | $3,131 | $3,338 | $886 | $3,203 | $7,426 | 16.5% |
| 2 | Northwest Territories | **$37,067** | $3,089 | $3,338 | $1,392 | $3,203 | $7,933 | 17.6% |
| 3 | Alberta | **$36,937** | $3,078 | $3,338 | $1,522 | $3,203 | $8,063 | 17.9% |
| 4 | Yukon | **$36,933** | $3,078 | $3,338 | $1,526 | $3,203 | $8,067 | 17.9% |
| 5 | British Columbia | **$36,872** | $3,073 | $3,338 | $1,587 | $3,203 | $8,128 | 18.1% |
| 6 | Ontario | **$36,554** | $3,046 | $3,338 | $1,905 | $3,203 | $8,446 | 18.8% |
| 7 | Saskatchewan | **$36,210** | $3,018 | $3,338 | $2,249 | $3,203 | $8,790 | 19.5% |
| 8 | Newfoundland and Labrador | **$35,962** | $2,997 | $3,338 | $2,497 | $3,203 | $9,038 | 20.1% |
| 9 | New Brunswick | **$35,815** | $2,985 | $3,338 | $2,645 | $3,203 | $9,185 | 20.4% |
| 10 | Manitoba | **$35,649** | $2,971 | $3,338 | $2,810 | $3,203 | $9,351 | 20.8% |
| 11 | Prince Edward Island | **$35,490** | $2,958 | $3,338 | $2,969 | $3,203 | $9,510 | 21.1% |
| 12 | Quebec | **$35,456** | $2,955 | $2,765 | $3,386 | $3,393 | $9,544 | 21.2% |
| 13 | Nova Scotia | **$34,997** | $2,916 | $3,338 | $3,462 | $3,203 | $10,003 | 22.2% |

The spread between the best and worst outcome on an identical salary is **$2,577 a year** — about $215 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$3,338** in every province except Quebec. CPP and EI barely move either, at **$3,203** everywhere except Quebec. The entire $2,577 spread between the best and worst province comes from provincial income tax, which ranges from **$886** in Nunavut to **$3,462** in Nova Scotia — nearly a fourfold difference on the same income.

The three territories, Alberta, and British Columbia take the least, because their tax brackets and basic personal amounts are more generous at this income level. Atlantic Canada and Quebec take the most, because their provincial brackets climb faster and their basic personal amounts are smaller.

## At this income, Alberta edges ahead of Yukon and BC

The order shifts at $45,000 in a way it doesn't at higher salaries. Alberta's $36,937 take-home narrowly beats Yukon's $36,933 — a gap of just $4 — and beats British Columbia's $36,872 outright, even though at $75,000 and $100,000 both Yukon and British Columbia pull well ahead of Alberta. The reason is where each province sets its basic personal amount and lowest tax bracket: Alberta's exemption matters disproportionately more at $45,000, a difference that shrinks and then reverses as income rises past the lower brackets.

## Quebec is a special case

Quebec workers pay **$573 less federal tax** on $45,000 than everyone else ($2,765 instead of $3,338) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay **$190 more** into CPP/QPP and QPIP combined than the rest of Canada ($3,393 versus $3,203).

None of that saves Quebec workers money overall: **provincial tax in Quebec is $3,386** on a $45,000 salary, among the highest in the country, more than enough to offset the federal discount. Net result: $35,456 take-home, second-lowest in Canada.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependants, no other credits — so the 13 numbers are directly comparable to each other and to the [$55,000](/blog/take-home-pay-55000-by-province-2026), [$65,000](/blog/take-home-pay-65000-by-province-2026), [$75,000](/blog/take-home-pay-75000-by-province-2026), [$85,000](/blog/take-home-pay-85000-by-province-2026), and [$100,000](/blog/take-home-pay-100000-by-province-2026) versions of this same study. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For the same comparison at higher salaries, see [$55,000 by province](/blog/take-home-pay-55000-by-province-2026), [$65,000 by province](/blog/take-home-pay-65000-by-province-2026), [$75,000 by province](/blog/take-home-pay-75000-by-province-2026), [$85,000 by province](/blog/take-home-pay-85000-by-province-2026), and [$100,000 by province](/blog/take-home-pay-100000-by-province-2026). For how minimum wage itself compares across provinces, see [Minimum Wage Take-Home Pay in Every Canadian Province](/blog/minimum-wage-take-home-pay-canada-2026). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator) and [EI Premium Rate for 2027](/blog/ei-premium-rate-2027). This is general information, not financial advice.
`,
  },
  {
    id: 'study-35',
    slug: 'federal-budget-2026-paycheque',
    title: 'Budget 2026 Lands November 5: What Already Changes Your Paycheque in 2027',
    subtitle:
      'Finance Minister Champagne tables Budget 2026 against a Parliamentary Budget Officer forecast of a $63.3-billion deficit — but the CPP, EI, and RRSP numbers that move your 2027 paycheque were already locked in months before anyone saw the budget.',
    excerpt:
      "Budget 2026 lands November 5 against a $63.3-billion deficit forecast. Independently of whatever is inside it, 2027's CPP rate cut, EI premium increase, and RRSP limit are already confirmed — only the TFSA number is still pending.",
    metaTitle: 'Budget 2026: Nov. 5, $63.3B Deficit, Your 2027 Paycheque',
    metaDescription:
      'Budget 2026 lands Nov. 5 amid a $63.3B deficit forecast. See what 2027 CPP, EI, RRSP, and TFSA numbers are already locked in for your paycheque.',
    keywords: [
      'budget 2026 canada',
      'when is the federal budget 2026',
      'budget 2026 date',
      'federal budget november 5 2026',
      'canada deficit 2026 2027',
      'budget 2026 paycheque',
    ],
    category: 'news',
    tags: ['Federal Budget', 'CRA', 'Payroll Deductions', '2027'],
    publishedAt: '2026-11-02',
    readTime: 7,
    imageUrl: '/blog/covers/federal-budget-2026-paycheque.png',
    directAnswer:
      'Budget 2026 will be tabled by Finance Minister François-Philippe Champagne on November 5, 2026, against a Parliamentary Budget Officer forecast of a $63.3-billion deficit for 2026-27, peaking at $70.2 billion in 2027-28. Separately from whatever the budget itself contains, several 2027 payroll numbers are already locked in: CPP\'s base rate falls to 4.75% for employees (saving up to $142.20 a year), the EI maximum employee premium rises $38.05 to $1,161.12, and the RRSP dollar limit climbs to $35,390 — only the expected $7,500 TFSA limit for 2027 still awaits official CRA confirmation.',
    faq: [
      {
        question: 'When is the 2026 federal budget, and who is tabling it?',
        answer:
          'Finance Minister François-Philippe Champagne will table Budget 2026 in the House of Commons on November 5, 2026 — his second budget under Prime Minister Mark Carney. The Department of Finance confirmed the date in a media advisory on October 20, 2026, describing it as a plan to build a more resilient economy "while making life more affordable for Canadians."',
      },
      {
        question: 'What is the federal deficit forecast going into Budget 2026?',
        answer:
          'The Parliamentary Budget Officer projected on October 20, 2026 that the federal deficit will be $63.3 billion for 2026-27 — smaller than the $71.8 billion it forecast back in June — before peaking at $70.2 billion in 2027-28. The PBO also trimmed its growth outlook to 0.9% real GDP growth for 2026 and 1.5% for 2027, citing new U.S. tariffs.',
      },
      {
        question: 'Will anything in Budget 2026 change my paycheque right away?',
        answer:
          'Almost certainly not immediately. Past measures that touched payroll took months to reach an actual paycheque: the federal tax cut to 14% needed a separate ways-and-means motion before it took effect, and the 2027 CPP rate cut needed a full bill (Bill C-30) plus sign-off from every provincial finance minister before it became law — eight months after it was first announced. Any new payroll measure in Budget 2026 would likely follow a similar path before it shows up in a deduction.',
      },
      {
        question: "What's already decided about my 2027 paycheque, regardless of what's in the budget?",
        answer:
          "Four things are already confirmed by law or by regulator, independent of Budget 2026: the CPP base rate falls from 4.95% to 4.75% for employees on January 1, 2027 (worth up to $142.20 a year, confirmed when Bill C-30 received Royal Assent on June 18, 2026); the EI premium rate rises to 1.64% with the earnings ceiling up to $70,800, pushing the maximum employee premium up $38.05 to $1,161.12 (confirmed by the Canada Employment Insurance Commission on September 14, 2026); and the RRSP dollar limit rises $1,580 to $35,390 (confirmed by the CRA on October 30, 2025).",
      },
      {
        question: 'Is the 2027 TFSA contribution limit confirmed yet?',
        answer:
          "No. The CRA has not yet announced the 2027 TFSA limit — it typically confirms the coming year's figure in the weeks around the budget each fall, and confirmed the current $7,000 limit for 2026 on December 1, 2025. The CPI-based indexing formula already points to $7,500, an increase several independent trackers have reached the same figure on, but it is not official until the CRA says so.",
      },
      {
        question: "What did last year's budget actually do for take-home pay?",
        answer:
          'Budget 2025, tabled a year earlier on November 4, 2025, confirmed the federal tax cut that lowered the lowest federal income tax bracket from 15% to 14%. Because the cut took effect mid-year on July 1, 2025, 2025 itself only saw a blended 14.5% rate — 2026 is the first full year at 14%, worth up to $420 back per person, or $840 for a two-income couple.',
      },
    ],
    content: `
## Budget day is November 5 — three days from today

On **October 20, 2026**, Finance Minister François-Philippe Champagne confirmed that **Budget 2026 will be tabled in the House of Commons on November 5, 2026** — his second budget as Prime Minister Mark Carney's finance minister. The Department of Finance's own media advisory frames it as a plan to build "a more independent and resilient economy" while "making life more affordable for Canadians." It names no specific tax or benefit changes; those stay unknown until Wednesday.

What is already public is the fiscal backdrop Champagne is working against. The same week, the **Parliamentary Budget Officer (PBO)** published an updated outlook projecting a **$63.3-billion deficit for 2026-27** — smaller than the $71.8 billion the PBO itself forecast back in June, but still large, and the PBO now expects the deficit to **peak at $70.2 billion in 2027-28** before narrowing. The PBO also trimmed its growth outlook, to real GDP growth of **0.9%** for 2026 and **1.5%** for 2027, both down from its June estimates, citing new U.S. tariffs.

None of that tells you what Budget 2026 will actually do to a paycheque — that depends on what Champagne announces. What's useful right now is what's *already* decided, by earlier legislation, formulas, or regulators, completely independent of whatever this budget contains.

## What's already locked in for your 2027 paycheque, budget or no budget

| Measure | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| CPP base rate (employee) | 4.95% | **4.75%** (2027) | −0.20 pp |
| Max CPP saving at $74,600+ income | — | **+$142.20/yr** (2027) | — |
| EI premium rate (employee) | 1.63% | **1.64%** (2027) | +0.01 pp |
| EI maximum insurable earnings | $68,900 | **$70,800** (2027) | +$1,900 |
| EI maximum employee premium | $1,123.07 | **$1,161.12** (2027) | +$38.05 |
| RRSP dollar limit | $33,810 | **$35,390** (2027) | +$1,580 |
| TFSA annual limit | $7,000 | **$7,500** (2027, expected) | +$500 |
| CPP earnings ceiling (YMPE) | $74,600 | Not yet announced | — |

Five of those eight rows are already law or already confirmed in writing by a regulator — months before Budget 2026 exists as a document. The CPP rate cut became law when **Bill C-30** received **Royal Assent on June 18, 2026**, after sign-off from every provincial finance minister. The EI numbers were confirmed by the **Canada Employment Insurance Commission on September 14, 2026**, through its own annual rate-setting process — a seven-year break-even mechanism entirely separate from the federal budget cycle. The RRSP limit was confirmed by the **CRA on October 30, 2025**, from a legislated formula tied to wage growth. None of it can be undone or changed by Wednesday's document.

## November isn't just budget day

Two other numbers that affect take-home pay traditionally land around this same time of year, and neither one is part of the budget itself. The CRA typically confirms the **following year's CPP earnings ceiling (the YMPE)** each November — the 2027 figure, needed to know exactly how much the CPP rate cut above is worth once contributions reach the ceiling, has not been published yet. Separately, the CRA typically confirms the coming year's **TFSA annual limit** around the same time each autumn; it confirmed the current $7,000 limit for 2026 on December 1, 2025. The CPI-based formula behind the TFSA number already points to **$7,500** for 2027, and outlets including The Globe and Mail have run the same calculation and landed on the same figure — but until the CRA says so, it's an expectation, not a fact. For the full detail on that calculation, see our [2027 TFSA and RRSP coverage](/blog/tfsa-rrsp-limits-2027).

## What the last budget actually did to a paycheque

It's worth remembering that a federal budget *can* move the needle on take-home pay — just not instantly. **Budget 2025**, tabled a year earlier on November 4, 2025, confirmed the federal tax cut that lowered the lowest federal income tax bracket from **15% to 14%**. That cut had actually been announced months earlier, in May 2025, and took effect mid-year on July 1, 2025 — which is why 2025 itself only delivered a blended **14.5%** rate. **2026 is the first full year at the lower 14% rate**, which is why it's worth the full **$420 per person** (or **$840** for a two-income couple) this year rather than last year. See [the full breakdown by salary](/blog/federal-tax-cut-2026).

The pattern repeats with the CPP rate cut above: announced in the Spring Economic Update on April 28, 2026, it still needed a full bill and eight months to become law before it takes effect on a 2027 paycheque. If Budget 2026 introduces something new that touches payroll deductions, the precedent suggests it is unlikely to show up before 2027 at the earliest — and CanPay Insights will cover the specifics once they're confirmed, not before.

## What to actually watch for on November 5

The honest answer, three days out, is that nobody outside government knows what Budget 2026 contains yet, and this article makes no attempt to guess. What's worth watching for, based on how recent budgets have touched take-home pay, are changes to federal tax bracket thresholds or rates, adjustments to income-tested benefits like the Canada Workers Benefit or the Canada Child Benefit, and any new payroll-adjacent measure that — like the CPP rate cut — would need its own legislation before it reaches a 2027 or later paycheque. We'll publish the specifics, sourced and run through the CanPay Insights tax engine, once the budget is actually tabled.

## See where you stand right now

None of the 2027 figures above change anything about this year's paycheque. For your exact 2026 take-home pay, use the [free take-home pay calculator](/), or the [CPP & EI calculator](/cpp-ei-calculator) to see this year's deductions broken out. For the confirmed 2027 changes in full detail, see [the CPP rate cut](/blog/cpp-contribution-rate-cut-2027), [the EI premium rate](/blog/ei-premium-rate-2027), and [the TFSA and RRSP limits](/blog/tfsa-rrsp-limits-2027).

## Sources & disclaimer

The November 5, 2026 budget date and its framing language are taken from the Department of Finance Canada's media advisory, ["Government of Canada to release Budget 2026 on November 5, 2026"](https://www.canada.ca/en/department-finance/news/2026/10/government-of-canada-to-release-budget-2026-on-november-5-2026.html) (October 20, 2026), cross-checked against contemporaneous reporting from CP24/CTV News and Advisor.ca. The Parliamentary Budget Officer's deficit and growth figures are from the PBO's October 20, 2026 economic and fiscal outlook, as reported by CP24/CTV News and Investment Executive. The CPP, EI, RRSP, and TFSA figures and their confirmation dates match CanPay Insights' own prior reporting on [the 2027 CPP rate cut](/blog/cpp-contribution-rate-cut-2027), [the 2027 EI premium rate](/blog/ei-premium-rate-2027), and [the 2027 TFSA and RRSP limits](/blog/tfsa-rrsp-limits-2027), each individually sourced to the relevant government announcement. This is general information, not financial advice; Budget 2026 itself had not been tabled at the time this article was published, and nothing here should be read as a prediction of its contents.
`,
  },
  {
    id: 'study-36',
    slug: 'take-home-pay-120000-by-province-2026',
    title: '$120,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $120,000 salary through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories — high enough that every CPP, CPP2, and EI ceiling is already maxed, and Quebec\'s own parental insurance premium finally hits its ceiling too.',
    excerpt:
      'A $120,000 salary nets $90,908 a year in Nunavut but only $81,167 in Nova Scotia — a $9,741 gap, almost all of it provincial tax. Yukon overtakes the Northwest Territories at this income, and New Brunswick overtakes Manitoba — ranking flips that do not happen at $100,000. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $120,000 by Province (2026)',
    metaDescription:
      'A $120,000 salary nets $81,167 to $90,908 depending on province in 2026, a $9,741 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      '120000 salary after tax canada',
      '120k salary after tax canada',
      'take home pay 120k canada',
      'take home pay by province 2026',
      '120k salary canada tax',
      'how much is 120000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-11-05',
    readTime: 7,
    imageUrl: '/blog/covers/take-home-pay-120000-by-province-2026.png',
    directAnswer:
      'A $120,000 salary nets between $81,167 (Nova Scotia) and $90,908 (Nunavut) after federal tax, provincial tax, CPP/CPP2, and EI in 2026 — a $9,741 gap driven almost entirely by provincial income tax. Ontario nets $87,343 a year ($7,279 a month), British Columbia $89,067, Alberta $88,258, and Quebec $81,829. These are CanPay Insights\' own 2026 calculations, from the same tax engine checked row by row against the CRA\'s payroll deduction tables — and at this income, every CPP, CPP2, and EI ceiling is already maxed out everywhere, so the entire provincial spread comes down to tax brackets alone.',
    faq: [
      {
        question: 'How much is $120,000 after tax in Ontario?',
        answer:
          'A $120,000 salary nets $87,343 a year in Ontario in 2026, or $7,279 a month, after federal tax, Ontario tax, CPP/CPP2, and EI — an effective deduction rate of 27.2%.',
      },
      {
        question: 'Which province keeps the most of a $120,000 salary?',
        answer:
          'Nunavut. A $120,000 salary there nets $90,908 a year, a 24.2% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $120,000 salary?',
        answer:
          'Nova Scotia. The same $120,000 salary nets just $81,167 there, a 32.4% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $120,000 salary?',
        answer:
          'Outside Quebec, $5,770 combined — the maximum possible in 2026, the same as at $100,000, since $120,000 clears every CPP, CPP2, and EI ceiling well below this income: $4,230.45 of base CPP, $416 of CPP2, and the maximum $1,123.07 EI premium. In Quebec it is $6,234 combined (maximum QPP, QPP2, and EI), plus $442.90 of QPIP — at $120,000, Quebec workers also reach QPIP\'s own $103,000 earnings ceiling for the first time in this series, versus $430 of a possible $442.90 at $100,000.',
      },
      {
        question: 'Why does the province ranking shift again at $120,000?',
        answer:
          'Two pairs trade places compared with $100,000. Yukon overtakes the Northwest Territories, by about $142 a year, and New Brunswick overtakes Manitoba, by about $114 a year. Both flips have the same cause as the British Columbia/Northwest Territories swap that happens between $75,000 and $100,000: provincial tax brackets that climb at different rates through this stretch of income, not a bigger tax break for either side.',
      },
      {
        question: 'What is the gap between the best and worst province on the same salary?',
        answer:
          '$9,741 a year, or about $812 a month, between Nunavut ($90,908) and Nova Scotia ($81,167) on an identical $120,000 salary — almost entirely explained by provincial tax, since federal tax and CPP/CPP2/EI are nearly the same everywhere at this income.',
      },
    ],
    content: `
## A $120,000 salary is not the same paycheque everywhere

We've shown this at [$75,000](/blog/take-home-pay-75000-by-province-2026) and [$100,000](/blog/take-home-pay-100000-by-province-2026). The same holds higher up the income scale: $120,000 gross pay looks identical on an offer letter no matter where in Canada the job is, and what lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $120,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/CPP2 + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$90,908** | $7,576 | $17,502 | $5,820 | $5,770 | $29,092 | 24.2% |
| 2 | British Columbia | **$89,067** | $7,422 | $17,502 | $7,661 | $5,770 | $30,933 | 25.8% |
| 3 | Yukon | **$88,963** | $7,414 | $17,502 | $7,766 | $5,770 | $31,037 | 25.9% |
| 4 | Northwest Territories | **$88,821** | $7,402 | $17,502 | $7,908 | $5,770 | $31,179 | 26.0% |
| 5 | Alberta | **$88,258** | $7,355 | $17,502 | $8,470 | $5,770 | $31,742 | 26.5% |
| 6 | Ontario | **$87,343** | $7,279 | $17,502 | $9,386 | $5,770 | $32,657 | 27.2% |
| 7 | Saskatchewan | **$85,587** | $7,132 | $17,502 | $11,141 | $5,770 | $34,413 | 28.7% |
| 8 | New Brunswick | **$83,930** | $6,994 | $17,502 | $12,798 | $5,770 | $36,070 | 30.1% |
| 9 | Manitoba | **$83,817** | $6,985 | $17,502 | $12,912 | $5,770 | $36,183 | 30.2% |
| 10 | Newfoundland and Labrador | **$83,242** | $6,937 | $17,502 | $13,486 | $5,770 | $36,758 | 30.6% |
| 11 | Prince Edward Island | **$82,146** | $6,846 | $17,502 | $14,582 | $5,770 | $37,854 | 31.5% |
| 12 | Quebec | **$81,829** | $6,819 | $14,560 | $17,377 | $6,234 | $38,171 | 31.8% |
| 13 | Nova Scotia | **$81,167** | $6,764 | $17,502 | $15,562 | $5,770 | $38,833 | 32.4% |

The spread between the best and worst outcome on an identical salary is **$9,741 a year** — about $812 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$17,502** in every province except Quebec. CPP/CPP2 and EI don't move either, at **$5,770** everywhere except Quebec — and at this income, that figure is already the maximum possible outside Quebec, exactly as it was at $100,000: every worker pays the full $4,230.45 of base CPP, the full $416 of CPP2, and the full $1,123.07 EI premium, regardless of province. The entire $9,741 spread between the best and worst province comes from provincial income tax, which ranges from **$5,820** in Nunavut to **$15,562** in Nova Scotia — close to a threefold difference on the same income.

The three territories, British Columbia, and Alberta take the least, because their tax brackets and basic personal amounts are more generous at this income level. Atlantic Canada and Quebec take the most, because their provincial brackets climb faster.

## The ranking isn't fixed — two swaps happen at $120,000

At [$100,000](/blog/take-home-pay-100000-by-province-2026), the order running down from the top was Nunavut, British Columbia, Northwest Territories, Yukon, Alberta, Ontario, Saskatchewan, Manitoba, New Brunswick. At $120,000, two pairs trade places: Yukon moves ahead of the Northwest Territories, and New Brunswick moves ahead of Manitoba.

Both flips are small in dollar terms. Yukon's lead over the Northwest Territories is about $142 a year, and New Brunswick's lead over Manitoba is about $114. Both have the same cause as the British Columbia/Northwest Territories swap that happens between $75,000 and $100,000 — provincial tax brackets climbing at different rates through a given stretch of income. Nobody's bracket table changed; the salary used to compare them did, again.

## Quebec's QPIP premium finally hits its own ceiling too

Quebec workers pay **$2,942 less federal tax** on $120,000 than everyone else ($14,560 instead of $17,502) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay an extra **$464** into QPP/QPP2/EI and QPIP combined ($6,234 versus $5,770 outside Quebec): $4,895 of QPP/QPP2, $896 of EI, and $443 of QPIP.

That QPIP figure is new in this series. At $100,000, Quebec workers paid $430 of QPIP — close to, but not quite at, its own $103,000 earnings ceiling. At $120,000, gross pay clears that ceiling, so QPIP is capped at its maximum **$442.90** for the first time in a CanPay Insights take-home pay comparison. From here up, every one of Quebec's payroll premiums — QPP, QPP2, EI, and QPIP — is fixed at its maximum, and any further income is taxed but no longer deducted for these programs.

None of it saves Quebec workers money overall: **provincial tax in Quebec is the highest in the country** at $17,377 on a $120,000 salary, more than enough to offset the federal discount. Net result: $81,829 take-home, second-lowest in Canada, just ahead of Nova Scotia.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependents, no other credits — so the 13 numbers are directly comparable to each other and to the [$100,000 version](/blog/take-home-pay-100000-by-province-2026) of this same study. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator). This is general information, not financial advice.
`,
  },
  {
    id: 'study-37',
    slug: 'budget-2026-workers-benefit-caregiver-credit',
    title: "Budget 2026: Workers Benefit Jumps to $1,859 as the Caregiver Credit Goes Refundable",
    subtitle:
      'Tabled November 5 against a $62.3-billion deficit, Budget 2026 enhances three benefits that reach a paycheque or a tax refund directly — the renamed "Build Canada Workers Benefit," a fully refundable Canada Caregiver Credit, and a one-time grocery top-up — all starting in 2027, none of it law yet.',
    excerpt:
      "Budget 2026 raises the maximum Canada Workers Benefit to $1,859 for singles and $3,143 for families starting the 2027 tax year, reaching 1.9 million low-income workers. The Canada Caregiver Credit becomes fully refundable for the first time, worth up to $1,260 for 585,000 caregivers. Here is exactly what changed, for whom, and when.",
    metaTitle: 'Budget 2026: Workers Benefit Jumps to $1,859',
    metaDescription:
      "Budget 2026 raises the Canada Workers Benefit to $1,859/$3,143 and makes the Caregiver Credit refundable up to $1,260, starting 2027.",
    keywords: [
      'build canada workers benefit',
      'canada workers benefit 2027',
      'canada caregiver credit refundable',
      'budget 2026 benefits',
      'canada groceries essentials benefit 2027',
      'budget 2026 deficit',
    ],
    category: 'news',
    tags: ['Federal Budget', 'CRA', 'Benefits', '2027'],
    publishedAt: '2026-11-09',
    readTime: 6,
    imageUrl: '/blog/covers/budget-2026-workers-benefit-caregiver-credit.png',
    directAnswer:
      "Budget 2026, tabled November 5, 2026, raises the maximum Canada Workers Benefit (renamed the \"Build Canada Workers Benefit\") to $1,859 for single workers and $3,143 for families starting the 2027 tax year, up from $1,665 and $2,869 for 2026 — reaching an estimated 1.9 million low-income workers, including 180,000 who get nothing from it today. The Canada Caregiver Credit becomes fully refundable for the first time starting in 2027, worth up to $1,260 a year for an estimated 585,000 caregivers, and a one-time 50% top-up to the Canada Groceries and Essentials Benefit — up to $339 for a single person and $679 for a couple with two children — lands in early 2027. None of this changes a 2026 paycheque, and all of it still needs to pass as legislation.",
    faq: [
      {
        question: 'What did Budget 2026 do to the Canada Workers Benefit?',
        answer:
          'Budget 2026, tabled November 5, 2026, renames the Canada Workers Benefit the "Build Canada Workers Benefit" and raises its maximum starting the 2027 tax year: to $1,859 for single workers without children (from $1,665 for 2026) and $3,143 for families (from $2,869). The minimum working income needed to start receiving it drops from $3,000 to $500, and the disability supplement\'s threshold drops from $1,150 to $200. Finance Canada estimates this reaches 1.9 million low-income workers, including 180,000 who get nothing from the benefit today, and lifts about 240,000 people out of poverty.',
      },
      {
        question: 'How much of that increase is just inflation indexing?',
        answer:
          "Some of it. Under the Canada Workers Benefit's existing indexing formula, the 2027 maximum would have climbed on its own to roughly $1,709 for singles and $2,943 for families just to keep pace with inflation. Budget 2026 goes further than that, to $1,859 and $3,143 — about $150 extra for singles and $200 extra for families beyond what indexing alone would have delivered.",
      },
      {
        question: 'What changed with the Canada Caregiver Credit?',
        answer:
          'Budget 2026 makes the Canada Caregiver Credit fully refundable starting with the 2027 tax year, worth up to $1,260 annually, indexed in future years. Because the credit was previously non-refundable, caregivers whose income was too low to owe tax got nothing from it. The government estimates 585,000 caregivers will now receive the credit, including about 180,000 who get no benefit from it today, lifting an estimated 15,000 people out of poverty.',
      },
      {
        question: 'What is the one-time Canada Groceries and Essentials Benefit top-up?',
        answer:
          'A one-time 50% increase to the 2026-27 benefit year, paid in early 2027 on top of the usual quarterly payments — worth up to $339 for a single person with no children and up to $679 for a couple with two children. It is separate from, and in addition to, the 25% increase to the underlying benefit amount that already took effect in July 2026.',
      },
      {
        question: 'Does any of this change my paycheque right now?',
        answer:
          "No. All three measures take effect for the 2027 tax year or later and arrive through a tax refund or a benefit payment, not payroll withholding — none of them touches a 2026 deduction. They are also still budget proposals, not law: they need to pass as legislation first, the same step the 2027 CPP rate cut needed eight months to clear last year. See what is already legally locked in for 2027 paycheques, independent of this budget, in [our pre-budget coverage](/blog/federal-budget-2026-paycheque).",
      },
      {
        question: "What is Budget 2026's deficit, and how does it compare to earlier estimates?",
        answer:
          "Finance Minister François-Philippe Champagne put the 2026-27 deficit at $62.3 billion — about $1 billion smaller than the Parliamentary Budget Officer's pre-budget estimate of $63.3 billion, and roughly $9.5 billion smaller than the PBO's original June forecast of $71.8 billion.",
      },
    ],
    content: `
## Budget 2026 landed November 5 — this time, with actual numbers

On **November 5, 2026**, Finance Minister François-Philippe Champagne tabled **Budget 2026** in the House of Commons, putting the federal deficit for 2026-27 at **$62.3 billion** — smaller than the Parliamentary Budget Officer's pre-budget estimate of $63.3 billion, and well below the PBO's original June forecast of $71.8 billion. [Our pre-budget coverage](/blog/federal-budget-2026-paycheque) laid out what was already legally locked in for 2027 paycheques regardless of what the budget said — the CPP rate cut, the EI premium increase, the RRSP limit. This article covers what the budget itself actually proposed on top of that: three measures that reach a paycheque or a tax refund directly. None of them changes a 2026 payroll deduction, and none of them is law yet — each still needs to pass as legislation before it takes effect.

## The Canada Workers Benefit becomes the "Build Canada Workers Benefit" — and gets bigger

The single biggest change for workers' take-home income is a rename and enhancement of the **Canada Workers Benefit (CWB)**, rebranded the **Build Canada Workers Benefit (BCWB)**, starting with the **2027 tax year**.

| Measure | 2026 (current) | 2027 (proposed) | Change |
| --- | --- | --- | --- |
| Max basic benefit, single worker | $1,665 | **$1,859** | +$194 |
| Max basic benefit, family | $2,869 | **$3,143** | +$274 |
| Minimum earnings to qualify | $3,000 | **$500** | &#8722;$2,500 |
| Disability supplement earnings threshold | $1,150 | **$200** | &#8722;$950 |
| Workers reached | ~current base | **1.9 million**, incl. 180,000 new | — |
| People lifted out of poverty | — | **~240,000** | — |

Some of that increase is ordinary inflation indexing, which would have happened with or without a budget: under the CWB's existing formula, the 2027 maximum would have climbed on its own to roughly **$1,709** for singles and **$2,943** for families. Budget 2026 goes further than that baseline, to $1,859 and $3,143 — a genuine enhancement of about $150 and $200 respectively, on top of indexing.

The bigger practical change for low-income workers may be the earnings threshold. Today you need **$3,000** of working income before the basic CWB starts phasing in; that drops to **$500**. The disability supplement's own threshold falls from $1,150 to $200. Together, Finance Canada estimates the changes reach **1.9 million** low-income workers — **180,000** of whom get nothing from the benefit as it exists today — and lift roughly **240,000 people** out of poverty.

One more change: advance payments (the quarterly ACWB instalments [covered in our 2026 CWB piece](/blog/canada-workers-benefit-payments-2026)) are being wound down. They drop starting in July 2027 and are eliminated entirely from the 2028 tax year onward, after which the full BCWB arrives as a lump sum once you file your return rather than in instalments through the year.

## The Canada Caregiver Credit becomes refundable for the first time

Budget 2026 also makes the **Canada Caregiver Credit** fully **refundable**, starting with the **2027 tax year**, worth up to **$1,260 annually** (indexed in future years for an adult dependant; a related amount applies for a spouse, common-law partner, or child under 18).

The credit has existed for years, but as a **non-refundable** credit it only reduced tax owing — a caregiver with income too low to owe tax got nothing from it at all, no matter how much caregiving they did. Making it refundable fixes that specific gap. The government estimates **585,000 caregivers** will receive the credit once it is refundable, including about **180,000** who currently get no benefit from it whatsoever, lifting an estimated **15,000 people** out of poverty.

## A one-time grocery top-up lands in early 2027

The third measure is narrower and temporary: a **one-time 50% top-up** to the **2026-27 Canada Groceries and Essentials Benefit** (the benefit that replaced the GST/HST credit in July 2026 — see [our coverage of that change](/blog/canada-groceries-essentials-benefit-2026)), paid in **early 2027** on top of the usual quarterly payments. It is worth up to **$339** for a single person with no children and up to **$679** for a couple with two children — on top of, not instead of, the 25% increase to the underlying benefit amount that already took effect in July 2026.

## None of this is law yet

Every figure above is a **budget proposal**, not a confirmed payroll or benefit change. Past budget measures that touched take-home income took months to become law: the 2027 CPP rate cut was announced in April 2026 and needed a full bill, Bill C-30, plus sign-off from every provincial finance minister, before receiving Royal Assent on June 18, 2026 — eight months start to finish. The Build Canada Workers Benefit, the refundable Caregiver Credit, and the grocery top-up all need to clear Parliament the same way before any of the numbers above land in an actual bank account. CanPay Insights will cover the specifics again once each measure is actually confirmed in force, not before.

## What this doesn't change

None of the three measures above adjusts a 2026 or 2027 payroll deduction — no change to CPP, EI, or federal/provincial tax withholding comes out of this budget. The 2027 numbers that already were locked in before the budget — the CPP rate cut, the EI premium increase, the RRSP dollar limit — are unaffected and covered in full in [our pre-budget article](/blog/federal-budget-2026-paycheque) and in the dedicated pieces on [the CPP rate cut](/blog/cpp-contribution-rate-cut-2027), [the EI premium rate](/blog/ei-premium-rate-2027), and [the TFSA and RRSP limits](/blog/tfsa-rrsp-limits-2027).

## See where you stand right now

For your exact 2026 take-home pay under today's rules, use the [free take-home pay calculator](/), or the [CPP & EI calculator](/cpp-ei-calculator) to see this year's deductions broken out on their own.

## Sources & disclaimer

The November 5, 2026 budget date, the $62.3-billion deficit figure, and the Build Canada Workers Benefit, Canada Caregiver Credit, and Canada Groceries and Essentials Benefit measures are drawn from the Department of Finance Canada's own "Budget 2026: Key Measures" backgrounder (canada.ca, November 2026), cross-checked against reporting from The Globe and Mail ("Budget 2026: Ottawa bets spending boost will deliver future economic gains") and Daily Hive ("Here's how Canada's 2026 federal budget could save you money"), both published November 5-6, 2026. The 2026 CWB baseline figures match CanPay Insights' own prior reporting in [our July 2026 Canada Workers Benefit piece](/blog/canada-workers-benefit-payments-2026), sourced to the CRA. All 2027 figures are budget proposals and not yet law; this is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-38',
    slug: 'cpp-2027-ceiling-confirmed',
    title: 'CRA Confirms the 2027 CPP Ceiling: $76,700 — But Your Maximum CPP Deduction Actually Falls to $4,209',
    subtitle:
      "The CRA quietly posted the missing number our earlier CPP rate-cut coverage was waiting on: the 2027 earnings ceiling is $76,700, up from $74,600. Because the base rate is also falling under Bill C-30, the maximum employee CPP deduction drops for the first time in years — to $4,209.00, down from $4,230.45.",
    excerpt:
      "The CRA has posted the 2027 CPP numbers: the earnings ceiling (YMPE) rises to $76,700 and the second ceiling (YAMPE) to $87,400, while the base contribution rate falls to 5.75% under the legislated rate cut. The result is unusual: the 2027 maximum base CPP deduction actually falls to $4,209.00, down from $4,230.45, even as the ceiling climbs. Here is exactly what that means by salary.",
    metaTitle: 'CPP 2027: Ceiling Hits $76,700, Max Drops to $4,209',
    metaDescription:
      'CRA confirms the 2027 CPP earnings ceiling at $76,700 — but the rate cut means the maximum CPP deduction falls to $4,209, down from $4,230.45 in 2026.',
    keywords: [
      'cpp 2027',
      'cpp maximum pensionable earnings 2027',
      'cpp ympe 2027',
      'cpp contribution rate 2027',
      'cpp2 yampe 2027',
      'how much cpp will i pay 2027',
    ],
    category: 'news',
    tags: ['CPP', 'CRA', 'Payroll', '2027'],
    publishedAt: '2026-11-12',
    readTime: 6,
    imageUrl: '/blog/covers/cpp-2027-ceiling-confirmed.png',
    directAnswer:
      "The Canada Revenue Agency has posted the 2027 CPP figures: the earnings ceiling (YMPE) rises to $76,700 from $74,600, and the second ceiling (YAMPE) rises to $87,400 from $85,000. Because the base CPP rate is also falling from 5.95% to 5.75% under the already-legislated Bill C-30 rate cut, the maximum base CPP deduction actually falls to $4,209.00 in 2027, down from $4,230.45 in 2026 — the first drop in years, even though the earnings ceiling went up. Including CPP2 (unchanged at 4% on earnings between the two ceilings), the combined maximum employee contribution falls slightly too, down from $4,646.45 to $4,637.00. Workers earning between $76,700 and $85,000 see the biggest dollar saving, $105.45; workers above $87,400 see the smallest, $9.45.",
    faq: [
      {
        question: 'What is the 2027 CPP earnings ceiling (YMPE)?',
        answer:
          "$76,700, up from $74,600 in 2026 — a $2,100 increase. This is the Year's Maximum Pensionable Earnings, the income level up to which the base CPP contribution applies. It is confirmed directly on the CRA's CPP contribution rates and maximums page on canada.ca, which now carries a 2027 row.",
      },
      {
        question: 'Why is the maximum CPP deduction going down if the earnings ceiling is going up?',
        answer:
          'Because two numbers moved in opposite directions, and the rate cut won. The ceiling (the amount of income CPP applies to) rose by $2,100, but the contribution rate fell from 5.95% to 5.75% under the rate cut Bill C-30 legislated for January 1, 2027. On the $73,200 of contributory earnings between the $3,500 exemption and the new $76,700 ceiling, 5.75% works out to $4,209.00 — about $21 less than the $4,230.45 that 5.95% produced on the smaller 2026 base. The rate cut outweighs the ceiling increase at every income level.',
      },
      {
        question: 'What is the CPP2 ceiling (YAMPE) for 2027, and does CPP2 change too?',
        answer:
          "The second ceiling (YAMPE) rises to $87,400 in 2027, up from $85,000. The CPP2 rate itself is unchanged — still 4% on earnings between the two ceilings for employees and employers, 8% for the self-employed — only the ceilings move. That puts the 2027 maximum CPP2 contribution at $428.00 (4% of the $10,700 band between $76,700 and $87,400), up from $416.00 in 2026, since the CPP2 band widened even though the rate stayed flat.",
      },
      {
        question: 'How much will I actually save on CPP in 2027 compared to 2026?',
        answer:
          "It depends on your salary. At $50,000 you save about $93.00 for the year; at $70,000, about $133.00. The saving is highest, down from the lower bands, at $105.45 for anyone earning between $76,700 and $85,000, because that band gets the full base-rate cut while paying noticeably less CPP2 than before. Above $87,400, where both years hit their total ceiling, the saving drops to its smallest value: $9.45 a year, because the wider 2027 CPP2 band claws back most of the base-rate saving at the very top.",
      },
      {
        question: 'Is this confirmed, or still a projection like the TFSA limit?',
        answer:
          "Confirmed, not projected. Unlike the 2027 TFSA limit (still an inflation-formula estimate as of this writing — see our [TFSA and RRSP coverage](/blog/tfsa-rrsp-limits-2027)), the 2027 CPP ceiling and rate are both posted directly on canada.ca: the earnings ceilings on the CRA's registered-plans YMPE/YAMPE table, and the exact dollar maximums on the CRA's own CPP contribution rates and maximums page, which carries the figures in a row explicitly marked \"New 2027.\"",
      },
      {
        question: 'Does any of this change my 2026 paycheque right now?',
        answer:
          "No. None of these figures apply until pay dated January 1, 2027 or later. Your 2026 CPP deduction stays at 5.95% up to the $74,600 ceiling, plus 4% CPP2 up to $85,000, exactly as it has been all year — see [how much CPP you pay in 2026](/blog/how-much-cpp-will-i-pay-2026) for the current-year numbers.",
      },
    ],
    content: `
## The number our own CPP rate-cut coverage was waiting on just landed

Back in the spring, Bill C-30 locked in a cut to the base CPP contribution rate, from 9.9% to 9.5% split between employer and employee (5.95% to 5.75% on the employee side), effective January 1, 2027. We covered that law in detail in [our piece on the 2027 CPP rate cut](/blog/cpp-contribution-rate-cut-2027) — but at the time, one number was still missing: the 2027 CPP earnings ceiling, which the CRA typically confirms each November and hadn't yet when that article was written. Our [federal budget preview](/blog/federal-budget-2026-paycheque) flagged the same gap on November 2.

That number is now posted. The CRA's CPP contribution rates and maximums page on canada.ca carries a row explicitly marked **"New 2027"**, and the registered-plans YMPE/YAMPE table confirms the same figures from a second angle:

| Figure | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| Earnings ceiling (YMPE) | $74,600 | **$76,700** | +$2,100 |
| Second ceiling (YAMPE) | $85,000 | **$87,400** | +$2,400 |
| Basic exemption | $3,500 | $3,500 | No change |
| Base contribution rate (employee) | 5.95% | **5.75%** | cut 0.20 pp |
| CPP2 rate (employee) | 4% | 4% | No change |
| Max base contribution (employee) | $4,230.45 | **$4,209.00** | &#8722;$21.45 |
| Max CPP2 contribution (employee) | $416.00 | **$428.00** | rose $12.00 |
| Max combined CPP + CPP2 (employee) | $4,646.45 | **$4,637.00** | &#8722;$9.45 |

## The counterintuitive part: the ceiling rose, but the maximum deduction fell

Normally, a higher earnings ceiling means a bigger maximum deduction — more income is subject to CPP, so the dollar cap climbs most years. Not this time. The ceiling climbed by $2,100, but the rate cut from 5.95% to 5.75% was large enough to more than offset it: 5.75% of the new $73,200 contributory-earnings band ($76,700 minus the $3,500 exemption) comes to **$4,209.00**, about $21 less than the $4,230.45 that 5.95% produced on the smaller 2026 band. This is the first year-over-year drop in the maximum base CPP contribution in recent memory — a direct, deliberate result of the rate cut, not an accident of indexing.

CPP2 moves the other way, but by less. The CPP2 rate itself didn't change — it's still 4% for employees and employers, 8% for the self-employed — but the band it applies to widened from $10,400 (between $74,600 and $85,000) to $10,700 (between $76,700 and $87,400), so the maximum CPP2 contribution rises from $416.00 to $428.00, a $12.00 increase. *(The CRA's CPP2-specific maximums page did not have a 2027 row at the time of writing; the $428.00 and $856.00 self-employed figures above are CanPay Insights' own calculation — 4% and 8% respectively of the confirmed $10,700 band between the two confirmed ceilings — not a figure quoted directly from a CRA table.)*

Net effect: the base-rate saving ($21.45) outweighs the CPP2 increase ($12.00), so the combined maximum CPP + CPP2 contribution still falls, from $4,646.45 to $4,637.00 — a $9.45 reduction for anyone earning at or above the top ceiling.

## What this is worth at your salary

The saving isn't the same for everyone. It grows as your income approaches the 2026 ceiling, peaks for a band of upper-middle earners, then shrinks again at the very top:

| Annual salary | 2026 CPP + CPP2 | 2027 CPP + CPP2 | Saving |
| --- | --- | --- | --- |
| $40,000 | $2,171.75 | $2,098.75 | $73.00 |
| $50,000 | $2,766.75 | $2,673.75 | $93.00 |
| $60,000 | $3,361.75 | $3,248.75 | $113.00 |
| $70,000 | $3,956.75 | $3,823.75 | $133.00 |
| $76,700 | $4,314.45 | $4,209.00 | **$105.45** |
| $85,000 | $4,646.45 (max) | $4,541.00 | **$105.45** |
| $87,400 or more | $4,646.45 (max) | $4,637.00 (max) | $9.45 |

*CPP + CPP2 for 2027 uses the confirmed 5.75% base rate on pensionable earnings between the $3,500 exemption and the YMPE, plus 4% CPP2 between the YMPE and the YAMPE. CPP + CPP2 for the prior year uses that year's 5.95% base rate and the same 4% CPP2 rate on its own ceilings. Figures assume a single employment income with no other CPP-exempt periods.*

The pattern has a simple explanation. Below the 2026 ceiling, only the rate cut is in play, so the saving grows steadily with income — roughly 20 cents of saving per $100 of pensionable earnings. Between $76,700 and $85,000, the saving hits its peak of $105.45: earners here get the full base-rate cut while still paying noticeably less CPP2 than before, because 2027's CPP2 doesn't start until $76,700 instead of $74,600. Above $87,400, both years are maxed out on every component, so the saving collapses to the smallest, flattest number in the table: $9.45, the net of the $21.45 base-rate saving and the $12.00 CPP2 increase.

## None of this touches a 2026 paycheque

Every figure above takes effect with pay dated January 1, 2027 or later. Your CPP deduction for the rest of 2026 stays exactly where it's been all year — 5.95% up to $74,600, plus 4% CPP2 up to $85,000. See [how much CPP you pay in 2026](/blog/how-much-cpp-will-i-pay-2026) for this year's numbers in full, or [how much EI you pay in 2026](/blog/how-much-ei-will-i-pay-2026) for the other payroll deduction that moves independently of CPP (EI's own 2027 rate, already confirmed separately by the CEIC, is covered in [our EI premium piece](/blog/ei-premium-rate-2027)).

## See it against your own paycheque

For your exact 2026 take-home pay under today's rules, use the [free take-home pay calculator](/), or see this year's CPP and EI deductions broken out on their own with the [CPP & EI calculator](/cpp-ei-calculator).

## Sources & disclaimer

The 2027 CPP earnings ceiling ($76,700), the second ceiling ($87,400), the basic exemption ($3,500), the base contribution rate (5.75%), and the maximum base contribution ($4,209.00, with a combined employee-and-employer maximum of $8,418.00) are quoted directly from the Canada Revenue Agency's ["Canada Pension Plan contribution rates, maximums and exemptions" page](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html), which carries the figures in a row marked "New 2027". That CRA page's own details are dated November 9, 2026. The 2027 YMPE ($76,700) and YAMPE ($87,400) are independently confirmed on the CRA's ["MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE" page](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html). The CPP2 contribution rate (4% employee/employer, 8% self-employed) is unchanged from the CRA's existing CPP2 guidance and CanPay Insights' own prior reporting in [the 2027 CPP rate cut piece](/blog/cpp-contribution-rate-cut-2027); the 2027 CPP2 dollar maximums ($428.00 employee/employer, $856.00 self-employed) are CanPay Insights' own calculation from the confirmed 2027 ceilings and are not quoted from a CRA table, since the CRA's CPP2-specific maximums page had not been updated with a 2027 row at the time of writing. The Bill C-30 base-rate cut itself (9.9% to 9.5%, split 5.95%-to-5.75% on the employee side) received Royal Assent on June 18, 2026, as covered in our prior reporting. All salary-band figures are CanPay Insights' own arithmetic applying the confirmed rates and ceilings; this is general information, not tax advice.
`,
  },
  {
    id: 'study-39',
    slug: 'real-wage-gap-october-2026',
    title: 'Wages Rose 2.2% in October — Inflation Held at 3.1%, and the Real-Pay Gap Widened Again',
    subtitle:
      "Statistics Canada's October Labour Force Survey and Consumer Price Index, both covering the same month for once, show wage growth cooling for a second straight month while unemployment hit a six-month high. We ran the new numbers through the CanPay Insights tax engine to see what the gap costs after tax, in every province.",
    excerpt:
      'Average hourly wages rose just 2.2% year-over-year in October 2026, down from 2.3% in September, while inflation held at 3.1%. Run through the CanPay Insights tax engine, that gap costs a full-time worker on the national average wage roughly $641 to $680 a year in after-tax purchasing power — wider than September, though not quite back to August\'s low.',
    metaTitle: 'Wages Up 2.2%, Inflation 3.1%: Pay Gap Widens Again',
    metaDescription:
      'StatCan: Canadian wages rose 2.2% in October 2026, inflation held at 3.1%. See the after-tax real-wage gap in every province from our tax engine.',
    keywords: [
      'real wage growth canada 2026',
      'wage growth october 2026',
      'canada inflation october 2026',
      'is my raise keeping up with inflation canada',
      'canada unemployment rate october 2026',
      'real wage gap canada',
    ],
    category: 'news',
    tags: ['Wage Growth', 'Inflation', 'Jobs Report', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-11-16',
    readTime: 7,
    imageUrl: '/blog/covers/real-wage-gap-october-2026.png',
    directAnswer:
      "Statistics Canada's October 2026 Labour Force Survey (released November 6, 2026) put average hourly wage growth at 2.2% year-over-year, down from 2.3% in September, while the Consumer Price Index for the same month (released November 16, 2026) held at 3.1%, unchanged from September. That is a real-wage gap of roughly 0.9 percentage points, which the CanPay Insights tax engine converts to about $641 to $680 a year in lost after-tax purchasing power for a full-time worker on the national average wage — wider than September's $587-to-$632 gap, though not quite back to August's $700-to-$750 low. Unemployment also rose to 6.7%, its highest level since April, even though the economy shed only 4,700 jobs in October, far fewer than September's 68,000.",
    faq: [
      {
        question: 'Did Canadian wages keep pace with inflation in October 2026?',
        answer:
          "No. Statistics Canada's Labour Force Survey reported average hourly wages up 2.2% year-over-year in October 2026 (reaching $37.89, up $0.83 from October 2025's $37.06), down from 2.3% growth in September. The Consumer Price Index for the same month held at 3.1% year-over-year, unchanged from September. Subtracting, real (inflation-adjusted) wage growth was roughly -0.9 percentage points — the average paycheque grew, but noticeably slower than the cost of living.",
      },
      {
        question: "How much did the real-wage gap cost an Ontario worker, after tax?",
        answer:
          'Running the national average hourly wage through the CanPay Insights tax engine for a full-time (2,080 hours/year) Ontario worker: take-home pay rose from about $58,334 in October 2025 to $59,500 in October 2026 — a $1,166 raise after tax. But matching 3.1% inflation would have required $60,142 after tax, a shortfall of about $642 a year, or roughly 31 cents an hour.',
      },
      {
        question: 'Which province had the smallest and largest real-wage gap in October 2026?',
        answer:
          'Among the province and territory take-home figures we calculated, Manitoba had the smallest real (after-inflation) shortfall at about $641 a year for a full-time worker on the national average wage; Prince Edward Island had the largest, at about $680 a year. Every province and territory we checked showed a negative real gap in October 2026.',
      },
      {
        question: 'Why did unemployment rise to a six-month high when job losses were small in October?',
        answer:
          "Statistics Canada's October data shows the unemployment rate climbing 0.2 points to 6.7% — its highest since April's 6.9% peak — even though overall employment fell by only 4,700, a much smaller drop than August's 42,000 or September's 68,000 (a three-month total of about 114,700 jobs lost). The rate rose mainly because more people searched for work (+33,000), not because of a surge in layoffs; the layoff rate itself was 0.7%, little changed from a year earlier. Underneath the small headline number, private-sector employment fell by 53,000 — its first decline since February — while the public sector gained 50,000, and wholesale and retail trade lost 29,000 jobs, the largest sectoral loss. Youth unemployment (ages 15-24) rose 0.7 points to 13.7%.",
      },
      {
        question: "Is October's real-wage gap better or worse than earlier in 2026?",
        answer:
          "Worse than September, better than August. The gap (wage growth minus inflation) was roughly +0.5 percentage points in June (wages still outpacing prices), turned negative at -0.2 points in July, widened sharply to about -1.0 points in August as wage growth hit its slowest pace since 2017, narrowed to -0.8 points in September as wage growth sped back up, and widened again to -0.9 points in October as wage growth cooled for a second month. In after-tax dollars for the national-average full-time worker, that is roughly $300 (July), $700-750 (August), $587-632 (September), and $641-680 (October).",
      },
      {
        question: 'Where do these figures come from?',
        answer:
          "Wage, employment, and unemployment figures are from Statistics Canada's Labour Force Survey, October 2026 (released November 6, 2026). Inflation figures are from Statistics Canada's Consumer Price Index, October 2026 (released November 16, 2026). Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax rates, CPP/CPP2 (QPP/QPP2 and QPIP in Quebec), and EI, for a single full-time worker (2,080 hours/year) with basic personal amounts only.",
      },
    ],
    content: `
## Wages rose 2.2%. Prices rose 3.1%. For once, both figures are for the same month.

Two Statistics Canada releases, ten days apart, cover October 2026 end to end:

- **November 6, 2026 — [Labour Force Survey, October 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm):** average hourly wages rose **2.2%** year-over-year, reaching **$37.89** (up $0.83 from October 2025's $37.06) — down from 2.3% growth in September. The unemployment rate climbed 0.2 points to **6.7%**, its highest since April's 6.9% peak, even though overall employment fell by only **4,700** — far smaller than August's 42,000 or September's 68,000.
- **November 16, 2026 — [Consumer Price Index, October 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm):** the CPI held at **3.1%** year-over-year, unchanged from September, as a 30.9% year-over-year jump in gasoline prices (up from 27.8% in September) offset cooling core inflation. Core CPI excluding energy eased to 2.0%, from 2.1%.

Subtract one from the other and October 2026 posted a **real-wage gap of about 0.9 percentage points** — wider than September's -0.8 points, as wage growth cooled for a second straight month against unchanged inflation. We ran the national average wage through the CanPay Insights tax engine to see exactly what that gap is worth after tax, in every province.

### Key findings

- **A full-time worker on the national average wage gained $1,726 in gross pay** year-over-year (2,080 hours × $0.83/hour) — but needed 3.1% more just to stand still against inflation.
- **After tax, every province and territory came up short.** The real (inflation-adjusted) gap ranged from about **-$641 a year in Manitoba** to **-$680 a year in Prince Edward Island**.
- **In Ontario**, take-home pay for that same worker rose from $58,334 to $59,500 — a $1,166 raise after tax, but about **$642 short** of matching inflation.
- **Unemployment hit a six-month high even though job losses were small.** The rate rose mainly because more people started searching for work, not because of a wave of layoffs — but private-sector employment still fell 53,000, its first decline since February, while wholesale and retail trade alone lost 29,000 jobs.

### What the gap costs, province by province

Figures use Statistics Canada's national average hourly wage (October 2025: $37.06; October 2026: $37.89) at full-time hours (2,080/year), run through the CanPay Insights tax engine with 2026 federal and provincial rates, CPP/CPP2, and EI. "Needed to match inflation" is October 2025 take-home pay multiplied by 1.031, the CPI figure StatCan reported for October 2026.

| Province | Take-home Oct. 2025 | Take-home Oct. 2026 | Nominal after-tax gain | Needed to match 3.1% inflation | Real (after-inflation) gap |
| --- | --- | --- | --- | --- | --- |
| Manitoba | $56,360 | $57,466 | +$1,106 | $58,107 | -$641 |
| Ontario | $58,334 | $59,500 | +$1,166 | $60,142 | -$642 |
| British Columbia | $59,148 | $60,338 | +$1,190 | $60,981 | -$644 |
| Nova Scotia | $54,680 | $55,722 | +$1,041 | $56,376 | -$654 |
| Northwest Territories | $59,182 | $60,357 | +$1,175 | $61,017 | -$660 |
| Newfoundland and Labrador | $56,038 | $57,115 | +$1,077 | $57,775 | -$660 |
| Quebec | $55,236 | $56,288 | +$1,052 | $56,948 | -$660 |
| Saskatchewan | $57,147 | $58,257 | +$1,110 | $58,918 | -$661 |
| Yukon | $59,066 | $60,234 | +$1,168 | $60,897 | -$663 |
| New Brunswick | $56,413 | $57,498 | +$1,086 | $58,162 | -$663 |
| Nunavut | $60,270 | $61,471 | +$1,202 | $62,138 | -$667 |
| Alberta | $58,752 | $59,904 | +$1,152 | $60,574 | -$669 |
| Prince Edward Island | $55,575 | $56,617 | +$1,042 | $57,297 | -$680 |

*"Needed to match 3.1% inflation" is illustrative: it assumes the whole household budget inflates at the headline CPI rate, which will not match every worker's actual spending. Provinces with higher after-tax pay (and therefore higher nominal dollar increases) tend to show a slightly larger real-dollar gap even at the same 3.1% shortfall, because 3.1% of a bigger number is a bigger number.*

### A soft labour market behind the headline number

The unemployment rate's climb to 6.7% looks, on the surface, like a hiring freeze — but the details point somewhere more specific:

1. **More people looking for work, not more layoffs.** The number of people searching for work rose by 33,000 (+2.2%), while the layoff rate held at 0.7%, little changed from a year earlier. The headline job count barely moved (-4,700).
2. **Private sector shrank; public sector grew.** Private-sector employment fell 53,000 (-0.4%) — its first monthly decline since February — while the public sector added 50,000. Wholesale and retail trade lost 29,000 jobs, the largest sectoral drop.
3. **Three months of losses add up.** August (-42,000), September (-68,000), and October (-4,700) together erased about 114,700 jobs, even though October's own number looked mild in isolation.
4. **Young workers felt it more.** The youth (15-24) unemployment rate jumped 0.7 points to 13.7%, after three months of little change.

### How October compares to the rest of 2026

The gap between wage growth and inflation has swung through most of the year:

| Month | Wage growth (YoY) | Inflation (YoY) | Gap (points) | After-tax cost, national-average full-time worker |
| --- | --- | --- | --- | --- |
| June | 3.3% | 2.8% | +0.5 | Wages outpaced inflation |
| July | 2.8% | 3.0% | -0.2 | ~$290-370 |
| August | 2.0% | 3.0%* | -1.0 | ~$700-750 |
| September | 2.3% | 3.1% | -0.8 | ~$587-632 |
| October | 2.2% | 3.1% | -0.9 | ~$641-680 |

*\\*August's wage figure was compared against the most recently available inflation reading (July's 3.0%) at the time of our original August coverage; August's own CPI, released later, also came in at 3.0%.*

Wage growth hit its slowest pace since 2017 in August, recovered somewhat in September, and cooled again in October — while inflation has now held at 3.1% for two months straight, kept there mainly by gasoline prices (+30.9% year-over-year in October, accelerating from +27.8% in September) even as core inflation and grocery price growth moved in calmer, mixed directions.

### What it means for your own paycheque

The national average wage is exactly that — an average. Your own raise, tax bracket, province, and pay frequency will all move these numbers. If you got a raise this year, or are negotiating one, run your real numbers through the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what it's actually worth after federal tax, provincial tax, CPP, and EI, or use [compare provinces](/compare-provinces) to see how the same raise lands in a different province. CPP and EI deduction rates are covered in detail in [how much CPP you'll pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you'll pay in 2026](/blog/how-much-ei-will-i-pay-2026). For the rest of this year's wage-and-inflation series, see our coverage of [July](/blog/real-wage-growth-inflation-july-2026), [August](/blog/wage-growth-slowdown-august-2026), and [September](/blog/wage-growth-september-2026) and [September's inflation reading](/blog/canada-inflation-september-2026).

## Sources & disclaimer

Wage, employment, and unemployment figures are from Statistics Canada's [Labour Force Survey, October 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm), released November 6, 2026, cross-checked against reporting from [BNN Bloomberg](https://www.bnnbloomberg.ca/business/economics/2026/11/06/unemployment-rate-rose-to-67-in-october-statcan-says/) and HR trade press (HCAMag, Advisor.ca), all published November 6, 2026. Inflation figures are from Statistics Canada's [Consumer Price Index, October 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm), released November 16, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-40',
    slug: 'minimum-wage-vs-living-wage-november-2026',
    title: "Living Wage Hits $30 an Hour in Halifax, $27.60 in the GTA — New Reports Show Minimum Wage Falls Short Everywhere",
    subtitle:
      'Four independent living-wage networks released their 2026 figures within days of each other this November — covering Ontario, Atlantic Canada, Alberta, and British Columbia. We ran every rate through the CanPay Insights tax engine to see how much of the gap survives tax and payroll deductions.',
    excerpt:
      "New 2026 living-wage calculations released this November by four separate research networks found no Canadian region where the minimum wage covers the actual, calculated cost of living. The pre-tax gap runs from $7.40 an hour in Charlottetown to $13.00 in Halifax. Run through the CanPay Insights tax engine for a full-time worker, the after-tax gap is smaller everywhere — because roughly a quarter to over a third of the extra pay between minimum wage and a living wage goes to tax and payroll deductions before it ever reaches a bank account.",
    metaTitle: 'Living Wage Hits $30/Hr in Halifax: Nov. 2026 Reports',
    metaDescription:
      'New 2026 living-wage reports from Ontario, Atlantic Canada, Alberta and B.C. show gaps up to $13/hour above minimum wage. See the after-tax cost by region.',
    keywords: [
      'living wage canada 2026',
      'minimum wage vs living wage canada',
      'halifax living wage 2026',
      'ontario living wage 2026',
      'living wage gap canada',
      'take home pay minimum wage canada',
    ],
    category: 'news',
    tags: ['Minimum Wage', 'Living Wage', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-11-19',
    readTime: 7,
    imageUrl: '/blog/covers/minimum-wage-vs-living-wage-november-2026.png',
    directAnswer:
      "In the first three weeks of November 2026, four living-wage research networks released updated 2026 figures: the Ontario Living Wage Network and the Canadian Centre for Policy Alternatives' Atlantic office both published on November 9, with Vibrant Communities Calgary (with the Alberta Living Wage Network) and Living Wage BC's wage-gap analysis following shortly after. Every region they measured shows the local minimum wage falling short of the calculated living wage, by $7.40 an hour in Charlottetown, PE up to $13.00 an hour in Halifax, NS. Using the CanPay Insights tax engine to convert full-time (2,080 hours/year) earnings at each rate into actual take-home pay, the after-tax gap for a full-time worker ranges from about $10,277 a year in Charlottetown to $17,843 a year in Calgary — noticeably less than the raw hourly gap times 2,080 hours, because 27% to 36% of the extra gross pay between minimum wage and a living wage is absorbed by federal and provincial tax, CPP/CPP2, and EI before it reaches a paycheque.",
    faq: [
      {
        question: 'What is a "living wage" and how is it different from the minimum wage?',
        answer:
          "A living wage is an hourly rate calculated by independent, community-based research networks (the Canadian Centre for Policy Alternatives in Atlantic Canada, the Ontario Living Wage Network, Vibrant Communities Calgary with the Alberta Living Wage Network, and Living Wage BC) to cover a modest but realistic household budget — rent, food, transportation, child care, and other basics — in a specific city or region, before accounting for government benefits and income tax. A minimum wage is a legal floor set by a provincial or territorial government, usually adjusted once or twice a year by a fixed formula tied to inflation. The two numbers are calculated completely differently and have never been designed to match.",
      },
      {
        question: 'Which region had the biggest gap between minimum wage and living wage in the new 2026 reports?',
        answer:
          "Halifax, Nova Scotia had the largest reported gap: a living wage of $30.00 an hour (Canadian Centre for Policy Alternatives, Atlantic office, November 9, 2026) against Nova Scotia's minimum wage of $17.00 (effective October 1, 2026) — a pre-tax gap of $13.00 an hour. Calgary was next closest in relative terms, with a living wage of $26.90 against Alberta's $15.00 minimum wage (unchanged since October 2018) — a gap of $11.90 an hour, or the living wage running almost 80% above the minimum.",
      },
      {
        question: "What does the gap look like after tax, using the CanPay Insights tax engine?",
        answer:
          "For a single, full-time worker (2,080 hours/year, basic personal amounts only) run through the CanPay Insights tax engine with 2026 rates: in the Greater Toronto Area, minimum wage take-home pay is about $30,911/year versus $45,565/year at the living wage, a $14,654 after-tax gap. In Halifax, it's $28,706 versus $46,138, a $17,432 gap. In Calgary, $26,989 versus $44,832, a $17,843 gap — the largest after-tax gap of the six regions checked, despite Alberta having no provincial sales tax built into these figures (which only cover payroll deductions, not spending).",
      },
      {
        question: 'Why is the after-tax gap smaller than the raw hourly gap multiplied by 2,080 hours?',
        answer:
          "Because tax and payroll deductions apply to the extra income too. In the Greater Toronto Area, the raw pre-tax gap ($9.65/hour × 2,080 hours = $20,072/year in extra gross pay) shrinks to a $14,654 after-tax gap once federal tax, Ontario provincial tax, CPP/CPP2, and EI are deducted from the higher income — meaning about 27% of the extra gross pay between minimum wage and a living wage never reaches a bank account. The share lost to deductions varies by province: it runs from about 27% in Ontario, Alberta, and British Columbia (in these calculations) up to roughly 36% in Nova Scotia, where the jump from minimum-wage to living-wage income pushes more of the raise into higher tax brackets and the CPP2 contribution range.",
      },
      {
        question: 'Are these living-wage figures the same as official government minimum-wage rates?',
        answer:
          'No. Minimum wages are set in law by each province or territory — Ontario at $17.95/hour (October 1, 2026), Nova Scotia at $17.00 (October 1, 2026), Newfoundland and Labrador at $16.35 (April 1, 2026), Prince Edward Island at $17.30 (October 1, 2026), Alberta at $15.00 (unchanged since October 1, 2018), and British Columbia at $18.25 (June 1, 2026). Living wages are independent, non-binding calculations published by community research organizations; no employer is legally required to pay them, though some employers choose to seek "living wage employer" certification from these same networks.',
      },
      {
        question: 'Does Ontario\'s living wage vary a lot by region?',
        answer:
          "Yes. The Ontario Living Wage Network's November 9, 2026 update covers 10 regions, ranging from $21.15/hour in the London, Elgin and Oxford region (a $3.20 gap above Ontario's $17.95 minimum wage) to $27.60/hour in the Greater Toronto Area (a $9.65 gap) — an more than $6-an-hour spread across the province, reflecting mostly the difference in local rent.",
      },
    ],
    content: `
## Four living-wage reports, released within the same November window

Between **November 9 and November 16, 2026**, four independent, community-based research networks each released their updated 2026 "living wage" figures — the hourly rate they calculate is needed to cover a modest household budget in a specific Canadian city or region, before any government benefit or tax credit:

- **November 9, 2026 — [Ontario Living Wage Network](https://www.ontariolivingwage.ca/)**: updated rates for all 10 Ontario regions, up an average of 1.6% from 2025.
- **November 9, 2026 — Canadian Centre for Policy Alternatives, Atlantic office**: *"2026 Living Wages for Newfoundland and Labrador, Nova Scotia, and Prince Edward Island: Beyond Affordability,"* covering regions in all three provinces.
- **Vibrant Communities Calgary, with the Alberta Living Wage Network**: 2026 Calgary-area rate, up from $26.50 in 2025.
- **Living Wage BC**: a 2026 wage-gap analysis for Metro Vancouver, built on the network's $27.85/hour regional living wage.

Every single one of the roughly 20 regions these four reports cover shows the same thing: the applicable minimum wage, however recently it was raised, sits well below the calculated living wage. We took the headline rate from each report and ran it through the CanPay Insights tax engine, alongside each province's current legal minimum wage, to see what the gap is actually worth in a full-time worker's bank account.

### Key findings

- **The pre-tax gap ranges from $7.40/hour in Charlottetown, PE to $13.00/hour in Halifax, NS** — a nearly $5,400-a-year difference in annual gross pay for a full-time (2,080 hours/year) worker, just between those two cities' gaps.
- **After tax, a full-time worker's gap is smaller everywhere than the raw hourly number suggests** — because tax, CPP/CPP2, and EI apply to the extra income too.
- **Calgary has the largest after-tax dollar gap of the six regions checked ($17,843/year)**, despite Alberta's minimum wage ($15.00) being the lowest in the country and unchanged since 2018.
- **Ontario's own living wage varies by more than $6 an hour inside the province**, from $21.15 in the London, Elgin and Oxford region to $27.60 in the Greater Toronto Area.

### The pre-tax picture: minimum wage vs. living wage, by region

| Region | 2026 living wage | Minimum wage (2026) | Pre-tax gap | Source |
| --- | --- | --- | --- | --- |
| Halifax, NS | $30.00/hr | $17.00 (Oct. 1, 2026) | $13.00/hr | CCPA Atlantic, Nov. 9, 2026 |
| Calgary, AB | $26.90/hr | $15.00 (unchanged since Oct. 2018) | $11.90/hr | Vibrant Communities Calgary & Alberta Living Wage Network |
| St. John's / Eastern, NL | $27.50/hr | $16.35 (Apr. 1, 2026) | $11.15/hr | CCPA Atlantic, Nov. 9, 2026 |
| Greater Toronto Area, ON | $27.60/hr | $17.95 (Oct. 1, 2026) | $9.65/hr | Ontario Living Wage Network, Nov. 9, 2026 |
| Metro Vancouver, BC | $27.85/hr | $18.25 (June 1, 2026) | $9.60/hr | Living Wage BC, 2026 wage-gap analysis |
| Charlottetown, PE | $24.70/hr | $17.30 (Oct. 1, 2026) | $7.40/hr | CCPA Atlantic, Nov. 9, 2026 |

### The after-tax picture: what the gap is actually worth

Figures below are for a single, full-time worker (2,080 hours/year, paid bi-weekly), run through the CanPay Insights tax engine with 2026 federal and provincial tax brackets, CPP/CPP2, and EI, using basic personal amounts only.

| Region | Min-wage take-home/yr | Living-wage take-home/yr | After-tax gap/yr | After-tax gap/hr | Share of extra gross pay kept after tax |
| --- | --- | --- | --- | --- | --- |
| Calgary, AB | $26,989 | $44,832 | $17,843 | $8.58 | 72.1% |
| Halifax, NS | $28,706 | $46,138 | $17,432 | $8.38 | 64.5% |
| St. John's / Eastern, NL | $28,109 | $43,983 | $15,873 | $7.63 | 68.4% |
| Greater Toronto Area, ON | $30,911 | $45,565 | $14,654 | $7.05 | 73.0% |
| Metro Vancouver, BC | $31,889 | $46,317 | $14,429 | $6.94 | 72.3% |
| Charlottetown, PE | $29,470 | $39,748 | $10,277 | $4.94 | 66.8% |

The last column shows how much of the *extra* gross pay between minimum wage and a living wage actually survives tax and payroll deductions. In the Greater Toronto Area, the raw $9.65-an-hour gap works out to $20,072 a year in extra gross pay — but only $14,654 of it, or 73.0%, reaches the worker's bank account after federal tax, Ontario tax, CPP/CPP2, and EI. Halifax shows the biggest leakage: just 64.5% of its larger $27,040 gross gap survives as take-home pay, because the jump from Nova Scotia's minimum wage to its $30 living wage pushes more of the increase into higher federal tax brackets and the CPP2 contribution band.

### Ontario's own range: $21.15 to $27.60, inside one province

The Ontario Living Wage Network's November 9 update covers all 10 of its regions, not just the GTA:

| Ontario region | 2026 living wage | Gap above $17.95 minimum wage |
| --- | --- | --- |
| Greater Toronto Area | $27.60/hr | $9.65/hr |
| Grey, Bruce, Perth, Huron & Simcoe | $24.75/hr | $6.80/hr |
| Ottawa | $24.10/hr | $6.15/hr |
| Dufferin, Guelph, Wellington & Waterloo | $23.40/hr | $5.45/hr |
| Hamilton | $23.10/hr | $5.15/hr |
| East | $22.80/hr | $4.85/hr |
| Southwest | $21.85/hr | $3.90/hr |
| Brant, Haldimand, Norfolk & Niagara | $21.60/hr | $3.65/hr |
| North | $21.35/hr | $3.40/hr |
| London, Elgin & Oxford | $21.15/hr | $3.20/hr |

Ottawa posted the largest single-region increase in the province this year, up 3% from $23.40 to $24.10, mostly attributed to rent. Every region rose from 2025, averaging 1.6% province-wide, well below 2025's 5.3% average increase.

### What a living wage is — and isn't

None of these figures are legal requirements. A minimum wage is set in law by a provincial or territorial government and enforced by its labour ministry; a living wage is an independent calculation published by a community research network, with no employer obligated to pay it (some choose to anyway, and can seek "living wage employer" certification from these same organizations). The two numbers are built differently — minimum wage moves on a fixed statutory formula, usually tied to the previous year's inflation; a living wage is recalculated from an actual modest household budget (rent, food, transit, child care and similar costs) in a specific community, which is why it can shift by a different amount in every region even within the same province.

### What this means for your own paycheque

If you earn minimum wage, or are negotiating a raise toward a living-wage figure for your region, plug your real hours and province into the free [CanPay Insights take-home pay calculator](/) to see your own after-tax numbers, or use the provincial calculators for [Ontario](/ontario-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), or [British Columbia](/bc-paycheck-calculator). See [CPP and EI deductions on their own](/cpp-ei-calculator), or [compare provinces](/compare-provinces) side by side. For the minimum-wage increases that set the 2026 rates used above, see our coverage of [October's five-province round of increases](/blog/minimum-wage-increases-october-2026), [Saskatchewan's October increase](/blog/saskatchewan-minimum-wage-october-2026), and [Nunavut and NWT's September increases](/blog/nunavut-nwt-minimum-wage-september-2026).

## Sources & disclaimer

Living-wage figures are from the Ontario Living Wage Network's November 9, 2026 regional rate update (ontariolivingwage.ca), the Canadian Centre for Policy Alternatives Atlantic office's *"2026 Living Wages for Newfoundland and Labrador, Nova Scotia, and Prince Edward Island: Beyond Affordability"* (policyalternatives.ca, published November 9, 2026), Vibrant Communities Calgary's 2026 living wage calculation with the Alberta Living Wage Network, and Living Wage BC's 2026 wage-gap analysis for Metro Vancouver (livingwagebc.ca) — all cross-checked against reporting from Canadian HR Reporter ("Minimum wage falls short of living wage across Canada: report," November 16, 2026), CTV News (Ottawa and Kitchener), Daily Hive, Narcity, and ToDoCanada. Minimum-wage figures match CanPay Insights' own verified rate table (scripts/minWages.ts), sourced directly to each province's labour ministry and re-checked November 1, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2, and EI, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-41',
    slug: 'canada-post-raise-after-tax-2027',
    title: "Canada Post's New Contract: A 2.6% Raise for 2027 — Here's What Actually Survives Tax",
    subtitle:
      "On November 13, 2026, Canada Post and the union representing its rural postmasters reached a tentative two-year deal: 2.6% in 2027, 2.5% in 2028. We ran both numbers through the CanPay Insights tax engine, and checked them against October's 3.1% inflation print.",
    excerpt:
      "Canada Post and the Canadian Postmasters and Assistants Association reached a tentative deal on November 13, 2026: a 2.6% raise in 2027, 2.5% in 2028, plus a $500 ratification bonus. Run through the CanPay Insights tax engine, a $65,000 Ontario salary keeps only 64.3% of that raise after tax — and because October inflation held at 3.1%, the raise doesn't even keep pace with the cost of living before deductions are taken off.",
    metaTitle: "Canada Post's 2.6% Raise: What It Means After Tax",
    metaDescription:
      "Canada Post's new contract gives postmasters a 2.6% raise for 2027. See how much survives tax at different salaries, using the CanPay Insights engine.",
    keywords: [
      'canada post wage increase 2027',
      'canada post raise after tax',
      'cpaa canada post contract 2026',
      'is a raise keeping up with inflation canada',
      'canada post postmaster pay',
      'raise after tax canada calculator',
    ],
    category: 'news',
    tags: ['Canada Post', 'Wages', '2027', 'Real Wages'],
    publishedAt: '2026-11-23',
    readTime: 7,
    imageUrl: '/blog/covers/canada-post-raise-after-tax-2027.png',
    directAnswer:
      "On November 13, 2026, Canada Post and the Canadian Postmasters and Assistants Association (CPAA) — the company's second-largest union, representing rural postmasters and their assistants — reached a tentative two-year deal: a 2.6% wage increase effective 2027 and 2.5% in 2028 (5.17% combined), plus a one-time ratification bonus of $500 for postmasters and other full-time employees ($250 for everyone else), non-pensionable. Run through the CanPay Insights tax engine at 2026 rates, a 2.6% raise on a $65,000 Ontario salary — $1,690 more a year — keeps only $1,087, or 64.3%, after federal and provincial tax, CPP, and EI; at $55,000 it keeps 70.8%. Because Statistics Canada's October 2026 inflation reading held at 3.1%, a 2.6% raise does not even keep pace with the cost of living before any deduction comes off it, let alone after.",
    faq: [
      {
        question: 'What did Canada Post and the CPAA agree to on November 13, 2026?',
        answer:
          "A tentative two-year collective agreement, announced by Canada Post on November 13, 2026, covering the Canadian Postmasters and Assistants Association (CPAA) — the company's second-largest bargaining agent, representing postmasters and assistants who mainly run rural post offices. The deal runs January 1, 2027 to December 31, 2028 (the current agreement expires December 31, 2026) and includes wage increases totalling 5.17% over the two years: 2.6% in 2027 and 2.5% in 2028. It also includes a one-time, non-pensionable ratification bonus — $500 for postmasters and other full-time employees, $250 for everyone else, less applicable withholdings — paid to anyone employed with Canada Post on the date of ratification. The release does not specify a headcount, pension change, or benefit change beyond the bonus.",
      },
      {
        question: "How much of the CPAA's 2.6% raise will postmasters actually see in their bank account?",
        answer:
          "It depends heavily on current salary and province. Running a 2.6% raise through the CanPay Insights tax engine at 2026 rates for a single Ontario worker: at $45,000, a $1,170 raise keeps $875 (74.8%) after tax; at $55,000, a $1,430 raise keeps $1,012 (70.8%); at $65,000, a $1,690 raise keeps just $1,087 (64.3%); at $75,000, a $1,950 raise keeps $1,317 (67.5%); at $85,000, a $2,210 raise keeps $1,555 (70.4%). The share kept doesn't fall in a straight line as income rises — Ontario's surtax (an extra 20%, and 36% above a second threshold, applied on top of provincial tax itself once it crosses $5,818) can take a sharper bite out of a raise at some income levels than at higher ones.",
      },
      {
        question: 'Does a 2.6% raise in 2027 actually keep up with inflation?',
        answer:
          "Not based on the most recent data available. Statistics Canada's Consumer Price Index for October 2026 (released November 16, 2026) held annual inflation at 3.1%, unchanged from September. A 2.6% wage increase is already 0.5 percentage points below that reading before any tax is withheld — and after tax, where only 64–75% of the raise survives deductions depending on income and province, the real, after-tax increase in purchasing power is smaller still. The 2027 CPI figure that will actually apply isn't out yet, so this compares the raise to the latest available inflation reading, not a forecast of 2027's own rate.",
      },
      {
        question: 'What is the ratification bonus actually worth after tax?',
        answer:
          'Taxed like any other lump sum added to a paycheque, at the same marginal rate as the raise itself: on a $55,000 Ontario salary, the $500 bonus (for postmasters and full-time employees) nets about $354 after tax, and the $250 bonus (for other employees) nets about $177 — both keeping the same 70.8% share as the raise at that income level. At a $65,000 salary, the extra from the $500 bonus comes to about $322 after tax, and the extra from the $250 bonus comes to about $161 — both again at the 64.3% share. These are pre-ratification estimates using 2026 tax rates; actual withholding in 2027 will use whatever rates and brackets the CRA confirms for that year.',
      },
      {
        question: 'Is this deal final, or could the numbers still change?',
        answer:
          "It is tentative, not final. Canada Post's November 13, 2026 release says CPAA shared the tentative terms with its members the same day; the deal still requires ratification by CPAA-represented employees, and no vote date was given in the release. Until ratified, none of these figures — the 2.6%/2.5% wage increases or the $500/$250 bonus — are contractually locked in, though they reflect what both parties have tentatively agreed to.",
      },
      {
        question: 'Which province would keep the most of a 2.6% raise, and which the least?',
        answer:
          "Among the provinces checked at a $55,000 salary using the CanPay Insights tax engine, British Columbia keeps the most of a 2.6% raise (72.2%), just ahead of Alberta (72.1%); Nova Scotia keeps the least (65.3%), with Quebec close behind (67.0%). At $65,000, the order shifts slightly: British Columbia still leads (65.8%), while Quebec (57.0%) and Nova Scotia (57.1%) keep the smallest share. The gap comes from provincial tax brackets and surtaxes, not from CPP or EI, which apply the same way nationally (Quebec's QPP/QPIP replace CPP and part of EI but land in a similar range).",
      },
    ],
    content: `
## A smaller raise than last time, for Canada Post's rural postmasters

On **November 13, 2026**, Canada Post announced a tentative two-year collective agreement with the Canadian Postmasters and Assistants Association (CPAA) — the company's second-largest union, representing postmasters and their assistants who mainly run rural post offices across Canada. CPAA shared the tentative terms with its members the same day.

The headline numbers:

- **Wage increases totalling 5.17% over two years**: 2.6% in 2027, 2.5% in 2028.
- **A one-time ratification bonus**: $500 for postmasters and other full-time employees, $250 for everyone else, non-pensionable and less applicable withholdings, paid to anyone employed with Canada Post on the date of ratification.
- **Contract term**: January 1, 2027 to December 31, 2028. The current agreement expires December 31, 2026.
- **Still tentative**: the deal requires ratification by CPAA-represented employees; Canada Post's release gives no vote date.

For context, the CPAA's previous contract — announced in June 2025 — carried wage increases of 6%, 3%, and 2% over three years (11% total), retroactive to January 1, 2024. The new deal's 2.6%-then-2.5% pace is noticeably slower.

We ran both the raise and the bonus through the CanPay Insights tax engine to see what they are actually worth once federal tax, provincial tax, CPP, and EI come off — and checked the raise against the most recent inflation reading.

### Key findings

- **At a $65,000 Ontario salary, only 64.3% of the 2.6% raise survives tax** — $1,087 of a $1,690 gross increase. At $55,000, it's 70.8%.
- **The share kept doesn't move in a straight line as income rises.** Ontario's surtax — an extra charge on top of provincial tax itself, once that tax crosses certain thresholds — means a raise can lose a bigger share at some salaries than at higher ones.
- **A 2.6% raise is already below October 2026's 3.1% inflation reading**, before any tax comes off it.
- **British Columbia keeps the largest share of a raise like this (72.2% at $55,000); Nova Scotia keeps the smallest (65.3%).**

### What a 2.6% raise is worth after tax, by salary (Ontario, 2026 tax rates)

| Current salary | Gross after 2.6% raise | Gross raise | Net (after-tax) raise | Share of raise kept |
| --- | --- | --- | --- | --- |
| $45,000 | $46,170 | $1,170 | $875 | 74.8% |
| $55,000 | $56,430 | $1,430 | $1,012 | 70.8% |
| $65,000 | $66,690 | $1,690 | $1,087 | 64.3% |
| $75,000 | $76,950 | $1,950 | $1,317 | 67.5% |
| $85,000 | $87,210 | $2,210 | $1,555 | 70.4% |

These figures use the CanPay Insights tax engine's current 2026 federal and provincial tax brackets, CPP/CPP2, and EI, for a single filer with basic personal amounts only, paid bi-weekly. The actual 2027 brackets have not yet been published by the CRA at the time of writing, so this shows how much of a same-size raise survives deductions under the most recent confirmed rates — the real 2027 share will shift slightly once 2027's own indexed brackets are out.

### By province: how much of the raise survives, at $55,000 and $65,000

| Province | Share kept at $55,000 | Share kept at $65,000 |
| --- | --- | --- |
| British Columbia | 72.2% | 65.8% |
| Alberta | 72.1% | 63.7% |
| Ontario | 70.8% | 64.3% |
| Saskatchewan | 67.9% | 61.4% |
| Manitoba | 67.6% | 61.1% |
| Quebec | 67.0% | 57.0% |
| Prince Edward Island | 66.8% | 59.9% |
| New Brunswick | 66.2% | 59.8% |
| Newfoundland and Labrador | 65.7% | 59.3% |
| Nova Scotia | 65.3% | 57.1% |

### Does 2.6% keep up with inflation?

Statistics Canada's Consumer Price Index for October 2026, released November 16, 2026, held annual inflation at 3.1%, unchanged from September. A 2.6% wage increase sits half a percentage point below that reading — before any tax is withheld. After tax, where only 64% to 75% of the raise reaches a bank account depending on income and province, the gap between the raise and the cost of living only widens in real terms. The 2027 inflation rate that will actually apply when the raise lands isn't out yet, so this compares the new contract against the latest confirmed CPI print, not a forecast.

### The ratification bonus, after tax

The bonus is taxed the same way the raise is — added to income and withheld at the same marginal rate:

| Salary | $500 bonus (postmasters/full-time) nets | $250 bonus (other employees) nets |
| --- | --- | --- |
| $55,000 | $354 (70.8%) | $177 (70.8%) |
| $65,000 | $322 (64.3%) | $161 (64.3%) |

### What this means for your own paycheque

If you're negotiating a raise of your own, or just want to see what a specific percentage increase or bonus is actually worth after tax at your real salary and province, use the free [CanPay Insights take-home pay calculator](/), or see how a raise shifts between a lower and higher tax bracket with the [marginal vs. average tax rate guide](/marginal-vs-average-tax-rate). For a province-by-province look at take-home pay, see [compare provinces](/compare-provinces) or the [Ontario](/ontario-paycheck-calculator) and [British Columbia](/bc-paycheck-calculator) paycheck calculators used above. For the inflation context, see our coverage of [October's wage and inflation data](/blog/real-wage-gap-october-2026).

## Sources & disclaimer

The November 13, 2026 contract terms (wage increases, ratification bonus, contract dates) are from Canada Post's own news release, *"Canada Post and CPAA reach tentative two-year collective agreement"* (canadapost-postescanada.ca). Context on the CPAA's prior contract (11% over three years, 2024–2026) is drawn from contemporaneous news coverage of that June 2025 settlement. The October 2026 Consumer Price Index figure (3.1%, unchanged from September) is from Statistics Canada's November 16, 2026 release, as previously reported by CanPay Insights. All take-home pay, raise, and bonus figures are calculated by the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2, and EI, for a single filer with basic personal amounts only, paid bi-weekly; the engine does not yet model 2027 rates, which the CRA had not published at the time of writing, so these are current-year approximations of the deductions a similar raise would face, not a 2027 forecast. The deal itself remains tentative and subject to ratification. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-42',
    slug: 'year-end-bonus-after-tax-2026',
    title: "What a $5,000 Year-End Bonus Actually Nets You, Province by Province (2026)",
    subtitle:
      "A bonus is taxed exactly like the rest of your income — but where that income lands matters. We ran $1,000, $2,000, and $5,000 bonuses through the CanPay Insights tax engine at two salaries, and found a bonus is worth noticeably more once your pay has already cleared this year's CPP and EI ceilings.",
    excerpt:
      "A $5,000 year-end bonus on a $60,000 Ontario salary nets $3,216 after tax — 64.3%. The same $5,000 bonus on a $90,000 Ontario salary nets $3,517.50, or 70.4%, because that salary has already hit the 2026 CPP and EI maximums, so the bonus skips those deductions entirely and loses only income tax. Here is what a bonus like yours is actually worth, province by province.",
    metaTitle: "Year-End Bonus After Tax: What $5,000 Nets You",
    metaDescription:
      "See what a $1,000–$5,000 year-end bonus is actually worth after tax in every province, using the CanPay Insights tax engine for 2026.",
    keywords: [
      'bonus after tax canada',
      'year end bonus tax calculator',
      'how much tax on a bonus in canada',
      'bonus take home pay by province',
      'is a bonus taxed differently than salary',
      'cpp ei maximum year end bonus',
    ],
    category: 'news',
    tags: ['Bonus', 'Take-Home Pay', 'Provinces', '2026'],
    publishedAt: '2026-11-26',
    readTime: 7,
    imageUrl: '/blog/covers/year-end-bonus-after-tax-2026.png',
    directAnswer:
      "A year-end bonus is taxed as ordinary employment income, not at some special higher rate — any extra withholding your employer applies at bonus time is just a withholding method; what you actually keep depends on your marginal tax rate and whether you've already hit the 2026 CPP ($74,600 maximum pensionable earnings) and EI ($68,900 maximum insurable earnings) ceilings for the year. Run through the CanPay Insights tax engine, a $5,000 bonus on a $60,000 Ontario salary (below both ceilings) nets $3,216, or 64.3%; the same $5,000 bonus on a $90,000 Ontario salary (above both ceilings) nets $3,517.50, or 70.4%, because it skips CPP and EI entirely and loses only income tax. The gap is smaller but still real in every other province checked.",
    faq: [
      {
        question: 'Is a bonus taxed at a higher rate than regular salary in Canada?',
        answer:
          "No — a bonus is employment income like any other pay, taxed at your marginal tax rate for the year once everything you earned is added up. What confuses people is the withholding: employers often withhold a flat, higher-looking percentage from a bonus cheque (the CRA's 'bonus method' of calculating withholding), but that is just how much is held back up front, not how much you ultimately owe. If too much was withheld, it comes back as part of your tax refund when you file.",
      },
      {
        question: 'Why does the same $5,000 bonus net more at a higher salary?',
        answer:
          "Because CPP and EI are only deducted up to a ceiling each year — the 2026 maximum pensionable earnings for CPP is $74,600, and the maximum insurable earnings for EI is $68,900. Once your salary alone has already passed both ceilings, every dollar of a year-end bonus owes no further CPP or EI at all — only income tax. Run through the CanPay Insights tax engine for a single Ontario filer, a $5,000 bonus nets $3,216 (64.3%) on a $60,000 salary, which sits below both ceilings, versus a $5,000 bonus netting $3,517.50 (70.4%) on a $90,000 salary, which sits above both.",
      },
      {
        question: 'What does a $1,000 or $2,000 bonus actually net, province by province?',
        answer:
          "On a $60,000 salary (bringing gross income for the year to $61,000) using the CanPay Insights tax engine at 2026 rates, for a single filer paid bi-weekly, a $1,000 bonus nets: Alberta $656.53 (65.7%), British Columbia $657.92 (65.8%), Manitoba $611.34 (61.1%), New Brunswick $598.05 (59.8%), Newfoundland and Labrador $592.64 (59.3%), Nova Scotia $588.24 (58.8%), Ontario $643.20 (64.3%), Prince Edward Island $603.36 (60.3%), Quebec $570.35 (57.0%), and Saskatchewan $613.62 (61.4%). A $2,000 bonus nets almost exactly double each of those figures at the same salary, since both bonus sizes sit inside the same tax bracket for every province checked.",
      },
      {
        question: 'Does it matter when in the year I receive the bonus?',
        answer:
          "Only through the CPP/EI-ceiling effect above, not through any special year-end rule. CPP and EI are calculated on your total earnings for the calendar year, so a December bonus added on top of everything already earned since January is what can push you past, or keep you under, the $74,600 and $68,900 ceilings — not the month it happens to land in. If your year-to-date earnings before the bonus already exceed those ceilings, the bonus itself owes no additional CPP or EI regardless of which month it arrives.",
      },
      {
        question: 'Which province keeps the most of a bonus, and which the least?',
        answer:
          "Among the provinces checked, on a $5,000 bonus on top of a $60,000 salary, British Columbia keeps the most ($3,289.58, 65.8%), just ahead of Alberta ($3,218.93, 64.4%) and Ontario ($3,216.00, 64.3%); Quebec keeps the least ($2,851.77, 57.0%), with Nova Scotia next lowest ($2,900.03, 58.0%). On the same $5,000 bonus on top of a $90,000 salary, British Columbia again leads ($3,590.00, 71.8%), while Nova Scotia ($3,141.50, 62.8%) and Prince Edward Island ($3,145.00, 62.9%) keep the smallest share. The gap comes mainly from provincial tax brackets; Quebec's QPP and QPIP apply instead of CPP and part of EI but land in a broadly similar range.",
      },
      {
        question: 'Is this the same as how my employer will actually withhold tax from my bonus cheque?',
        answer:
          "Not necessarily cheque-by-cheque, but the same amount by the time you file. Payroll software commonly uses the CRA's bonus method, which applies a different formula to work out withholding for an irregular payment like a bonus, usually resulting in more being held back from that one cheque than a flat percentage of it. These figures are the actual tax, CPP, and EI owed on the bonus for the year — what you keep once everything is settled — not a prediction of what a specific pay stub will show.",
      },
    ],
    content: `
## A bonus isn't taxed differently — but where it lands is

Year-end bonus season raises the same question every year: how much of it do you actually keep? The short answer is that a bonus is ordinary employment income, taxed at your marginal rate once it's added to everything else you earned in the year — there is no separate "bonus tax rate." What an employer withholds from the bonus cheque itself can look higher, because payroll software often uses the CRA's bonus method to calculate withholding on an irregular payment, but that's just a withholding mechanic. It settles out at tax time either way.

What genuinely changes how much of a bonus you keep is whether your salary has already passed this year's **CPP and EI ceilings** — the points past which no more CPP or EI is deducted for the rest of the calendar year. For **2026**, those are:

- **CPP maximum pensionable earnings: $74,600**
- **EI maximum insurable earnings: $68,900**

Once your year-to-date earnings clear both, a bonus on top loses nothing to CPP or EI — only income tax. Below both, it loses the full CPP (5.95%) and EI (1.63%) rates on top of tax, same as any other dollar of pay.

We ran $1,000, $2,000, and $5,000 bonuses through the CanPay Insights tax engine at two salaries — $60,000 (below both ceilings) and $90,000 (above both) — for a single filer paid bi-weekly, in every province.

### Key findings

- **A $5,000 bonus on a $60,000 Ontario salary nets $3,216 (64.3%).** The same $5,000 bonus on a $90,000 Ontario salary nets $3,517.50 (70.4%) — six points more, almost entirely because the higher salary has already cleared the CPP and EI ceilings for the year.
- **The gap between the two salaries holds in every province checked**, though its size varies with provincial tax brackets: from about 2.6 points in Prince Edward Island to about 6.5 points in Quebec.
- **Bonus size barely changes the percentage kept, at a given salary.** A $1,000 and a $5,000 bonus keep almost the same share, because both usually sit inside the same tax bracket — it's the salary underneath the bonus, not the bonus's own size, that moves the percentage.
- **British Columbia keeps the largest share of a bonus at both salaries checked; Quebec and Nova Scotia keep the smallest.**

### What a bonus nets you, by province — $60,000 salary (below the 2026 CPP/EI ceilings)

Add the bonus to a $60,000 salary and gross income for the year becomes $61,000, $62,000, or $65,000.

| Province | $1,000 bonus nets | $2,000 bonus nets | $5,000 bonus nets |
| --- | --- | --- | --- |
| British Columbia | $657.92 (65.8%) | $1,315.83 (65.8%) | $3,289.58 (65.8%) |
| Alberta | $656.53 (65.7%) | $1,308.75 (65.4%) | $3,218.93 (64.4%) |
| Ontario | $643.20 (64.3%) | $1,286.40 (64.3%) | $3,216.00 (64.3%) |
| Saskatchewan | $613.62 (61.4%) | $1,227.24 (61.4%) | $3,068.11 (61.4%) |
| Manitoba | $611.34 (61.1%) | $1,222.69 (61.1%) | $3,056.72 (61.1%) |
| Prince Edward Island | $603.36 (60.3%) | $1,206.72 (60.3%) | $3,016.80 (60.3%) |
| New Brunswick | $598.05 (59.8%) | $1,196.09 (59.8%) | $2,990.24 (59.8%) |
| Newfoundland and Labrador | $592.64 (59.3%) | $1,185.27 (59.3%) | $2,963.18 (59.3%) |
| Nova Scotia | $588.24 (58.8%) | $1,176.48 (58.8%) | $2,900.03 (58.0%) |
| Quebec | $570.35 (57.0%) | $1,140.71 (57.0%) | $2,851.77 (57.0%) |

### What a bonus nets you, by province — $90,000 salary (above the 2026 CPP/EI ceilings)

Add the bonus to a $90,000 salary and gross income for the year becomes $91,000, $92,000, or $95,000.

| Province | $1,000 bonus nets | $2,000 bonus nets | $5,000 bonus nets |
| --- | --- | --- | --- |
| British Columbia | $718.00 (71.8%) | $1,436.00 (71.8%) | $3,590.00 (71.8%) |
| Ontario | $703.50 (70.4%) | $1,407.00 (70.4%) | $3,517.50 (70.4%) |
| Alberta | $695.00 (69.5%) | $1,390.00 (69.5%) | $3,475.00 (69.5%) |
| Saskatchewan | $670.00 (67.0%) | $1,340.00 (67.0%) | $3,350.00 (67.0%) |
| Manitoba | $667.50 (66.8%) | $1,335.00 (66.8%) | $3,337.50 (66.8%) |
| New Brunswick | $655.00 (65.5%) | $1,310.00 (65.5%) | $3,275.00 (65.5%) |
| Newfoundland and Labrador | $643.25 (64.3%) | $1,280.25 (64.0%) | $3,191.25 (63.8%) |
| Quebec | $635.03 (63.5%) | $1,270.06 (63.5%) | $3,175.14 (63.5%) |
| Nova Scotia | $628.30 (62.8%) | $1,256.60 (62.8%) | $3,141.50 (62.8%) |
| Prince Edward Island | $629.00 (62.9%) | $1,258.00 (62.9%) | $3,145.00 (62.9%) |

### Why the gap exists

Compare Ontario at both salaries: a $5,000 bonus nets $3,216 (64.3%) at $60,000, but the same $5,000 bonus nets $3,517.50 (70.4%) at $90,000 — a 6.0-point gap. Ontario's own marginal income tax rate is actually *higher* around $90,000 than around $60,000, which should cut the other way. The reason the bonus still nets more at $90,000 is that CPP (5.95%) and EI (1.63%) — nearly 7.6 cents of every dollar between them — simply don't apply once the salary underneath has already passed $74,600 and $68,900 for the year. The income tax bite grows a little; the CPP/EI bite disappears entirely; the second effect wins.

### What this means for your own bonus

If your 2026 salary is already above $74,600, a year-end bonus on top of it will cost you only income tax — no CPP, no EI. If it's below that, expect the bonus to carry the same CPP and EI load as a regular paycheque, on top of tax. Either way, the actual percentage kept depends on your real salary, province, and how your employer's payroll already withheld CPP and EI earlier in the year. To check your own numbers, use the free [CanPay Insights take-home pay calculator](/), or see the mechanics of why one extra dollar of income is taxed differently from your average dollar in the [marginal vs. average tax rate guide](/marginal-vs-average-tax-rate). For deductions on their own, see the [CPP & EI calculator](/cpp-ei-calculator); for a province-by-province view of take-home pay generally, see [compare provinces](/compare-provinces) or the [Ontario](/ontario-paycheck-calculator) and [British Columbia](/bc-paycheck-calculator) paycheck calculators used above.

## Sources & disclaimer

The 2026 CPP maximum pensionable earnings ($74,600) and EI maximum insurable earnings ($68,900) are the figures the Canada Revenue Agency and Service Canada publish each year for CPP and EI payroll deductions, and match the constants the CanPay Insights tax engine already uses throughout its 2026 coverage, including [our CPP 2027 ceiling article](/blog/cpp-2027-ceiling-confirmed) and [EI premium rate article](/blog/ei-premium-rate-2027). The general description of the CRA's bonus withholding method reflects how Canadian payroll software commonly calculates withholding on irregular payments; it describes withholding only, not final tax liability, which this article computes directly. All bonus and take-home figures are calculated by the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2, and EI, for a single filer with basic personal amounts only, paid bi-weekly, with no other deductions or credits claimed. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-43',
    slug: 'cra-2027-tax-brackets-confirmed',
    title: '2027 Tax Brackets Confirmed: CRA Sets Indexation at 2.6%',
    subtitle:
      "The CRA has posted the 2027 indexation rate — 2.6%, up from 2.0% in 2026 — which moves the federal tax brackets and the basic personal amount for next year. Nobody's rate changes; the income it takes to reach each rate does.",
    excerpt:
      "The CRA's 2027 indexation rate is 2.6%, confirmed on its indexation adjustment page dated November 26, 2026. The federal 14% bracket now covers the first $60,044 of income (up from $58,523), and the basic personal amount rises to $16,879 (up from $16,452). Run the two years' numbers against the same $75,000 salary and the 2027 federal tax bill is $158.65 lower — down from what 2026's brackets would have charged on the identical income.",
    metaTitle: '2027 Tax Brackets Confirmed: CRA Sets Indexation at 2.6%',
    metaDescription:
      "The CRA confirms 2027 indexation at 2.6%: the basic personal amount rises to $16,879 and the 14% bracket extends to $60,044.",
    keywords: [
      '2027 tax brackets canada',
      'cra indexation rate 2027',
      'basic personal amount 2027',
      'federal tax brackets 2027',
      'canada income tax changes 2027',
      '2027 indexation adjustment',
    ],
    category: 'news',
    tags: ['CRA', 'Tax Brackets', 'Indexation', '2027'],
    publishedAt: '2026-12-01',
    readTime: 6,
    imageUrl: '/blog/covers/cra-2027-tax-brackets-confirmed.png',
    directAnswer:
      "The Canada Revenue Agency has confirmed the 2027 indexation rate at 2.6%, up from 2.0% in 2026, on its indexation adjustment page (dated November 26, 2026). That moves every indexed federal tax figure: the first federal tax bracket (still 14%, unchanged since 2026) now covers income up to $60,044, up from $58,523, and the maximum basic personal amount rises to $16,879, up from $16,452. None of the rates themselves changed — only the income thresholds at which each rate starts. Comparing the two years' brackets and basic personal amounts at the same salary, a worker earning $75,000 or $100,000 owes $158.65 less federal tax under the 2027 numbers — down from what 2026's brackets and basic personal amount would charge on identical income; a worker earning $40,000 or $50,000 owes $59.78 less, down from 2026's figures, purely from the bigger basic personal amount.",
    faq: [
      {
        question: "What is the CRA's 2027 indexation rate, and how does it compare to recent years?",
        answer:
          "2.6%, confirmed on the CRA's indexation adjustment page, dated November 26, 2026. That is up from 2.0% in 2026, but still below 2.7% in 2025 and well below 4.7% in 2024 — the indexation rate tracks a 12-month measure of inflation, so it moves with the Consumer Price Index rather than following a fixed schedule.",
      },
      {
        question: 'What are the new 2027 federal tax brackets?',
        answer:
          "14% on the first $60,044 of taxable income (up from $58,523 in 2026), 20.5% from $60,044 to $120,088 (was $58,523 to $117,045), 26% from $120,088 to $186,157 (was $117,045 to $181,440), 29% from $186,157 to $265,203 (was $181,440 to $258,482), and 33% above $265,203 (was above $258,482). Every rate is unchanged — the 14% lowest rate has been locked in by law since 2026 — only the thresholds moved, by the confirmed 2.6%.",
      },
      {
        question: 'How much does the basic personal amount rise in 2027?',
        answer:
          "The maximum federal basic personal amount — the income every taxpayer shelters from federal tax before any other credits — rises to $16,879 for the 2027 tax year, a $427 increase. As a federal tax credit at the 14% lowest rate, that extra $427 of sheltered income is worth $59.78 in reduced federal tax to anyone whose net income stays below the credit's phase-out range, which also moved: it now starts at $186,157 and finishes at $265,203 net income, above which the credit drops to a base amount of $15,214.",
      },
      {
        question: 'How much is this actually worth on my paycheque, in dollars?',
        answer:
          "Comparing federal tax only, at the same salary under each year's brackets and basic personal amount: at $40,000 or $50,000, both years still fall entirely in the lowest bracket, so the only difference is the bigger basic personal amount — a flat $59.78 saved. At $75,000 or $100,000, both years fall in the second bracket (20.5%), so the saving is $158.65 — the $59.78 basic-personal-amount saving plus roughly $98.87 from more income being taxed at 14% instead of 20.5%. These are CanPay Insights' own calculations comparing the confirmed 2026 and 2027 federal brackets and basic personal amount at a fixed income; they exclude CPP, EI, and provincial tax, and are not themselves published by the CRA.",
      },
      {
        question: 'Does this change my tax bill for 2026, or anything on my current paycheque?',
        answer:
          "No. These figures apply to the 2027 tax year — income earned, and payroll deducted, from January 1, 2027 onward. Your 2026 federal brackets and basic personal amount stay exactly as they've been all year: 14% on the first $58,523, and a maximum basic personal amount of $16,452.",
      },
      {
        question: "What else moves because of this year's 2.6% indexation?",
        answer:
          "A long list of income-tested benefits and credits, all confirmed on the same CRA page: the Canada Workers Benefit, Canada Child Benefit, Child Disability Benefit, and Canada Groceries and Essentials Benefit amounts and thresholds (most taking effect with the new benefit year starting July 2027, rather than January), the age amount, disability amount, and medical expense thresholds, and the Old Age Security repayment (clawback) threshold, which rises to $97,801. The 2027 TFSA limit ($7,500) and CPP ceiling ($76,700) are confirmed separately and were already covered in our [TFSA and RRSP](/blog/tfsa-rrsp-limits-2027) and [CPP ceiling](/blog/cpp-2027-ceiling-confirmed) articles.",
      },
    ],
    content: `
## The number behind every other 2027 figure just got confirmed

Each year the Canada Revenue Agency adjusts a long list of federal tax figures for inflation — not by legislating new numbers one at a time, but by applying a single indexation rate to all of them at once. For 2027, that rate is **2.6%**, confirmed on the CRA's [indexation adjustment page](https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html), which carries a page-modified date of November 26, 2026.

That single number is why the federal tax brackets, the basic personal amount, the Canada Workers Benefit, the Canada Child Benefit, and dozens of other thresholds all move by roughly the same percentage every year. None of the tax *rates* change — the lowest federal rate has been locked at 14% since 2026, and the four rates above it (20.5%, 26%, 29%, 33%) haven't moved in years. What changes is the income it takes to reach each rate.

### How this year's rate compares

| Tax year | Indexation increase |
| --- | --- |
| 2024 | 4.7% |
| 2025 | 2.7% |
| 2026 | 2.0% |
| **2027** | **2.6%** |

2027's rate is higher than 2026's, reversing two straight years of slowing indexation — but it's still below 2025's 2.7%, and well below 2024's 4.7%. The rate tracks a 12-month measure of consumer price inflation, so it rises and falls with it rather than following a fixed schedule.

## The 2027 federal tax brackets

| 2027 taxable income | Rate | vs. the prior tax year |
| --- | --- | --- |
| $0 – $60,044 | 14% | up from $0 – $58,523 |
| $60,044 – $120,088 | 20.5% | up from $58,523 – $117,045 |
| $120,088 – $186,157 | 26% | up from $117,045 – $181,440 |
| $186,157 – $265,203 | 29% | up from $181,440 – $258,482 |
| Above $265,203 | 33% | up from above $258,482 |

Every threshold rose by the confirmed 2.6% (rounded to the nearest dollar by the CRA). The practical effect: anyone whose income doesn't change from 2026 to 2027 gets to keep a slightly larger share of it taxed at the lower rate just below them, because the ceiling of each bracket moved up while their income stood still.

## The basic personal amount rises too

| Figure | 2027 | vs. the prior tax year |
| --- | --- | --- |
| Maximum basic personal amount | **$16,879** | up from $16,452 |
| Base basic personal amount (high-income) | **$15,214** | up from $14,829 |
| Net income where the credit starts phasing down | $186,157 | up from $181,440 |
| Net income where the credit reaches its base amount | $265,203 | up from $258,482 |

The basic personal amount is the income every taxpayer shelters from federal tax before any other credit, applied as a 14% tax credit rather than a straight deduction. Its bigger 2027 maximum, on its own, is worth **$427 × 14% = $59.78** in reduced federal tax to anyone whose net income stays below the phase-out range.

## What that's actually worth on your paycheque

Holding income fixed and comparing the two years' brackets and basic personal amount directly shows how much the indexation itself is worth — separate from any raise:

| Annual salary | 2026 federal tax | 2027 federal tax (same income) | Saved |
| --- | --- | --- | --- |
| $40,000 | $3,296.72 | $3,236.94 | $59.78 |
| $50,000 | $4,696.72 | $4,636.94 | $59.78 |
| $75,000 | $9,267.73 | $9,109.08 | $158.65 |
| $100,000 | $14,392.73 | $14,234.08 | $158.65 |

At $40,000 and $50,000, both years' income sits entirely inside the lowest 14% bracket, so the only difference is the bigger basic personal amount — a flat $59.78. At $75,000 and $100,000, both years' income reaches into the second bracket (20.5%), so the saving is larger: $158.65, made up of the same $59.78 basic-personal-amount effect plus about $98.87 from an extra $1,521 of income now taxed at 14% instead of 20.5%. These are CanPay Insights' own calculations — federal tax only, before CPP, EI, or provincial tax, assuming a single filer claiming only the basic personal amount with identical income in both years — not figures published by the CRA.

## Not a 2026 change

None of this touches your current paycheque. Everything above applies to income earned, and tax deducted, from January 1, 2027 onward. Your 2026 federal bracket and basic personal amount are unchanged for the rest of this year: 14% on the first $58,523, with a maximum basic personal amount of $16,452.

## The same 2.6% moves a long list of other figures

The CRA's indexation adjustment page applies the same rate across dozens of other thresholds, most of which take effect with the new benefit year starting July 2027 rather than January: the Canada Workers Benefit, the Canada Child Benefit, the Child Disability Benefit, the Canada Groceries and Essentials Benefit, the age amount, the disability amount, and the Old Age Security repayment (clawback) threshold, which rises to $97,801. Two related 2027 figures were already confirmed separately and covered on this site: the [2027 TFSA contribution limit ($7,500) and RRSP limit](/blog/tfsa-rrsp-limits-2027), and the [2027 CPP earnings ceiling ($76,700)](/blog/cpp-2027-ceiling-confirmed), both of which follow their own indexing formulas rather than the personal-income-tax indexation rate.

## See it against your own paycheque

For your exact 2026 take-home pay under today's rules, use the free [CanPay Insights take-home pay calculator](/), or see how a marginal tax rate differs from your average rate in our [marginal vs. average tax rate guide](/marginal-vs-average-tax-rate). For CPP and EI on their own, see the [CPP & EI calculator](/cpp-ei-calculator); for a province-by-province view of take-home pay generally, see [compare provinces](/compare-provinces).

## Sources & disclaimer

The 2027 indexation rate (2.6%), the 2027 federal tax bracket thresholds ($60,044, $120,088, $186,157, $265,203), the 2027 basic personal amount figures ($16,879 maximum, $15,214 base, with the phase-out range from $186,157 to $265,203), and the other 2027 figures cited above (Old Age Security repayment threshold of $97,801, and the general list of benefits affected) are quoted directly from the Canada Revenue Agency's ["Indexation adjustment for personal income tax and benefit amounts" page](https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html). That CRA page carries a page-modified date of November 26, 2026. The federal bracket thresholds for the prior tax year ($58,523, $117,045, $181,440, $258,482) and basic personal amount figures ($16,452 maximum) match the constants the CanPay Insights tax engine already uses. The history of indexation rates by year (4.7% for 2024, 2.7% for 2025, 2.0% for 2026) is drawn from the same CRA page's own historical figures. The salary-by-salary federal tax comparison is CanPay Insights' own arithmetic, applying the confirmed 2027 brackets and basic personal amount to fixed incomes and comparing the result down from what the prior tax year's brackets would have charged; it is not itself quoted from a government source, and excludes CPP, EI, and provincial tax. This is general information, not tax or financial advice — confirm your own figures with the [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency.html).
`,
  },
  {
    id: 'study-44',
    slug: 'average-weekly-earnings-september-2026',
    title: "Canada's Average Paycheque Hit $1,357.92 a Week in September — Here's the After-Tax Number by Province",
    subtitle:
      "Statistics Canada's payroll survey — a different measure than the monthly jobs report — put average weekly earnings at $1,357.92 in September 2026, up 3.3% from a year earlier. We ran that figure, and every province's own number, through the CanPay Insights tax engine.",
    excerpt:
      "Statistics Canada's Survey of Employment, Payrolls and Hours put average weekly earnings at $1,357.92 in September 2026, up 3.3% year-over-year, in a release published November 26, 2026. Annualized, that is $70,611.84 in gross pay. Run through the CanPay Insights tax engine for a single worker claiming only the basic personal amount, an Ontario resident earning exactly that keeps $54,187.87 of it — an effective deduction rate of 23.3%. Here is the same math for every province and territory, using each one's own average weekly earnings.",
    metaTitle: 'Average Paycheque Hits $1,357.92/Week in September',
    metaDescription:
      "StatCan's payroll survey: Canada's average weekly earnings hit $1,357.92 in September 2026, up 3.3%. See what that nets after tax, by province.",
    keywords: [
      'average weekly earnings canada 2026',
      'average salary canada 2026',
      'statistics canada payroll survey september 2026',
      'seph average weekly earnings',
      'canada job vacancies september 2026',
      'average canadian paycheque after tax',
    ],
    category: 'news',
    tags: ['Wage Growth', 'Statistics Canada', 'Payroll', '2026'],
    publishedAt: '2026-12-02',
    readTime: 7,
    imageUrl: '/blog/covers/average-weekly-earnings-september-2026.png',
    directAnswer:
      "Statistics Canada's Survey of Employment, Payrolls and Hours (SEPH) — a different survey than the monthly Labour Force Survey that this site's other wage coverage usually tracks — put average weekly earnings in Canada at $1,357.92 in September 2026, up 3.3% year-over-year, in a release published November 26, 2026. Annualized (× 52), that is $70,611.84 in gross pay. Run through the CanPay Insights tax engine for a single full-time worker claiming only the basic personal amount, that income nets $54,187.87 a year ($1,042.07 a week) in Ontario, a 23.3% effective deduction rate once federal tax, provincial tax, CPP, and EI are all counted. The same release also reported payroll employment up 127,800 (+0.7%) year-over-year and job vacancies at 528,100, their first month-over-month increase since December 2025.",
    faq: [
      {
        question: "What exactly did Statistics Canada report, and how is it different from the Labour Force Survey?",
        answer:
          "Statistics Canada's Survey of Employment, Payrolls and Hours (SEPH) for September 2026, released November 26, 2026, reported average weekly earnings of $1,357.92, up 3.3% year-over-year. SEPH draws on employer payroll records, unlike the Labour Force Survey (LFS) this site covers monthly, which phones households and reports an hourly wage figure. The two surveys measure different things — SEPH's weekly-earnings figure reflects total pay including overtime and bonuses, divided by payroll employee counts, so it can move for reasons unrelated to any single worker's raise, such as a shift in the mix of full-time versus part-time jobs.",
      },
      {
        question: 'How much is $1,357.92 a week after tax?',
        answer:
          "It depends on province, because provincial tax rates differ. Annualized to $70,611.84 and run through the CanPay Insights tax engine for a single filer claiming only the basic personal amount: an Ontario resident keeps $54,187.87 a year ($1,042.07 a week), a 23.3% effective deduction rate. These are CanPay Insights' own calculations applying 2026 federal and provincial tax, CPP/CPP2, and EI to the SEPH national figure; they are not themselves published by Statistics Canada.",
      },
      {
        question: 'Which province had the highest and lowest average weekly earnings in September 2026?',
        answer:
          "Among the 10 provinces, Alberta had the highest average weekly earnings at $1,409.70 (up 3.1% year-over-year), and Nova Scotia had the lowest at $1,220.78 (up 2.9%). All three territories reported higher averages than every province — Nunavut topped the whole country at $1,918.95, up a striking 8.2% year-over-year, a figure that moves more than provincial figures do because the territory's payroll base is much smaller.",
      },
      {
        question: 'Why did Prince Edward Island show 13.3% year-over-year wage growth — is that real?',
        answer:
          "That figure (average weekly earnings of $1,292.62, up 13.3% year-over-year) is exactly what Statistics Canada's September 2026 SEPH release reports for P.E.I. We are not aware of a data correction or footnote attached to it as of this writing. It is plausible rather than certainly representative of typical P.E.I. raises: SEPH figures for small provinces and territories are based on far fewer payroll records than Ontario or Quebec, so a shift in which employers or industries are hiring can swing the average sharply without reflecting a province-wide pay increase. Treat single-month, small-jurisdiction SEPH changes as noisier than the national figure.",
      },
      {
        question: 'What else did the September 2026 release show about jobs?',
        answer:
          "Payroll employment was 'little changed' in September (+9,700; +0.1%), following a cumulative decline of 31,400 (-0.2%) in July and August, but was up 127,800 (+0.7%) over the prior 12 months. Job vacancies rose to 528,100, up 17,300 (+3.4%) from August — described by Statistics Canada as the first increase in job vacancies since December 2025 — and up 35,900 (+7.3%) year-over-year.",
      },
      {
        question: 'Does this change my own paycheque?',
        answer:
          "No. This is a national statistical average, not a rate or threshold that applies to any individual's pay. Your own take-home pay depends on your actual salary, province, and pay frequency — use the free [CanPay Insights calculator](/) to run your own numbers, or [compare provinces](/compare-provinces) to see how the same salary differs across the country.",
      },
    ],
    content: `
## A different survey, with a different number

Most of this site's wage coverage tracks the Labour Force Survey (LFS) — the monthly household survey that produces Canada's unemployment rate and an average *hourly* wage. Statistics Canada runs a second, separate survey of employers' own payroll records: the Survey of Employment, Payrolls and Hours (SEPH). Its headline figure is average *weekly* earnings, and its September 2026 edition — [released November 26, 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261126/dq261126a-eng.htm) — just landed.

**Average weekly earnings across Canada hit $1,357.92 in September 2026, up 3.3% year-over-year.** Statistics Canada notes this figure reflects total pay, including overtime and bonuses, and can move for reasons unrelated to individual raises — such as a shift in the mix of full-time and part-time jobs, or in which industries are hiring.

### The rest of the release

| Measure | September 2026 | Change |
| --- | --- | --- |
| Payroll employment | — | +9,700 (+0.1%) from August; +127,800 (+0.7%) year-over-year |
| Job vacancies | 528,100 | +17,300 (+3.4%) from August — first increase since December 2025; +35,900 (+7.3%) year-over-year |

Payroll employment had slipped a cumulative 31,400 (-0.2%) over July and August, so September's small gain breaks that run, even as the year-over-year trend stayed positive.

## What $1,357.92 a week is worth after tax

Annualized (× 52 weeks), the national average weekly earnings figure works out to **$70,611.84** in gross annual pay — a calculation Statistics Canada does not itself publish, but one anyone comparing this figure to an annual salary would naturally make. Running that income through the CanPay Insights tax engine for a single full-time worker claiming only the basic personal amount, with 2026 federal and provincial tax, CPP/CPP2, and EI all applied:

| Measure | Amount (Ontario) |
| --- | --- |
| Take-home / year | **$54,187.87** |
| Take-home / week | $1,042.07 |
| Effective deduction rate | 23.3% |

## Every province and territory, using its own average

The national figure blends very different provincial numbers. Here is each province and territory's own September 2026 average weekly earnings, as reported by Statistics Canada:

| Province/territory | Avg. weekly earnings (Sept. 2026) | 12-month change |
| --- | --- | --- |
| Nunavut | $1,918.95 | +8.2% |
| Northwest Territories | $1,773.27 | +1.5% |
| Yukon | $1,536.40 | +1.2% |
| Alberta | $1,409.70 | +3.1% |
| Ontario | $1,393.46 | +3.2% |
| British Columbia | $1,374.36 | +4.9% |
| Saskatchewan | $1,318.72 | +3.5% |
| Quebec | $1,302.35 | +2.5% |
| Newfoundland and Labrador | $1,300.81 | +0.9% |
| Prince Edward Island | $1,292.62 | +13.3% |
| New Brunswick | $1,271.76 | +6.1% |
| Manitoba | $1,235.55 | +3.9% |
| Nova Scotia | $1,220.78 | +2.9% |

Annualized, and run through the CanPay Insights tax engine the same way as the national figure above, each jurisdiction's own average turns into:

| Province/territory | Annualized gross | Take-home / year | Take-home / week | Effective deduction rate |
| --- | --- | --- | --- | --- |
| Alberta | $73,304.40 | $56,253.21 | $1,081.79 | 23.3% |
| Ontario | $72,459.92 | $55,400.94 | $1,065.40 | 23.5% |
| British Columbia | $71,466.72 | $55,332.35 | $1,064.08 | 22.6% |
| Saskatchewan | $68,573.44 | $51,780.42 | $995.78 | 24.5% |
| Quebec | $67,722.20 | $49,732.93 | $956.40 | 26.6% |
| Newfoundland and Labrador | $67,642.12 | $50,291.79 | $967.15 | 25.7% |
| Prince Edward Island | $67,216.24 | $49,776.83 | $957.25 | 25.9% |
| New Brunswick | $66,131.52 | $49,714.55 | $956.05 | 24.8% |
| Manitoba | $64,248.60 | $48,369.76 | $930.19 | 24.7% |
| Nova Scotia | $63,480.56 | $46,758.44 | $899.20 | 26.3% |
| Yukon | $79,892.80 | $60,966.47 | $1,172.43 | 23.7% |
| Northwest Territories | $92,210.04 | $69,681.39 | $1,340.03 | 24.4% |
| Nunavut | $99,785.40 | $76,498.28 | $1,471.12 | 23.3% |

*Take-home figures are CanPay Insights' own calculations — 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP in Quebec), and EI, for a single full-time worker with the basic personal amount only — applied to each jurisdiction's own September 2026 average weekly earnings, annualized. They are not themselves published by Statistics Canada, and a real paycheque varies with credits, benefits, and actual hours.*

Alberta's lower provincial tax burden puts it ahead of Ontario on take-home pay despite a smaller gross figure, while Nova Scotia's combination of the lowest average earnings and one of the higher provincial tax rates gives it the smallest take-home figure among the provinces. All three territories report higher average earnings than every province, with Nunavut topping the whole country at $1,918.95 a week.

### A word on P.E.I.'s outlier number

Prince Edward Island's reported 13.3% year-over-year increase stands well above every other province's growth rate. That is exactly what Statistics Canada's release shows, with no correction or footnote attached as of this writing — but SEPH figures for small jurisdictions rest on far fewer payroll records than Ontario or Quebec, so a shift in which employers are adding staff can swing a small province's average sharply in a single month without reflecting a broad-based pay increase there.

## What it means for your own paycheque

$1,357.92 a week is a national average, not anyone's actual salary. Your own take-home pay depends on your real income, province, and pay frequency. Use the free [CanPay Insights take-home pay calculator](/salary-after-tax-canada) to run your own numbers, or use [compare provinces](/compare-provinces) to see how the same salary changes across the country. For CPP and EI on their own, see the [CPP & EI calculator](/cpp-ei-calculator); for the Labour Force Survey's hourly-wage series this site tracks monthly, see our [September 2026 wage growth coverage](/blog/wage-growth-september-2026).

## Sources & disclaimer

Average weekly earnings ($1,357.92 national, with the per-province and per-territory figures cited above), the year-over-year change (3.3% national, with province/territory changes as cited), payroll employment figures (+9,700 in September, a 31,400 cumulative July–August decline, +127,800 year-over-year), and job vacancy figures (528,100, +17,300 from August, +35,900 year-over-year) are all quoted directly from Statistics Canada's ["Payroll employment, earnings and hours, and job vacancies, September 2026"](https://www150.statcan.gc.ca/n1/daily-quotidien/261126/dq261126a-eng.htm) release, published November 26, 2026. The annualized gross figures (weekly earnings × 52), and every take-home, effective-deduction-rate, and weekly-take-home figure in this article, are CanPay Insights' own calculations using the 2026 tax engine for a single full-time worker claiming only the basic personal amount; none of those derived figures are themselves published by Statistics Canada. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-45',
    slug: 'take-home-pay-60000-by-province-2026',
    title: '$60,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'A round, common benchmark salary run through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories.',
    excerpt:
      'A $60,000 salary nets $48,773 a year in Nunavut but only $44,726 in Nova Scotia — a $4,047 gap, almost all of it provincial tax. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $60,000 by Province (2026)',
    metaDescription:
      'A $60,000 salary nets $44,726 to $48,773 depending on province in 2026, a $4,047 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      'take home pay 60000 canada',
      '60000 salary after tax',
      'take home pay by province 2026',
      '60k salary canada tax',
      'salary after tax canada province comparison',
      'how much is 60000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-12-03',
    readTime: 6,
    imageUrl: '/blog/covers/take-home-pay-60000-by-province-2026.png',
    directAnswer:
      'A $60,000 salary nets between $44,726 (Nova Scotia) and $48,773 (Nunavut) after federal tax, provincial tax, CPP/QPP, and EI in 2026 — a $4,047 gap driven almost entirely by provincial income tax. Ontario nets $47,340 a year ($3,945 a month), British Columbia $47,755, Alberta $47,691, and Quebec $45,329. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row by row against the CRA’s payroll deduction tables.',
    faq: [
      {
        question: 'How much is $60,000 after tax in Ontario?',
        answer:
          'A $60,000 salary nets $47,340 a year in Ontario in 2026, or $3,945 a month, after federal tax, Ontario tax, CPP, and EI — an effective deduction rate of 21.1%.',
      },
      {
        question: 'Which province keeps the most of a $60,000 salary?',
        answer:
          'Nunavut. A $60,000 salary there nets $48,773 a year, an 18.7% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $60,000 salary?',
        answer:
          'Nova Scotia. The same $60,000 salary nets just $44,726 there, a 25.5% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $60,000 salary?',
        answer:
          'CPP and EI together come to $4,340 a year in every province except Quebec, where CPP is replaced by the Quebec Pension Plan and QPIP, totalling $4,598 — a net $258 more, since Quebec’s QPP and QPIP premiums outweigh its own, slightly lower EI rate.',
      },
      {
        question: 'Why is federal tax lower in Quebec but take-home pay still near the bottom?',
        answer:
          'Quebec residents get a federal tax abatement worth $911 on a $60,000 salary, so federal tax is $4,427 instead of $5,338 everywhere else. But Quebec’s own provincial tax on that salary is $5,647, among the highest in Canada, which more than cancels out the abatement.',
      },
      {
        question: 'Does the provincial ranking change at $60,000 versus other salaries?',
        answer:
          'Yes, in two spots — and $60,000 is exactly where the switch happens. At $55,000, Newfoundland and Labrador edges out Manitoba, and Quebec edges out Prince Edward Island. At $60,000 and at $65,000, both pairs flip: Manitoba moves ahead of Newfoundland and Labrador, and Prince Edward Island moves ahead of Quebec. Nunavut and Nova Scotia stay at the top and bottom of the list at every income level checked.',
      },
    ],
    content: `
## A $60,000 salary is not the same paycheque everywhere

Gross pay of $60,000 — a common, round benchmark salary — looks identical on an offer letter no matter where in Canada the job is. What lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $60,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/QPP + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$48,773** | $4,064 | $5,338 | $1,549 | $4,340 | $11,227 | 18.7% |
| 2 | Northwest Territories | **$47,938** | $3,995 | $5,338 | $2,384 | $4,340 | $12,062 | 20.1% |
| 3 | Yukon | **$47,885** | $3,990 | $5,338 | $2,437 | $4,340 | $12,115 | 20.2% |
| 4 | British Columbia | **$47,755** | $3,980 | $5,338 | $2,567 | $4,340 | $12,245 | 20.4% |
| 5 | Alberta | **$47,691** | $3,974 | $5,338 | $2,631 | $4,340 | $12,309 | 20.5% |
| 6 | Ontario | **$47,340** | $3,945 | $5,338 | $2,982 | $4,340 | $12,660 | 21.1% |
| 7 | Saskatchewan | **$46,520** | $3,877 | $5,338 | $3,802 | $4,340 | $13,480 | 22.5% |
| 8 | New Brunswick | **$46,048** | $3,837 | $5,338 | $4,274 | $4,340 | $13,952 | 23.3% |
| 9 | Manitoba | **$45,772** | $3,814 | $5,338 | $4,550 | $4,340 | $14,228 | 23.7% |
| 10 | Newfoundland and Labrador | **$45,763** | $3,814 | $5,338 | $4,559 | $4,340 | $14,237 | 23.7% |
| 11 | Prince Edward Island | **$45,447** | $3,787 | $5,338 | $4,875 | $4,340 | $14,553 | 24.3% |
| 12 | Quebec | **$45,329** | $3,777 | $4,427 | $5,647 | $4,598 | $14,671 | 24.5% |
| 13 | Nova Scotia | **$44,726** | $3,727 | $5,338 | $5,596 | $4,340 | $15,274 | 25.5% |

The spread between the best and worst outcome on an identical salary is **$4,047 a year** — about $337 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$5,338** in every province except Quebec. CPP and EI barely move either, at **$4,340** everywhere except Quebec. The entire $4,047 spread between the best and worst province comes from provincial income tax, which ranges from **$1,549** in Nunavut to **$5,596** in Nova Scotia — more than a threefold difference on the same income.

The three territories and British Columbia take the least, because their tax brackets and basic personal amounts are more generous at this income level. Atlantic Canada and Quebec take the most, because their provincial brackets climb faster and their basic personal amounts are smaller.

## Quebec is a special case

Quebec workers pay **$911 less federal tax** on $60,000 than everyone else ($4,427 instead of $5,338) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay **$258 more** into QPP/QPIP and EI combined than the rest of Canada ($4,598 versus $4,340).

None of that saves Quebec workers money overall: **provincial tax in Quebec is $5,647** on a $60,000 salary, among the highest in the country, more than enough to offset the federal discount. Net result: $45,329 take-home, second-lowest in Canada.

## $60,000 is exactly where two provinces swap places

This is not simply a scaled-down version of the $55,000 or $65,000 comparisons — and $60,000 happens to sit right at the point where two pairs of provinces trade positions. At $55,000, the order runs Nunavut, Northwest Territories, Yukon, British Columbia, Alberta, Ontario, Saskatchewan, New Brunswick, **Newfoundland and Labrador, Manitoba**, **Quebec, Prince Edward Island**, Nova Scotia. At $60,000 — and again at $65,000 — both of those pairs flip: **Manitoba** moves ahead of **Newfoundland and Labrador**, and **Prince Edward Island** moves ahead of **Quebec**. Nunavut and Nova Scotia stay at the top and bottom of the list at every income level checked; it's only the middle of the pack that reorders, as each province's tax brackets and basic personal amount interact differently with a rising salary.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependants, no other credits — so the 13 numbers are directly comparable to each other. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For the same comparison at other salaries, see the [$55,000 salary breakdown](/blog/take-home-pay-55000-by-province-2026) and the [$65,000 salary breakdown](/blog/take-home-pay-65000-by-province-2026) by province. For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator) and [EI Premium Rate for 2027](/blog/ei-premium-rate-2027). This is general information, not financial advice.
`,
  },
  {
    id: 'study-46',
    slug: 'wage-growth-november-2026',
    title: "Wages Jump to 2.4% as 24,000 Jobs Return and Unemployment Falls to 6.4%",
    subtitle:
      "Statistics Canada's November Labour Force Survey shows the labour market stabilizing after three rough months, with wage growth hitting its fastest pace since August and unemployment easing for the first time since July. We ran the new average wage through the CanPay Insights tax engine to see what it is worth after tax.",
    excerpt:
      'Average hourly wages rose 2.4% year-over-year in November 2026, up from 2.2% in October, as employment rose by 24,000 and the unemployment rate fell to 6.4%. Against the most recent 3.1% inflation reading, the after-tax real-wage gap narrowed to roughly $569 to $615 a year for a full-time worker on the national average wage, the smallest shortfall since July.',
    metaTitle: 'Wages Up 2.4% in November, Unemployment Falls to 6.4%',
    metaDescription:
      "Canada added 24,000 jobs in November 2026 and wages rose 2.4% to $37.88/hr. See the after-tax real-wage gap for every province, from our tax engine.",
    keywords: [
      'canada wage growth november 2026',
      'statistics canada labour force survey november 2026',
      'canada jobs report november 2026',
      'canada unemployment rate 6.4 percent',
      'real wage growth canada 2026',
      'is my raise keeping up with inflation canada',
    ],
    category: 'news',
    tags: ['Wage Growth', 'Jobs Report', 'Inflation', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-12-07',
    readTime: 7,
    imageUrl: '/blog/covers/wage-growth-november-2026.png',
    directAnswer:
      "Canadian wages grew 2.4% year-over-year in November 2026 — up from 2.2% in October — while the economy added 24,000 jobs and the unemployment rate fell 0.3 points to 6.4%, its first improvement since July. Against the most recent inflation reading of 3.1% (October 2026, the latest available since November's CPI isn't due until mid-December), that gap works out to roughly $569 to $615 a year in lost after-tax purchasing power for a full-time worker on the national average wage, the narrowest shortfall in this series since July 2026.",
    faq: [
      {
        question: 'How much did Canadian wages grow in November 2026?',
        answer:
          "Average hourly wages rose 2.4% year-over-year in November 2026, to $37.88 (up $0.88), according to Statistics Canada's Labour Force Survey released December 4, 2026. That is the fastest pace since June's 3.3%, up from 2.2% growth in October and 2.3% in September.",
      },
      {
        question: 'What happened to jobs and unemployment in November 2026?',
        answer:
          'Employment rose by 24,000 (+0.1%) to 21,124,000, with full-time work up 47,000 (+0.3%) while part-time fell 23,000 (-0.6%). The unemployment rate fell 0.3 points to 6.4% — its first decline since a two-year low of 6.4% in July and August — down from October\'s 6.7%. The employment rate held at 60.5% and the participation rate slipped to 64.7%, as private-sector employment rebounded (+70,000, or +0.5%) after October\'s 53,000-job decline, while the public sector lost 27,000 jobs.',
      },
      {
        question: 'Which industries and provinces gained or lost jobs in November 2026?',
        answer:
          'Finance, insurance and real estate led industry gains (+24,000, +1.6%), followed by construction (+17,000, +1.0%) and utilities (+9,800, +6.4%); information, culture and recreation fell the most (-18,000, -2.1%), with manufacturing down 15,000 (-0.8%). Among provinces with a clear monthly change, Quebec added 16,000 jobs (+0.3%), British Columbia added 14,000 (+0.5%), Prince Edward Island added 1,600 (+1.7%), and New Brunswick added 3,100 (+0.8%); the rest were little changed. Unemployment by province ranged from 4.6% in Manitoba to 9.1% in Newfoundland and Labrador.',
      },
      {
        question: 'How does November wage growth compare to inflation?',
        answer:
          "Statistics Canada's most recent inflation reading, the October 2026 Consumer Price Index, put headline inflation at 3.1% year-over-year; the November CPI is not due until mid-December 2026. If prices kept rising near that 3.1% pace through November, wages growing at 2.4% would leave a real (inflation-adjusted) gap of about 0.7 percentage points, worth roughly $569 to $615 a year in after-tax purchasing power for a full-time worker on the national average wage, depending on province — narrower than October's roughly $641-to-$680 gap because wage growth accelerated while the comparison inflation rate held steady.",
      },
      {
        question: 'Is 6.4% unemployment a sign the labour market has turned around?',
        answer:
          "It's the first monthly improvement since July, but the broader picture is mixed. Long-term unemployment (27 weeks or more without work) made up 23.5% of all unemployed people in November, well above the pre-pandemic (2017-2019) average of 17.2%. Youth unemployment (ages 15-24) sat at 13.4%, little changed from October, with youth employment down 91,000 (-3.3%) year-over-year. Core-aged men (25-54) saw unemployment fall 0.4 points to 5.4%, while core-aged women held steady at 5.2%.",
      },
      {
        question: 'Where do these figures come from?',
        answer:
          "Wage and employment figures are from Statistics Canada's Labour Force Survey, November 2026, released December 4, 2026. The 3.1% inflation figure is from Statistics Canada's Consumer Price Index, October 2026 (the most recently available reading as of publication), released November 16, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only.",
      },
    ],
    content: `
## A rebound, not just a raise

Statistics Canada's [Labour Force Survey for November 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm), released December 4, 2026, is the first report in months where the headline numbers all point the same direction: more jobs, faster wage growth, and lower unemployment.

### Key facts

- **Average hourly wages rose 2.4% year-over-year** in November, to **$37.88** (up $0.88) — the fastest pace since June's 3.3%, and up from October's 2.2% and September's 2.3%.
- **Employment rose by 24,000 (+0.1%)** to 21,124,000, with full-time work up **47,000 (+0.3%)** while part-time fell **23,000 (-0.6%)**.
- **The unemployment rate fell 0.3 points to 6.4%**, down from October's 6.7% and matching the two-year low first hit in July and August. It's the first monthly decline since July.
- **The employment rate held at 60.5%**, and the **participation rate slipped to 64.7%** (down 0.1 points).
- **Private-sector employment rebounded, up 70,000 (+0.5%)**, after shedding 53,000 jobs in October. The **public sector lost 27,000 jobs (-0.6%)**.
- **Long-term unemployment** (27+ weeks without work) made up **23.5%** of all unemployed people — well above the 2017-2019 average of 17.2%, a reminder that the headline improvement hasn't erased the backlog built up over 2026's rougher months.

### Where the jobs were gained and lost

| Industry | Change, November 2026 |
| --- | --- |
| Finance, insurance, real estate | **+24,000 (+1.6%)** |
| Construction | **+17,000 (+1.0%)** |
| Utilities | **+9,800 (+6.4%)** |
| Manufacturing | -15,000 (-0.8%) |
| Information, culture and recreation | -18,000 (-2.1%) |

Among provinces with a clearly reported monthly change, Quebec added 16,000 jobs (+0.3%), British Columbia added 14,000 (+0.5%), New Brunswick added 3,100 (+0.8%), and Prince Edward Island added 1,600 (+1.7%); the rest of the country was little changed on the month. Joblessness by province told a wider story:

| Province | Unemployment, November 2026 | Monthly change |
| --- | --- | --- |
| Manitoba | 4.6% | -0.4 pts |
| Quebec | 5.3% | -0.4 pts |
| Nova Scotia | 5.9% | -0.3 pts |
| Saskatchewan | 5.9% | 0.0 pts |
| British Columbia | 5.9% | -0.4 pts |
| New Brunswick | 6.7% | -0.7 pts |
| Alberta | 6.9% | -0.4 pts |
| Ontario | 7.2% | -0.1 pts |
| Prince Edward Island | 7.3% | -0.1 pts |
| Newfoundland and Labrador | 9.1% | +0.4 pts |

Underneath the provincial and industry numbers, the improvement wasn't shared evenly by age or sex. Youth unemployment (ages 15-24) held at **13.4%**, little changed from October, with youth employment down **91,000 (-3.3%)** year-over-year and the youth employment rate down 1.1 points. Core-aged men (25-54) saw their unemployment rate fall 0.4 points to **5.4%**, with employment up 20,000; core-aged women's unemployment rate was little changed at **5.2%**. Workers 55 and older saw unemployment ease 0.2 points to 5.3%, though their participation rate kept drifting down, off 0.7 points year-over-year.

## What the faster raise is worth after tax

November's Consumer Price Index isn't due until mid-December 2026, so the most recent available inflation reading is October's **3.1%** year-over-year — unchanged from September. Using that as a stand-in for November, we ran the national average hourly wage (November 2025: $37.00; November 2026: $37.88) through the CanPay Insights tax engine for a full-time worker (2,080 hours/year) in every province, using 2026 federal and provincial tax rates, CPP/CPP2, and EI throughout, to isolate the wage effect from any tax-rate change.

| Province | Take-home Nov 2025 | Take-home Nov 2026 | Nominal after-tax gain | Needed to match 3.1% inflation | Real (after-inflation) gap |
| --- | --- | --- | --- | --- | --- |
| Nunavut | $60,183 | $61,457 | +$1,274 | $62,049 | -$592 |
| Northwest Territories | $59,097 | $60,343 | +$1,246 | $60,929 | -$586 |
| British Columbia | $59,062 | $60,323 | +$1,262 | $60,892 | -$569 |
| Yukon | $58,982 | $60,220 | +$1,239 | $60,810 | -$590 |
| Alberta | $58,669 | $59,890 | +$1,221 | $60,488 | -$598 |
| Ontario | $58,250 | $59,486 | +$1,236 | $60,055 | -$570 |
| Saskatchewan | $57,067 | $58,244 | +$1,177 | $58,836 | -$592 |
| New Brunswick | $56,334 | $57,485 | +$1,151 | $58,081 | -$595 |
| Manitoba | $56,280 | $57,453 | +$1,173 | $58,025 | -$572 |
| Newfoundland and Labrador | $55,960 | $57,102 | +$1,142 | $57,694 | -$593 |
| Prince Edward Island | $55,499 | $56,605 | +$1,105 | $57,220 | -$615 |
| Quebec | $55,160 | $56,275 | +$1,116 | $56,869 | -$594 |
| Nova Scotia | $54,605 | $55,709 | +$1,104 | $56,298 | -$589 |

*The real gap narrowed from October's roughly $641–$680 shortfall (national average wage) to about $569–$615 in November, because wage growth sped up from 2.2% to 2.4% while the comparison inflation rate held at 3.1%. This is illustrative: it assumes a full year's household budget inflates at the headline CPI rate, which will not match every worker's actual spending, and November's actual CPI print (due mid-December 2026) could land above or below 3.1%.*

## How November fits into 2026's wage-vs-inflation story

| Month | Wage growth (YoY) | Inflation (YoY) | Gap (points) | After-tax cost, national-average full-time worker |
| --- | --- | --- | --- | --- |
| June | 3.3% | 2.8% | +0.5 | Wages outpaced inflation |
| July | 2.8% | 3.0% | -0.2 | ~$290-370 |
| August | 2.0% | 3.0% | -1.0 | ~$700-750 |
| September | 2.3% | 3.1% | -0.8 | ~$587-632 |
| October | 2.2% | 3.1% | -0.9 | ~$641-680 |
| November | 2.4% | 3.1%* | -0.7 | ~$569-615 |

*\\*November's wage figure is compared against the most recently available inflation reading (October's 3.1%) at the time of publication; November's own CPI is due in mid-December 2026.*

Wage growth hit its slowest pace since 2017 in August, recovered through September and October, and jumped again in November to its fastest clip since June — while the comparison inflation rate has now held at 3.1% for three straight readings. If that holds, November marks the narrowest after-tax real-wage gap since July, and the first month since the spring where both wages and jobs improved together.

## What it means for your own paycheque

The 2.4% figure is a national average across every wage level, industry, and province — it is not any one person's raise, and a slowly rebuilding job market can still make it harder to negotiate for more, especially for younger workers, whose unemployment rate remains well above the national figure. If you are weighing a raise, a new offer, or a return to work, run the real numbers through the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what it is actually worth after federal tax, provincial tax, CPP, and EI, or use [compare provinces](/compare-provinces) to see how the same salary lands somewhere else. If a layoff is still a risk, the temporary EI relief measures were [extended into 2027](/blog/ei-temporary-measures-extended-2027). CPP and EI deduction rates for 2026 are covered in [how much CPP you'll pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you'll pay in 2026](/blog/how-much-ei-will-i-pay-2026). The October 2026 edition of this real-wage series, with that month's province-by-province figures, is available [here](/blog/real-wage-gap-october-2026).

## Sources & disclaimer

Wage and employment figures, including the provincial, industry, and age-group breakdowns, are from Statistics Canada's [Labour Force Survey, November 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm), released December 4, 2026. The 3.1% inflation figure is from Statistics Canada's Consumer Price Index, October 2026, released November 16, 2026 — the most recent CPI reading available as of publication, since the November 2026 CPI is not due until mid-December 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-47',
    slug: 'oas-increase-january-2027',
    title: 'OAS Rises 0.4% for January 2027 — New Payment Amounts for OAS, GIS and the Allowance',
    subtitle:
      "Old Age Security is confirmed to go up 0.4% for the January–March 2027 quarter, the smallest increase of the past year but still the fifth straight quarter without a cut. Here is what changes for OAS, the Guaranteed Income Supplement, and the Allowance, using Canada.ca's own confirmed rate and figures.",
    excerpt:
      'OAS payments rise 0.4% for the January–March 2027 quarter, arriving with the January 27 deposit — pushing the maximum monthly pension to roughly $765.55 for ages 65–74 and $842.10 for 75-and-over. GIS and the Allowance rise by the same 0.4%, confirmed on Canada.ca.',
    metaTitle: 'OAS Rises 0.4% in January 2027: New Payment Amounts',
    metaDescription:
      'OAS increases 0.4% for Jan-Mar 2027, paid Jan 27 — about $765.55 (ages 65-74) and $842.10 (75+). New GIS and Allowance amounts, from Canada.ca.',
    keywords: [
      'oas increase january 2027',
      'oas payment dates 2027',
      'old age security increase 2027',
      'gis payment increase 2027',
      'when is the next oas payment 2027',
      'cpp oas payment january 27 2027',
    ],
    category: 'news',
    tags: ['OAS', 'Seniors', 'Government Benefits', '2027', 'Payment Dates'],
    publishedAt: '2026-12-10',
    readTime: 6,
    imageUrl: '/blog/covers/oas-increase-january-2027.png',
    directAnswer:
      'Old Age Security payments increase 0.4% for the January–March 2027 quarter, effective with the January 27, 2027 payment — the smallest quarterly bump of the past year, for a combined 3.1% increase over the 12 months from January 2026 to January 2027, per Canada.ca. Applying that confirmed 0.4% rate to the confirmed October–December 2026 maximums works out to roughly $765.55 a month for ages 65–74 (up from $762.50) and $842.10 for ages 75-and-over (up from $838.75). The Guaranteed Income Supplement and the Allowance rise by the same 0.4%.',
    faq: [
      {
        question: 'How much is the OAS increase for January 2027?',
        answer:
          "Canada.ca confirms OAS benefits rise 0.4% for the January–March 2027 quarter, for an increase of 3.1% over the past year (January 2026 to January 2027). It is the smallest quarterly bump of the past twelve months, well below October 2026's 1.4% and July 2026's 1.2%, as inflation has cooled slightly from the peaks seen earlier in 2026.",
      },
      {
        question: 'When does the new OAS amount arrive?',
        answer:
          'January 27, 2027, per the official Government of Canada benefits payment calendar — the same day CPP is deposited. Direct deposit typically lands that day; mailed cheques can take 5 to 10 business days longer.',
      },
      {
        question: 'What is the new maximum OAS payment?',
        answer:
          'Applying the confirmed 0.4% rate to the confirmed October–December 2026 maximums of $762.50 (ages 65–74) and $838.75 (ages 75+) works out to roughly $765.55 and $842.10 a month. Service Canada had not yet posted the rounded official January–March 2027 dollar figures on its quarterly rate card as of this writing — treat these as a close estimate, not the confirmed deposit amount.',
      },
      {
        question: 'Does the Guaranteed Income Supplement (GIS) go up too?',
        answer:
          'Yes. GIS, the Allowance, and the Allowance for the Survivor are indexed to the same quarterly CPI measure as the OAS pension, so they rise by the same 0.4%. The current (October–December 2026) maximum GIS for a single senior with no other income is $1,138.90 a month; at the same rate that would rise to roughly $1,143.46. The Allowance (ages 60–64) goes from $1,448.06 to roughly $1,453.85, and the Allowance for the Survivor goes from $1,726.18 to roughly $1,733.08.',
      },
      {
        question: 'Why is this increase so much smaller than October 2026?',
        answer:
          "OAS is reviewed four times a year — January, April, July, and October — against the Consumer Price Index, so each quarter's increase reflects how much prices moved since the last review. October 2026's 1.4% followed a stretch where inflation ran closer to 3%; the smaller 0.4% for January 2027 reflects a calmer few months of price growth heading into year-end. The Old Age Security Act guarantees benefits never fall: in a quarter where the CPI drops, OAS simply holds at the prior amount instead of decreasing.",
      },
      {
        question: 'Is OAS taxable, and does it affect my paycheque?',
        answer:
          "OAS does not touch payroll deductions on employment income — it is a separate deposit, not a paycheque. But it is taxable and reported on a T4A(OAS) slip, so if you are still working past 65, both incomes are taxed together on the same return. Use the free CanPay Insights [salary calculator](/salary-after-tax-canada) or [CPP/EI calculator](/cpp-ei-calculator) to see what a part-time or full-time paycheque actually nets out to alongside your pension.",
      },
    ],
    content: `
## A smaller increase, but still an increase

Old Age Security has now been indexed upward for five straight quarters without a single decrease, and Canada.ca has confirmed the rate for January, February, and March 2027: **0.4%**, arriving with the January 27, 2027 payment. It is the smallest quarterly increase of the past year, but it still adds up to a confirmed **3.1%** rise over the 12 months from January 2026 to January 2027.

### Key facts

- **0.4% increase, effective January 27, 2027** — Canada.ca's official OAS payment page confirms the rate for the January–March quarter.
- **3.1% over the past 12 months** — from January 2026 to January 2027, per the same source.
- **The smallest quarterly bump in the past year**: July 2026 added 1.2%, October 2026 added 1.4%, and January 2027 adds just 0.4%.
- **GIS and the Allowance rise by the same 0.4%** — they are indexed to the same CPI measure as the OAS pension.

### What the January payment actually adds

Service Canada had not yet published the rounded January–March 2027 dollar figures on its quarterly rate card as of this writing — only the 0.4% rate itself is confirmed on Canada.ca. Applying that confirmed rate to the confirmed October–December 2026 maximums gives a close estimate of what lands on January 27:

| Benefit | Oct–Dec 2026 (confirmed) | Jan–Mar 2027 (at +0.4%) | Monthly increase |
| --- | --- | --- | --- |
| OAS pension, ages 65–74 | $762.50 | ~$765.55 | +$3.05 |
| OAS pension, ages 75+ | $838.75 | ~$842.10 | +$3.35 |
| GIS, single senior, no other income | $1,138.90 | ~$1,143.46 | +$4.56 |
| GIS, with spouse receiving full OAS | $685.56 | ~$688.30 | +$2.74 |
| Allowance, ages 60–64 | $1,448.06 | ~$1,453.85 | +$5.79 |
| Allowance for the Survivor | $1,726.18 | ~$1,733.08 | +$6.90 |

*Jan–Mar figures are CanPay Insights' own calculation: the confirmed 0.4% indexation rate applied to the confirmed October–December 2026 maximums. Service Canada rounds its own published figures to the cent on the official quarterly rate card, which was not yet posted at the time of writing — treat these as a close estimate, not the final deposit amount.*

### A year of indexation, quarter by quarter

Unlike CPP, which is adjusted once a year every January, OAS is reviewed four times a year against the Consumer Price Index, so it tracks inflation quarter by quarter instead of waiting twelve months:

- **July 2026: +1.2%** (2.3% year-over-year)
- **October 2026: +1.4%** (3.0% year-over-year)
- **January 2027: +0.4%** (3.1% year-over-year)

No quarter in this stretch has ever reduced the payment. The Old Age Security Act guarantees benefits never fall even if the CPI drops — in a deflationary quarter, OAS simply holds at the prior amount instead of decreasing.

### Does this affect your paycheque?

OAS is not payroll income and does not touch anyone's employer deductions — it lands as its own deposit. But a lot of recipients are still working, part-time, consulting, or seasonal, and both incomes land on the same tax return. OAS is taxable and reported on a T4A(OAS) slip alongside any T4 from a job. If you are weighing how a part-time paycheque adds up next to your pension, the free [CanPay Insights salary calculator](/salary-after-tax-canada) and [CPP/EI calculator](/cpp-ei-calculator) use the same 2026 rates behind every number on this page to show what actually lands, after tax, CPP, and EI.

### When it arrives

January 27, 2027 is the first of twelve scheduled 2027 payment dates for both CPP and OAS — they are deposited the same day. Direct deposit typically lands that day; mailed cheques can take 5 to 10 business days longer, per Service Canada.

## Sources & disclaimer

OAS, GIS, and Allowance payment amounts and the confirmed January–March 2027 indexation rate are from the Government of Canada's [Old Age Security payment amounts](https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html) page, the [GIS payment amounts](https://www.canada.ca/en/services/benefits/publicpensions/cpp/old-age-security/guaranteed-income-supplement/benefit-amount.html) page, the [Allowance payment amounts](https://www.canada.ca/en/services/benefits/publicpensions/cpp/old-age-security/guaranteed-income-supplement/allowance/benefit-amount.html) page, and the [Allowance for the Survivor payment amounts](https://www.canada.ca/en/services/benefits/publicpensions/cpp/old-age-security/guaranteed-income-supplement/allowance-survivor/benefit-amount.html) page, all last updated between October and December 2026. The 2027 CPP/OAS payment calendar, including the January 27, 2027 date, is from the [Government of Canada benefits payment calendar](https://www.canada.ca/en/services/benefits/calendar.html). January–March 2027 dollar figures in the table above are CanPay Insights' own calculation (confirmed rate × confirmed prior amount) pending Service Canada's official published rate card, and may differ by a cent or two from the final rounded figures. For the October 2026 increase, see [OAS Rises 1.4% on October 28, 2026](/blog/oas-increase-october-2026). This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-48',
    slug: 'canada-inflation-november-2026',
    title: "Canada's Inflation Cools to 2.4% in November — Matching Wage Growth for the First Time Since June",
    subtitle:
      "Statistics Canada's November Consumer Price Index shows headline inflation falling a full percentage point from October, almost entirely because gasoline prices posted their steepest monthly drop since April 2020. With wage growth also at 2.4% the same month, the after-tax real-wage gap has nearly closed — its smallest point of 2026.",
    excerpt:
      "Canada's inflation rate fell to 2.4% in November 2026, down from 3.1% in October, as gasoline prices dropped 13.6% month over month — their steepest monthly fall since April 2020. Wages grew 2.4% the same month, so the after-tax real-wage gap has narrowed to roughly $156 to $226 a year, the smallest shortfall of 2026.",
    metaTitle: "Canada's Inflation Falls to 2.4% in November 2026",
    metaDescription:
      "Canada's CPI cooled to 2.4% in November 2026 from 3.1%, as gas prices fell 13.6%. Wage growth also hit 2.4% — see the after-tax real-wage gap by province.",
    keywords: [
      'canada inflation november 2026',
      'cpi november 2026 canada',
      'canada inflation rate today',
      'gas prices inflation canada 2026',
      'real wage growth canada 2026',
      'is my raise keeping up with inflation canada',
    ],
    category: 'news',
    tags: ['Inflation', 'CPI', 'Real Wages', '2026', 'Data Study', 'All Provinces'],
    publishedAt: '2026-12-14',
    readTime: 7,
    imageUrl: '/blog/covers/canada-inflation-november-2026.png',
    directAnswer:
      "Canada's Consumer Price Index rose 2.4% year over year in November 2026, Statistics Canada reported on December 14, 2026 — down a full percentage point from October's 3.1%, and driven almost entirely by gasoline prices, which fell 13.6% month over month, their steepest monthly drop since April 2020. Statistics Canada's Labour Force Survey had already put November wage growth at 2.4% year over year, so for the first time since June 2026, wages and headline inflation landed on the same rounded rate. Running both official figures through the CanPay Insights tax engine, the after-tax real-wage gap for a full-time worker on the national average wage narrows to roughly $156 to $226 a year depending on province — down from $569 to $615 in the prior estimate and the smallest shortfall of 2026.",
    faq: [
      {
        question: "What is Canada's inflation rate for November 2026?",
        answer:
          "Canada's headline Consumer Price Index rose 2.4% year over year in November 2026, Statistics Canada reported on December 14, 2026 — down from 3.1% in October. Prices fell 0.6% month over month (not seasonally adjusted), the largest monthly decline since December 2022, or 0.3% on a seasonally adjusted basis.",
      },
      {
        question: 'Why did inflation fall so much in November?',
        answer:
          "Gasoline, almost entirely. Pump prices fell 13.6% month over month — the steepest monthly drop since April 2020 — pulling the year-over-year gasoline increase down to 11.1%, from 30.9% in October. Excluding gasoline, CPI eased only slightly, to 2.0% from 2.2%, and food purchased from stores slowed to 1.5% growth, from 2.0%. Shelter costs rose 1.4% year over year.",
      },
      {
        question: 'Does this mean wages are finally keeping up with inflation?',
        answer:
          "Almost. Statistics Canada's Labour Force Survey for November 2026 (released December 4, 2026) put wage growth at 2.4% year over year — the same rounded figure as November's CPI. It is the first month since June 2026 that wage growth has matched or beaten inflation on StatCan's own headline numbers, after lagging by 0.7 to 1.0 percentage points every month from July through October.",
      },
      {
        question: "How much is November's gap still costing my paycheque?",
        answer:
          "Running the national average hourly wage (November 2025: $37.00; November 2026: $37.88) through the CanPay Insights tax engine for a full-time worker (2,080 hours/year), using 2.4% as the inflation benchmark instead of October's 3.1%, the after-tax shortfall narrows to roughly $156 a year in British Columbia to $226 a year in Prince Edward Island — far smaller than the $569-to-$615 range CanPay Insights estimated on December 7 using October's CPI as a placeholder, because the real November print came in much cooler than wage growth, rather than well ahead of it.",
      },
      {
        question: 'Is 2.4% inflation back inside the Bank of Canada’s target range?',
        answer:
          "Yes. The Bank of Canada targets 2% inflation within a 1%-to-3% control range, and 2.4% sits inside that band, down from October's 3.1%, which was close to the top of it. Statistics Canada's release does not comment on monetary policy, and this article does not forecast what the Bank of Canada will do with the data; the agency also discontinued its CPI-common core measure effective this release, continuing to publish CPI-trim and CPI-median instead.",
      },
      {
        question: 'Where do these figures come from, and when is the next report?',
        answer:
          "Inflation figures are from Statistics Canada's Consumer Price Index, November 2026, released December 14, 2026. Wage and employment figures are from Statistics Canada's Labour Force Survey, November 2026, released December 4, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only. The next CPI report, covering December 2026, is scheduled for January 18, 2027.",
      },
    ],
    content: `
## Gas prices did almost all of the work

Statistics Canada's [Consumer Price Index for November 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261214/dq261214a-eng.htm), released December 14, 2026, puts headline inflation at **2.4% year over year** — down a full percentage point from October's 3.1%, and the lowest reading since well before this year's run-up in gas prices. Prices fell 0.6% month over month (not seasonally adjusted), the largest monthly decline since December 2022, or 0.3% on a seasonally adjusted basis.

### Key facts

- **Headline CPI fell to 2.4% year over year**, down from 3.1% in October — a full percentage point of deceleration in a single month.
- **Gasoline fell 13.6% month over month**, the steepest monthly drop since April 2020, pulling the year-over-year gasoline increase down to **11.1%**, from 30.9% in October.
- **Excluding gasoline, CPI eased only slightly, to 2.0%** from 2.2% in October — underlying price pressure cooled, but nowhere near as sharply as the headline number.
- **Food purchased from stores slowed to 1.5%** growth, from 2.0% in October.
- **Shelter costs rose 1.4%** year over year.
- **Statistics Canada discontinued its CPI-common core measure** with this release; CPI-trim and CPI-median continue to be published.

### What cooled, and by how much

| Category | November 2026 (YoY) | October 2026 (YoY) |
| --- | --- | --- |
| Headline CPI | **2.4%** | 3.1% |
| CPI excluding gasoline | 2.0% | 2.2% |
| Gasoline | **+11.1%** | +30.9% |
| Food purchased from stores | 1.5% | 2.0% |
| Shelter | 1.4% | — |

The gap between the headline number and "CPI excluding gasoline" nearly disappeared this month. In October, gas added roughly a full point to headline inflation on its own; in November, with pump prices falling 13.6% in a single month, that effect reversed sharply. Underlying inflation barely moved — it just stopped being masked by the price of filling up.

## For the first time since June, wages and inflation line up

Statistics Canada's [Labour Force Survey for November 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm), released December 4, 2026, had already put wage growth at **2.4% year over year** — the fastest pace since June. At the time, CanPay Insights compared that figure against October's 3.1% CPI reading, the only inflation data available, and estimated an after-tax shortfall of roughly $569 to $615 a year. Now that November's actual CPI is out, both figures round to the same number: **2.4%**.

It is the first month since June 2026 (when wages outpaced inflation by 0.5 points) that wage growth has matched or beaten the headline inflation rate. Every month from July through October, wages ran 0.7 to 1.0 percentage points behind prices.

### What the (nearly closed) gap is worth after tax

Wages and inflation rounding to the same headline figure does not mean the gap is exactly zero in dollar terms — the comparison is between a full year of CPI-based cost growth and the measured rise in the national average hourly wage, and small decimal differences inside each rounded number still show up once converted into after-tax dollars. Using the national average hourly wage (November 2025: $37.00; November 2026: $37.88) through the CanPay Insights tax engine for a full-time worker (2,080 hours/year) in every province, holding 2026 federal and provincial tax rates, CPP/CPP2, and EI constant so only the wage and inflation figures change:

| Province | Take-home Nov 2025 | Take-home Nov 2026 | Nominal after-tax gain | Needed to match 2.4% inflation | Real (after-inflation) gap |
| --- | --- | --- | --- | --- | --- |
| Nunavut | $60,183 | $61,457 | +$1,274 | $61,627 | -$170 |
| Northwest Territories | $59,097 | $60,343 | +$1,246 | $60,515 | -$172 |
| British Columbia | $59,062 | $60,323 | +$1,261 | $60,479 | **-$156** |
| Yukon | $58,982 | $60,220 | +$1,238 | $60,398 | -$178 |
| Alberta | $58,669 | $59,890 | +$1,221 | $60,077 | -$187 |
| Ontario | $58,250 | $59,486 | +$1,236 | $59,648 | -$162 |
| Saskatchewan | $57,067 | $58,244 | +$1,177 | $58,437 | -$193 |
| New Brunswick | $56,334 | $57,485 | +$1,151 | $57,686 | -$201 |
| Manitoba | $56,280 | $57,453 | +$1,173 | $57,631 | -$178 |
| Newfoundland and Labrador | $55,960 | $57,102 | +$1,142 | $57,303 | -$201 |
| Prince Edward Island | $55,499 | $56,605 | +$1,105 | $56,831 | **-$226** |
| Quebec | $55,160 | $56,275 | +$1,116 | $56,484 | -$209 |
| Nova Scotia | $54,605 | $55,709 | +$1,104 | $55,916 | -$207 |

*The "needed" column is each province's November 2025 take-home pay multiplied by 1.024, the actual November 2026 CPI reading; the gap is the actual November 2026 take-home pay minus that figure. This is illustrative: it assumes a full year's household budget inflates at the headline CPI rate, which will not match every worker's actual spending.*

The shortfall now runs from **-$156 in British Columbia to -$226 in Prince Edward Island** — far smaller than the **-$569 to -$615** range CanPay Insights published on December 7 using October's 3.1% CPI as a stand-in, and the smallest gap anywhere in this year's series.

### How November stacks up against the rest of 2026

| Month | Wage growth (YoY) | Inflation (YoY) | Gap (points) | After-tax cost, national-average full-time worker |
| --- | --- | --- | --- | --- |
| June | 3.3% | 2.8% | +0.5 | Wages outpaced inflation |
| July | 2.8% | 3.0% | -0.2 | ~$290-370 |
| August | 2.0% | 3.0% | -1.0 | ~$700-750 |
| September | 2.3% | 3.1% | -0.8 | ~$587-632 |
| October | 2.2% | 3.1% | -0.9 | ~$641-680 |
| November | 2.4% | 2.4% | ~0.0 | ~$156-226 |

A year that opened with wages comfortably ahead of prices, then fell behind for four straight months, ends on something close to a truce — not because paycheques suddenly jumped, but because gasoline's grip on the headline inflation number finally let go.

## Inside the target range, outside any rate forecast

At 2.4%, headline inflation sits comfortably inside the Bank of Canada's 1%-to-3% control range around its 2% target, down from October's reading near the top of that band. Statistics Canada's release does not comment on monetary policy, and this article reports the inflation data and what it costs take-home pay — it is not a forecast of what the Bank of Canada will do with it. The next CPI report, covering December 2026, is scheduled for January 18, 2027.

## What it means for your own paycheque

The 2.4% figures are national averages — your own raise, spending mix, and province will move these numbers in either direction, and anyone who drives often still felt October's high gas prices more than November's relief erases. If a raise or new offer is in front of you, run the real numbers through the free [CanPay Insights salary calculator](/salary-after-tax-canada) to see what it is actually worth after federal tax, provincial tax, CPP, and EI, or use [compare provinces](/compare-provinces) to see how the same salary lands somewhere else. For the jobs and wage data behind this comparison, see [wages jumped to 2.4% in November 2026](/blog/wage-growth-november-2026); for the prior month's wider gap, see [October's real-wage gap](/blog/real-wage-gap-october-2026). CPP and EI deduction rates for 2026 are covered in [how much CPP you'll pay in 2026](/blog/how-much-cpp-will-i-pay-2026) and [how much EI you'll pay in 2026](/blog/how-much-ei-will-i-pay-2026).

## Sources & disclaimer

Inflation figures are from Statistics Canada's [Consumer Price Index, November 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261214/dq261214a-eng.htm), released December 14, 2026. Wage and employment figures are from Statistics Canada's [Labour Force Survey, November 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm), released December 4, 2026. Take-home pay figures are calculated with the CanPay Insights tax engine using 2026 federal and provincial tax brackets, CPP/CPP2 (QPP/QPP2 and QPIP for Quebec), and EI premiums, for a single full-time worker (2,080 hours/year) with basic personal amounts only — real paycheques vary with credits, benefits, RRSP contributions, and actual hours worked. This is general information, not financial or tax advice.
`,
  },
  {
    id: 'study-49',
    slug: 'canada-child-benefit-increase-2027',
    title: '2027 Canada Child Benefit Confirmed: $8,369 Per Child, Plus a Bigger Groceries Benefit',
    subtitle:
      "The same 2.6% indexation that moved next year's tax brackets also resets the Canada Child Benefit, Child Disability Benefit, and Canada Groceries and Essentials Benefit — all landing with the new benefit year that starts July 2027.",
    excerpt:
      "The CRA's confirmed 2.6% indexation for 2027 lifts the Canada Child Benefit to $8,369 per child under 6 and $7,062 for ages 6-17, the Child Disability Benefit to $3,570, and the Canada Groceries and Essentials Benefit to $697 for a single adult and $1,394 for a couple with two children. None of it needs an application, and none of it is taxed.",
    metaTitle: '2027 Canada Child Benefit Hits $8,369 Per Child',
    metaDescription:
      "CRA confirms 2.6% indexation lifts the 2027 Canada Child Benefit to $8,369/child, Groceries Benefit to $697-$1,394, Disability Benefit to $3,570.",
    keywords: [
      'canada child benefit 2027',
      'ccb 2027 amount',
      'canada groceries and essentials benefit 2027',
      'child disability benefit 2027',
      'canada workers benefit 2027 amount',
      'cra benefit increase 2027',
    ],
    category: 'news',
    tags: ['CRA', 'benefits', 'CCB', 'families', '2027'],
    publishedAt: '2026-12-17',
    readTime: 6,
    imageUrl: '/blog/covers/canada-child-benefit-increase-2027.png',
    directAnswer:
      "The CRA's confirmed 2.6% indexation for 2027 raises the Canada Child Benefit to a maximum of $8,369 per year for each child under 6 and $7,062 for each child aged 6 to 17, up from $8,157 and $6,883. The Child Disability Benefit rises to $3,570 per eligible child, and the Canada Groceries and Essentials Benefit rises to $697 for a single adult with no children and $1,394 for a couple with two children. All of these increases are tax-free and automatic, landing with the new benefit year that starts in July 2027; the income thresholds at which each benefit starts phasing out also rise, to $39,231 for the CCB and $47,639 for the Groceries and Essentials Benefit.",
    faq: [
      {
        question: 'How much is the Canada Child Benefit in 2027?',
        answer:
          'For the benefit year starting July 2027, the maximum rises to $8,369 per year ($697.42/month) for each child under 6 and $7,062 per year ($588.50/month) for each child aged 6 to 17 — up from $8,157 and $6,883 in the current 2026-27 benefit year. A family with one child under 6 and one aged 6-17 at or below the income threshold gets $15,431 combined, up $391 from $15,040 today.',
      },
      {
        question: 'When do the new 2027 CCB and Groceries Benefit amounts start?',
        answer:
          "With the benefit year that begins July 2027 — the same reset that happens every July. The CRA has not yet posted the exact July 2027 payment date on its benefit calendar; past years' payments have landed around the 20th of the month.",
      },
      {
        question: 'What is the new Canada Groceries and Essentials Benefit amount for 2027?',
        answer:
          "The 2027 maximum (adult amount plus the single supplement or per-child amount, as applicable) rises to $697 for a single adult with no children, $914 for a couple with no children, and $1,394 for a couple with two children — increases of $18, $24, and $36 respectively over the current 2026-27 amounts. The family net income threshold where the credit starts to phase out rises to $47,639, from $46,432.",
      },
      {
        question: "What about the Canada Workers Benefit — is that going up in 2027 too?",
        answer:
          "Under the indexation confirmed so far, the CWB maximum rises to $1,709 for a single individual with no children and $2,943 for a family, from $1,665 and $2,869. But Budget 2026 proposes replacing the CWB with a larger, renamed Build Canada Workers Benefit — $1,859 for singles and $3,143 for families, with lower phase-out thresholds — starting the 2027 tax year. That change is not law yet; see our dedicated coverage of [Budget 2026's Workers Benefit changes](/blog/budget-2026-workers-benefit-caregiver-credit) for what it would mean if passed.",
      },
      {
        question: 'What income do I need to get the full 2027 amounts?',
        answer:
          "For the CCB, your adjusted family net income (from your 2026 tax return) needs to stay under $39,231 to get the full amount for each child; above that, it phases down gradually. For the Groceries and Essentials Benefit, the family net income threshold where the credit begins to phase out rises to $47,639. Both thresholds are themselves part of this year's 2.6% indexation.",
      },
      {
        question: 'Do I need to apply for any of these increases?',
        answer:
          'No. Every figure here is calculated automatically from your tax return — there is no form to fill out for the increase itself. The only thing that keeps the money flowing is filing a tax return every year, even with zero income; both spouses must file for a household to keep receiving the CCB and the Groceries and Essentials Benefit.',
      },
    ],
    content: `
## One indexation number, three benefits moving at once

Every year, the CRA applies a single indexation rate to a long list of federal tax and benefit figures. For 2027, that rate is **2.6%** — confirmed on the CRA's [indexation adjustment page](https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html), the same figure that moved next year's [federal tax brackets](/blog/cra-2027-tax-brackets-confirmed). That page also confirms the new 2027 amounts for the **Canada Child Benefit (CCB)**, the **Child Disability Benefit (CDB)**, and the **Canada Groceries and Essentials Benefit (CGEB)** — all of which reset with the benefit year that starts **July 2027**, rather than on January 1 like the tax brackets.

We pulled the confirmed figures and ran the before-and-after math, the same way we did for [last year's CCB increase](/blog/canada-child-benefit-increase-2026) and the [Groceries and Essentials Benefit launch](/blog/canada-groceries-essentials-benefit-2026).

### Canada Child Benefit: new maximums for July 2027

| Child | 2026-27 (current) | 2027-28 (confirmed) | Increase |
| --- | --- | --- | --- |
| Under 6 | $8,157/yr ($679.75/mo) | **$8,369/yr ($697.42/mo)** | +$212/yr |
| Aged 6-17 | $6,883/yr ($573.58/mo) | **$7,062/yr ($588.50/mo)** | +$179/yr |

A family with **one child under 6 and one aged 6-17**, both at the full amount, goes from **$15,040 a year to $15,431** — a combined increase of **$391**, tax-free.

The income test moves too: the **adjusted family net income (AFNI)** threshold below which a family gets the full CCB rises to **$39,231** for 2027, from $38,237. That threshold is based on the *prior* tax year's return (your 2026 return, filed in spring 2027), the same lag as every year.

### Child Disability Benefit

The **Child Disability Benefit**, paid on top of the CCB for an eligible child, rises to **$3,570 per child** for 2027, up **$90** from $3,480.

### Canada Groceries and Essentials Benefit: new maximums for July 2027

The CGEB (the renamed, 25%-larger GST/HST credit) is built from an adult amount, a per-child amount, and a single supplement — the CRA's indexation page confirms each component separately:

| CGEB component | 2026 | 2027 | Increase |
| --- | --- | --- | --- |
| Adult amount | $445 | $457 | +$12 |
| Per-child amount | $234 | $240 | +$6 |
| Single supplement | $234 | $240 | +$6 |

Added up by household type, the same way the CRA calculates your actual payment:

| Household | 2026-27 (current) | 2027-28 (confirmed) | Increase |
| --- | --- | --- | --- |
| Single, no children | $679 | **$697** | +$18 |
| Couple, no children | $890 | **$914** | +$24 |
| Couple with two children | $1,358 | **$1,394** | +$36 |

The family net income threshold where the credit starts phasing out rises to **$47,639** for 2027, from $46,432.

### Put together, a two-child family's tax-free total

Stacking the CCB and the CGEB for a couple with one child under 6 and one aged 6-17, both at the full amount:

| | 2026-27 | 2027-28 | Increase |
| --- | --- | --- | --- |
| CCB (both children) | $15,040 | $15,431 | +$391 |
| CGEB (couple, 2 children) | $1,358 | $1,394 | +$36 |
| **Combined, tax-free** | **$16,398** | **$16,825** | **+$427** |

That $427 lands on top of whatever the family earns at work — it is not a payroll change and does not touch a paycheque.

### The Canada Workers Benefit: indexed now, possibly bigger later

The CRA's indexation page also confirms the **Canada Workers Benefit (CWB)** rises under current law: the maximum for a single individual with no children goes to **$1,709** (from $1,665), and the family maximum to **$2,943** (from $2,869). The income level at which the benefit starts to phase out rises to $28,104 (single) and $32,064 (family).

But those are the indexed amounts under the *existing* CWB rules. Budget 2026 proposes replacing the CWB entirely with a larger, renamed **Build Canada Workers Benefit** — $1,859 for singles and $3,143 for families — starting the 2027 tax year, with lower (more generous) phase-out thresholds. That change needs Royal Assent before it becomes law. We cover the mechanics and the caregiver-credit change that came with it in [Budget 2026: Workers Benefit jumps to $1,859](/blog/budget-2026-workers-benefit-caregiver-credit).

### Nothing here is new money from an application

As with every year's indexation, none of this requires you to apply. The CRA recalculates your CCB, CDB, and CGEB automatically from your tax return — the one thing that keeps the payments coming is **filing a return every year**, even with no income, for both spouses in a household. The new amounts arrive with the first payment of the July 2027 benefit year; CanPay Insights will confirm the exact payment date once the CRA posts its updated benefit calendar.

## What it means for your budget

These benefits sit **on top of** your paycheque — they are tax-free and do not change what your employer withholds. To see what you actually keep from work before any benefit is added, use the free [CanPay Insights take-home pay calculator](/) for your province, or [compare your salary after tax across provinces](/salary-after-tax-canada). For the federal tax-bracket side of the 2027 indexation (also 2.6%), see [2027 tax brackets confirmed](/blog/cra-2027-tax-brackets-confirmed). For this year's Canada Workers Benefit payment schedule, see [Canada Workers Benefit payments 2026](/blog/canada-workers-benefit-payments-2026).

## Sources & disclaimer

All 2026 and 2027 figures — the Canada Child Benefit, Child Disability Benefit, Canada Groceries and Essentials Benefit components and thresholds, and the indexed Canada Workers Benefit amounts — are taken directly from the Canada Revenue Agency's [indexation adjustment for personal income tax and benefit amounts](https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html) page, which carries a page-modified date of November 26, 2026. The proposed Build Canada Workers Benefit figures are from the Department of Finance's Budget 2026 materials and are not yet law. Household and family totals for the CGEB and the combined CCB/CGEB figure are CanPay Insights' own calculations, summing the CRA's published components — your actual payment depends on your income, marital status, number and ages of children, and custody arrangements. This is general information, not tax or financial advice; confirm your own amounts in CRA My Account or with the [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency.html).
`,
  },
  {
    id: 'study-50',
    slug: 'december-2026-benefit-payments-early',
    title: "December's Government Payments Land Early: CPP and OAS on the 22nd, Child Benefit 9 Days Sooner",
    subtitle:
      'Service Canada and the CRA move four monthly benefit payments earlier every December so direct deposits clear before the holiday bank closures — CPP and OAS arrive a week early this year, and the Canada Child Benefit nine days early.',
    excerpt:
      "Canada's December benefit payments come earlier than their usual date every year, and 2026 is no exception: CPP and OAS, normally paid in the last week of the month, land December 22; the Canada Child Benefit, normally paid around the 20th, lands December 11, nine days early. Here is the full December schedule, why it shifts, and the exact amounts landing in accounts this month.",
    metaTitle: 'CPP, OAS Pay Early Dec. 22 as 4 Benefits Shift',
    metaDescription:
      'CPP and OAS land Dec. 22, 2026 and the Canada Child Benefit Dec. 11 — up to 9 days earlier than usual. The full December payment schedule and amounts.',
    keywords: [
      'cpp oas payment date december 2026',
      'canada child benefit december 2026 date',
      'benefit payment dates december 2026',
      'canada disability benefit december 2026',
      'when is cpp paid december 2026',
      'government benefits early december',
    ],
    category: 'news',
    tags: ['CPP', 'OAS', 'CCB', 'benefits', 'Payment Dates', '2026'],
    publishedAt: '2026-12-21',
    readTime: 5,
    imageUrl: '/blog/covers/december-2026-benefit-payments-early.png',
    directAnswer:
      "Canada's December 2026 federal benefit payments land earlier than their usual day of the month, so direct deposits clear before bank closures over the holidays. The Canada Pension Plan (CPP) and Old Age Security (OAS), normally paid in the last week of the month (November's date was the 26th), are paid December 22 — about four days earlier. The Canada Child Benefit, normally paid around the 20th, is paid December 11, nine days earlier. The Ontario Trillium Benefit lands December 10 and the Canada Disability Benefit December 17, both close to their usual dates. None of these are new or extra payments — the money due for December simply arrives sooner, and the next payment after each reverts to its normal pattern in January 2027.",
    faq: [
      {
        question: 'When are CPP and OAS paid in December 2026?',
        answer:
          'December 22, 2026, a Tuesday. That is about four to seven days earlier than the pattern CPP and OAS followed for most of 2026 — November 26, October 28, September 25 — because Service Canada moves the payment earlier whenever the usual late-month date would fall too close to the Christmas and New Year bank holidays. The next payment reverts to the normal pattern on January 27, 2027.',
      },
      {
        question: 'When is the Canada Child Benefit paid in December 2026?',
        answer:
          "December 11, 2026 — a Friday, and the earliest CCB payment date of the year. Every other month in 2026 paid on or near the 20th (November 20, October 20, September 18). The CRA's own payment-dates page lists December 11 as the final 2026 instalment, before the schedule returns to its usual pattern in January 2027.",
      },
      {
        question: 'What about the Canada Disability Benefit and the Ontario Trillium Benefit?',
        answer:
          'The Canada Disability Benefit is paid December 17, 2026, and the Ontario Trillium Benefit December 10, 2026 — both close to their usual day of the month, since neither normally falls late enough in December to collide with the holiday closures the way CPP, OAS and the CCB do.',
      },
      {
        question: 'How much do CPP and OAS pay right now?',
        answer:
          "The CPP retirement pension starting at age 65 reaches as high as $1,507.65 a month (the average new CPP pension at 65 is $858.34). For the October-to-December 2026 quarter, OAS reaches as high as $762.50 a month for ages 65-74 and $838.75 for ages 75 and over — OAS is reviewed every quarter against the Consumer Price Index, so the January-to-March 2027 amount (covered in our [OAS January 2027 increase](/blog/oas-increase-january-2027) article) may differ slightly from the amount paid this December.",
      },
      {
        question: 'Is the early December payment taxable, and does it change which tax year it counts in?',
        answer:
          "CPP and OAS are taxable income, and both are counted in the calendar year they are actually paid — so December 22, 2026 CPP/OAS counts as 2026 income exactly as it would on any other December date, with a T4A(P) and T4A(OAS) slip issued for 2026. The Canada Child Benefit, Canada Disability Benefit and Ontario Trillium Benefit are all tax-free, so the earlier date has no tax-year effect on them either.",
      },
      {
        question: 'Does getting paid early mean I get more money, or is a payment being skipped?',
        answer:
          "Neither. It is the same monthly amount, just deposited on an earlier calendar date so it clears before holiday bank closures. No month is skipped and nothing is doubled up — the January 2027 payments return to their normal day of the month (January 27 for CPP/OAS).",
      },
    ],
    content: `
## Same money, nine days sooner

Every December, several of the federal government's monthly benefit payments land earlier than the date they use the rest of the year. It happens again in 2026: four payments due this month move ahead of their usual spot on the calendar so the money clears bank accounts before the Christmas and New Year holiday closures slow down the banking system. None of this is new money or an extra payment — it is this month's regular amount, paid sooner.

We checked the [Government of Canada's benefits payment calendar](https://www.canada.ca/en/services/benefits/calendar.html) and the [CRA's Canada Child Benefit payment-dates page](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/payment-dates.html) directly for the confirmed December 2026 dates.

### December 2026 payment dates, and how they compare to the usual pattern

| Benefit | Usual 2026 pattern | December 2026 date | Shift |
| --- | --- | --- | --- |
| CPP (Canada Pension Plan) | Last week of month (Nov. 26, Oct. 28, Sep. 25) | **December 22** (Tue) | ~4-7 days earlier |
| OAS (Old Age Security) | Same day as CPP | **December 22** (Tue) | ~4-7 days earlier |
| Canada Child Benefit (CCB) | Around the 20th (Nov. 20, Oct. 20, Sep. 18) | **December 11** (Fri) | 9 days earlier |
| Canada Disability Benefit (CDB) | Third Thursday of the month | **December 17** (Thu) | On the usual pattern |
| Ontario Trillium Benefit (OTB) | Around the 10th | **December 10** (Thu) | On the usual pattern |

CPP and OAS move the most because their usual slot — the third-to-last business day of the month — would otherwise fall around December 29 or 30, days when many banks are closing out the year. The CCB's usual slot near the 20th gets pulled forward to December 11, the earliest CCB date of any month in 2026, for the same reason. The Canada Disability Benefit and the Ontario Trillium Benefit already fall earlier in the month the rest of the year, so December needs little or no adjustment for them.

### How much is actually landing

These are the confirmed amounts behind each December payment:

| Benefit | Amount | Source period |
| --- | --- | --- |
| CPP retirement pension (age 65) | $1,507.65/month at the top end; $858.34/month average | 2026 |
| OAS (ages 65-74) | $762.50/month at the top end | Oct-Dec 2026 quarter |
| OAS (ages 75+) | $838.75/month at the top end | Oct-Dec 2026 quarter |
| CCB (child under 6) | $679.75/month at the top end ($8,157/year) | 2026-27 benefit year |
| CCB (child aged 6-17) | $573.58/month at the top end ($6,883/year) | 2026-27 benefit year |
| Canada Disability Benefit | $204.20/month at the top end | 2026-27 benefit year |

CPP and OAS amounts depend on your own contribution history and age; most recipients get less than the maximum. OAS is reviewed every quarter against the Consumer Price Index, so the amount paid in the next quarter (January-March 2027) may be slightly higher — see our [OAS January 2027 increase](/blog/oas-increase-january-2027) coverage for the confirmed new figures.

### One tax-year wrinkle worth knowing

CPP and OAS are taxable income, and like all income they count in the calendar year they are actually deposited. Because this December's payment still lands on December 22, 2026, it counts as 2026 income exactly as it would on any other date this month — your T4A(P) and T4A(OAS) slips for the 2026 tax year will include it as usual. The Canada Child Benefit, Canada Disability Benefit and Ontario Trillium Benefit are all tax-free, so the earlier date changes nothing about how they're taxed either way — it only changes when the money shows up in your account.

## What it means for your budget

None of these are payroll changes — they land on top of whatever your paycheque already pays, and arriving a few days early can matter for timing bills around the holidays. If you want to see what your own paycheque keeps before any of these benefits are added, use the free [CanPay Insights take-home pay calculator](/) for your province or territory. For the 2027 versions of the amounts covered here, see [2027 Canada Child Benefit confirmed](/blog/canada-child-benefit-increase-2027) and [OAS rises for January 2027](/blog/oas-increase-january-2027).

## Sources & disclaimer

December 2026 payment dates for CPP, OAS, the Canada Disability Benefit and the Ontario Trillium Benefit are taken directly from the [Government of Canada's benefits payment calendar](https://www.canada.ca/en/services/benefits/calendar.html). The Canada Child Benefit's December 11, 2026 date, and the full list of 2026 CCB payment dates used for comparison, are taken from the [CRA's Canada Child Benefit payment-dates page](https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/payment-dates.html). CPP amounts are from the [Government of Canada's CPP payment amounts page](https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/amount.html); OAS amounts for the October-December 2026 quarter are from the [OAS payments page](https://www.canada.ca/en/services/benefits/publicpensions/cpp/old-age-security/payments.html). The Canada Disability Benefit maximum is from our earlier coverage of its [September 2026 changes](/blog/canada-disability-benefit-changes-september-2026), itself sourced to the program's regulations. Individual CPP and OAS amounts vary by contribution history, age and income; this is general information, not financial advice — confirm your own payment date and amount in your [My Service Canada Account](https://www.canada.ca/en/employment-social-development/services/my-account.html).
`,
  },
  {
    id: 'study-51',
    slug: 'take-home-pay-90000-by-province-2026',
    title: '$90,000 Salary: What You Actually Take Home, Province by Province (2026)',
    subtitle:
      'We ran a flat $90,000 salary through the same 2026 tax engine that is checked row-by-row against the CRA payroll deduction tables, in all 13 provinces and territories. Here is what is actually left to spend.',
    excerpt:
      'A $90,000 salary nets $69,404 a year in Nunavut but only $62,596 in Nova Scotia — a $6,808 gap, almost all of it provincial tax. Exact 2026 take-home pay, tax, and deductions for all 13 provinces and territories.',
    metaTitle: 'Take-Home Pay on $90,000 by Province (2026)',
    metaDescription:
      'A $90,000 salary nets $62,596 to $69,404 depending on province in 2026, a $6,808 gap. Exact take-home pay, tax, and deductions for all 13.',
    keywords: [
      'take home pay 90000 canada',
      '90000 salary after tax',
      'take home pay by province 2026',
      '90k salary canada tax',
      'salary after tax canada province comparison',
      'how much is 90000 after tax',
    ],
    category: 'news',
    tags: ['Take-Home Pay', 'Provinces', 'Tax Engine', '2026'],
    publishedAt: '2026-12-24',
    readTime: 6,
    imageUrl: '/blog/covers/take-home-pay-90000-by-province-2026.png',
    directAnswer:
      'A $90,000 salary nets between $62,596 (Nova Scotia) and $69,404 (Nunavut) after federal tax, provincial tax, CPP/QPP, and EI in 2026 — a $6,808 gap driven almost entirely by provincial income tax. Ontario nets $67,197 a year ($5,600 a month), British Columbia $68,193, Alberta $67,509, and Quebec $63,235. These are CanPay Insights’ own 2026 calculations, from the same tax engine checked row by row against the CRA’s payroll deduction tables.',
    faq: [
      {
        question: 'How much is $90,000 after tax in Ontario?',
        answer:
          'A $90,000 salary nets $67,197 a year in Ontario in 2026, or $5,600 a month, after federal tax, Ontario tax, CPP, and EI — an effective deduction rate of 25.3%.',
      },
      {
        question: 'Which province keeps the most of a $90,000 salary?',
        answer:
          'Nunavut. A $90,000 salary there nets $69,404 a year, a 22.9% effective deduction rate, the lowest in the country, because the territory has the lowest provincial/territorial tax rates in Canada.',
      },
      {
        question: 'Which province takes the most tax from a $90,000 salary?',
        answer:
          'Nova Scotia. The same $90,000 salary nets just $62,596 there, a 30.4% effective deduction rate, the highest of any province or territory in 2026.',
      },
      {
        question: 'How much CPP and EI do I pay on a $90,000 salary?',
        answer:
          'CPP and EI together come to $5,770 a year in every province except Quebec, where CPP is replaced by the Quebec Pension Plan and QPIP, totalling $6,178 — the extra $408 is Quebec’s own parental insurance premium, which the rest of Canada does not pay. At $90,000, earnings above the CPP ceiling ($74,600) and CPP2 ceiling ($85,000) no longer attract CPP, so the CPP/QPP + EI figure here is already at its 2026 maximum, the same as it would be at any higher salary.',
      },
      {
        question: 'Why is federal tax lower in Quebec but take-home pay still the lowest-but-one?',
        answer:
          'Quebec residents get a federal tax abatement worth $1,905 on a $90,000 salary, so federal tax is $9,347 instead of $11,252 everywhere else. But Quebec’s own provincial tax on that salary is $11,240, the highest in Canada, which more than cancels out the abatement, leaving Quebec with the second-lowest take-home pay in the country.',
      },
      {
        question: 'What is the gap between the best and worst province on the same salary?',
        answer:
          '$6,808 a year, or about $567 a month, between Nunavut ($69,404) and Nova Scotia ($62,596) on an identical $90,000 salary — almost entirely explained by provincial tax, since federal tax and CPP/EI are nearly the same everywhere.',
      },
    ],
    content: `
## A $90,000 salary is not the same paycheque everywhere

Gross pay of $90,000 looks identical on an offer letter no matter where in Canada the job is. What lands in the bank account does not. We ran that exact salary — single filer, no other income, bi-weekly pay — through the CanPay Insights tax engine for all 13 provinces and territories, the same engine checked row by row against the CRA's T4032 payroll deduction tables before every release.

## 2026 take-home pay on $90,000, every province and territory

| Rank | Province | Take-home / year | Take-home / month | Federal tax | Provincial tax | CPP/QPP + EI | Total deductions | Effective rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nunavut | **$69,404** | $5,784 | $11,252 | $3,575 | $5,770 | $20,596 | 22.9% |
| 2 | British Columbia | **$68,193** | $5,683 | $11,252 | $4,786 | $5,770 | $21,807 | 24.2% |
| 3 | Northwest Territories | **$68,114** | $5,676 | $11,252 | $4,864 | $5,770 | $21,886 | 24.3% |
| 4 | Yukon | **$67,948** | $5,662 | $11,252 | $5,031 | $5,770 | $22,052 | 24.5% |
| 5 | Alberta | **$67,509** | $5,626 | $11,252 | $5,470 | $5,770 | $22,491 | 25.0% |
| 6 | Ontario | **$67,197** | $5,600 | $11,252 | $5,782 | $5,770 | $22,803 | 25.3% |
| 7 | Saskatchewan | **$65,588** | $5,466 | $11,252 | $7,391 | $5,770 | $24,412 | 27.1% |
| 8 | Manitoba | **$64,770** | $5,397 | $11,252 | $8,209 | $5,770 | $25,230 | 28.0% |
| 9 | New Brunswick | **$64,665** | $5,389 | $11,252 | $8,314 | $5,770 | $25,335 | 28.2% |
| 10 | Newfoundland and Labrador | **$64,227** | $5,352 | $11,252 | $8,752 | $5,770 | $25,773 | 28.6% |
| 11 | Prince Edward Island | **$63,499** | $5,292 | $11,252 | $9,480 | $5,770 | $26,501 | 29.4% |
| 12 | Quebec | **$63,235** | $5,270 | $9,347 | $11,240 | $6,178 | $26,765 | 29.7% |
| 13 | Nova Scotia | **$62,596** | $5,216 | $11,252 | $10,383 | $5,770 | $27,404 | 30.4% |

The spread between the best and worst outcome on an identical salary is **$6,808 a year** — about $567 a month — between Nunavut and Nova Scotia.

## Why the gap is almost all provincial tax

Look down the federal tax column and it barely moves: **$11,252** in every province except Quebec. CPP and EI barely move either, at **$5,770** everywhere except Quebec. The entire $6,808 spread between the best and worst province comes from provincial income tax, which ranges from **$3,575** in Nunavut to **$11,240** in Quebec — more than a threefold difference on the same income.

The three territories and British Columbia take the least, because their tax brackets and basic personal amounts are more generous at this income level. Quebec and Atlantic Canada take the most, because their provincial brackets climb faster.

## Quebec is a special case

Quebec workers pay **$1,905 less federal tax** on $90,000 than everyone else ($9,347 instead of $11,252) — the federal abatement that exists because Quebec runs its own parental insurance (QPIP) and collects its own pension contributions (QPP) instead of relying entirely on federal programs. Quebec residents also pay **$408 more** into CPP/QPP and QPIP combined than the rest of Canada ($6,178 versus $5,770).

That federal break isn't enough: **provincial tax in Quebec is the highest in the country** at $11,240 on a $90,000 salary, more than cancelling out the federal abatement. Net result: $63,235 take-home — second-lowest in Canada, just ahead of Nova Scotia.

## What this does and doesn't tell you

This is a single, deliberately plain scenario — one income, no RRSP contribution, no dependents, no other credits — so the 13 numbers are directly comparable to each other and to the [$75k](/blog/take-home-pay-75000-by-province-2026), [$85k](/blog/take-home-pay-85000-by-province-2026), [$100k](/blog/take-home-pay-100000-by-province-2026), and [$120k](/blog/take-home-pay-120000-by-province-2026) versions of this same study. Your own take-home pay will differ if you contribute to an RRSP, claim other credits, or have a different pay frequency. Cost of living also varies enormously between, say, Nunavut and Nova Scotia, so the province that keeps the most of your paycheque is not automatically the one where it goes furthest.

## How we calculated this

Every figure above comes from CanPay Insights' own 2026 tax engine — the same engine whose output is checked, row by row, against the CRA's T4032 payroll deduction tables (claim code 1, bi-weekly) for all 13 jurisdictions, plus the CRA's CPP/EI tables and Revenu Québec's source deduction tables, before any release. Figures are rounded to the nearest dollar. To see your own numbers with your actual salary, deductions, and pay frequency, use the [free take-home pay calculator](/), or jump straight to your own province: [Ontario](/ontario-paycheck-calculator), [British Columbia](/bc-paycheck-calculator), [Alberta](/alberta-paycheck-calculator), [Quebec](/quebec-paycheck-calculator), [Manitoba](/manitoba-paycheck-calculator), [Saskatchewan](/saskatchewan-paycheck-calculator), [Nova Scotia](/nova-scotia-paycheck-calculator), [New Brunswick](/new-brunswick-paycheck-calculator), [Newfoundland and Labrador](/newfoundland-paycheck-calculator), [Prince Edward Island](/pei-paycheck-calculator), [Yukon](/yukon-paycheck-calculator), [Northwest Territories](/northwest-territories-paycheck-calculator), or [Nunavut](/nunavut-paycheck-calculator). For the same comparison at other salaries, see [$75k by province](/blog/take-home-pay-75000-by-province-2026), [$85k by province](/blog/take-home-pay-85000-by-province-2026), [$100k by province](/blog/take-home-pay-100000-by-province-2026), and [$120k by province](/blog/take-home-pay-120000-by-province-2026). For a breakdown of CPP and EI specifically, see the [CPP/EI calculator](/cpp-ei-calculator) and [EI Premium Rate for 2027](/blog/ei-premium-rate-2027). This is general information, not financial advice.
`,
  },
  {
    id: 'study-52',
    slug: 'qpp-qpip-rates-2027-confirmed',
    title: "Quebec's 2027 QPP and QPIP Confirmed: Your Max Deduction Rises $157, While CPP Falls Everywhere Else",
    subtitle:
      "Revenu Québec and Retraite Québec have posted Quebec's 2027 payroll numbers: the QPP ceiling rises to $76,700 and the parental insurance (QPIP) ceiling to $106,000. Quebec's own rate cut already happened in 2026, so there's no second cut to offset the higher ceilings this year — unlike the rest of Canada's CPP, which falls under a separate federal cut taking effect the same month.",
    excerpt:
      "Quebec's 2027 QPP and QPIP numbers are confirmed: the QPP earnings ceiling rises to $76,700 and the QPIP insurable-earnings ceiling to $106,000, pushing a Quebec worker's maximum combined deduction up $157.20, to $5,495.40. Outside Quebec, the CPP maximum is actually falling $9.45 in 2027 — Quebec's own rate cut already happened in 2026, so it gets none of that offset.",
    metaTitle: "Quebec's 2027 QPP Max Rises $157 as CPP Falls",
    metaDescription:
      "Revenu Québec confirms 2027 QPP and QPIP ceilings rise to $76,700 and $106,000. A Quebec worker's max deduction rises $157.20 in 2027, to $5,495.40.",
    keywords: [
      'qpp 2027',
      'qpip 2027 quebec',
      'quebec pension plan 2027',
      'quebec parental insurance plan 2027',
      'qpp maximum contribution 2027',
      'quebec payroll deductions 2027',
    ],
    category: 'news',
    tags: ['QPP', 'QPIP', 'Quebec', 'Payroll Deductions', '2027'],
    publishedAt: '2026-12-28',
    readTime: 7,
    imageUrl: '/blog/covers/qpp-qpip-rates-2027-confirmed.png',
    directAnswer:
      "Quebec's 2027 payroll numbers are confirmed: the Quebec Pension Plan (QPP) earnings ceiling rises to $76,700 (from $74,600) and the Québec Parental Insurance Plan (QPIP) maximum insurable earnings rises to $106,000 (from $103,000), both effective January 1, 2027. Because Quebec's QPP contribution rate already fell in 2026 and holds flat for 2027 — unlike the rest of Canada's CPP, which gets its own rate cut this year — the maximum combined QPP + QPIP deduction for a Quebec worker actually rises $157.20 in 2027, to $5,495.40, even as the maximum CPP deduction outside Quebec falls $9.45, to $4,637.00.",
    faq: [
      {
        question: 'What is the 2027 QPP earnings ceiling?',
        answer:
          "$76,700, up from $74,600 in 2026 — confirmed on Retraite Québec's Québec Pension Plan figures page and Revenu Québec's 2027 principal-changes page, a $2,100 increase that matches the federal CPP's own ceiling increase for the same year. The basic exemption stays at $3,500, and the upper ceiling (QPP's own version of CPP2) climbs to $87,400 in 2027, from $85,000.",
      },
      {
        question: "Why does Quebec's maximum QPP deduction go up in 2027 when CPP's maximum is going down?",
        answer:
          "Because only one of the two inputs moved for Quebec. Quebec cut its QPP contribution rate once already, from 10.8% to 10.6% combined (5.3% employee), effective January 1, 2026 — so there is no second cut scheduled for 2027. The federal CPP rate, by contrast, gets cut specifically for 2027 (from 5.95% to 5.75% on the employee side) under Bill C-30, covered in our [CPP 2027 ceiling piece](/blog/cpp-2027-ceiling-confirmed). With Quebec's rate flat and its ceiling rising $2,100, the maximum QPP contribution rises; with CPP's rate falling by more than its ceiling rose, the federal maximum actually falls.",
      },
      {
        question: 'How much is the maximum QPP contribution in 2027?',
        answer:
          '$5,039.60 for an employee at or above the top ceiling — up $144.30 from $4,895.30 in 2026. That is made up of $4,611.60 on the base-plus-first-additional portion (6.3% of the $73,200 between the $3,500 exemption and the $76,700 ceiling) plus $428.00 on the second-additional portion (4% of the $10,700 between $76,700 and $87,400).',
      },
      {
        question: 'What is the 2027 QPIP (parental insurance) maximum?',
        answer:
          'The maximum covered earnings for QPIP rise to $106,000 in 2027, from $103,000. The employee premium rate holds at 0.430%, which pushes the maximum employee QPIP premium to $455.80 in 2027. The employer rate also holds, at 0.602%, for a maximum employer premium of $638.12 in 2027.',
      },
      {
        question: "What's the combined hit to a Quebec worker's paycheque in 2027?",
        answer:
          'QPP and QPIP together, a Quebec worker at or above both ceilings pays a maximum of $5,495.40 in 2027. That is up $157.20 from the combined maximum the year before. Quebec workers also pay federal EI at a separately reduced rate — confirmed at $913.32 maximum for 2027 — covered in our [EI Premium Rate for 2027](/blog/ei-premium-rate-2027) piece.',
      },
      {
        question: 'Does this affect my 2026 paycheque right now?',
        answer:
          'No. Every figure here takes effect with pay dated January 1, 2027 or later. Your 2026 QPP deduction stays at 6.3% up to $74,600 plus 4% up to $85,000, and your 2026 QPIP premium stays at 0.430% up to $103,000, exactly as it has been all year.',
      },
    ],
    content: `
## Quebec's own 2027 numbers, confirmed separately from the rest of Canada's

Quebec runs its own payroll system alongside the federal one — the Quebec Pension Plan (QPP) instead of CPP, and the Québec Parental Insurance Plan (QPIP) layered on top of a reduced federal EI rate. Retraite Québec and Revenu Québec have now posted the confirmed 2027 figures for both, and they tell a different story than the rest of Canada's.

**Pension plan contributions**

| Figure | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| Earnings ceiling | $74,600 | **$76,700** | +$2,100 |
| Upper earnings ceiling | $85,000 | **$87,400** | +$2,400 |
| Basic exemption | $3,500 | $3,500 | No change |
| Rate on earnings up to the ceiling (employee) | 6.3% | 6.3% | No change |
| Rate on earnings in the upper band (employee) | 4% | 4% | No change |
| **Max contribution (employee)** | $4,895.30 | **$5,039.60** | **+$144.30** |

**Parental leave premiums**

| Figure | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| Maximum covered earnings | $103,000 | **$106,000** | +$3,000 |
| Employee premium rate | 0.430% | 0.430% | No change |
| **Max premium (employee)** | $442.90 | **$455.80** | **+$12.90** |
| Employer premium rate | 0.602% | 0.602% | No change |
| **Max premium (employer)** | $620.06 | **$638.12** | **+$18.06** |

**Combined**

| | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| **Combined max, both programs (employee)** | $5,338.20 | **$5,495.40** | **+$157.20** |

## Why Quebec's maximum rises while CPP's falls

Everywhere else in Canada, the maximum CPP deduction is actually *falling* for 2027 — from $4,646.45 to $4,637.00, a $9.45 drop — because a legislated rate cut (Bill C-30, 5.95% to 5.75% on the employee side) outweighs the usual ceiling increase. We covered that in detail in [CPP's 2027 ceiling confirmed](/blog/cpp-2027-ceiling-confirmed).

Quebec doesn't get that offset in 2027, because it already used its own rate cut the year before: Quebec dropped the combined QPP rate from 10.8% to 10.6% (5.3% employee) effective January 1, 2026. With that cut already banked and no second one scheduled for 2027, only the usual indexed ceiling increase applies — and a higher ceiling with a flat rate simply means a bigger maximum deduction, the normal pattern CPP itself followed in every year before this one.

## What the QPP ceiling increase means by salary

Because the *rate* itself didn't change, most incomes see no change at all in 2027 — only earnings above the old $74,600 ceiling feel it:

| Annual salary | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| $40,000 | $2,299.50 | $2,299.50 | $0.00 |
| $60,000 | $3,559.50 | $3,559.50 | $0.00 |
| $74,600 | $4,479.30 | $4,479.30 | $0.00 |
| $76,700 | $4,563.30 | $4,611.60 | +$48.30 |
| $85,000 | $4,895.30 | $4,943.60 | +$48.30 |
| $87,400 or more | $4,895.30 | $5,039.60 | +$144.30 |

*Figures assume a single employment income with no other exempt periods. The earlier maximum is reached at $85,000 of earnings; the later one at $87,400.*

## QPIP: the same pattern, a smaller number

The companion program layered on top works the same way — a flat rate up to an earnings ceiling, no basic exemption. The rate itself is unchanged for 2027; only the ceiling increase moves the maximum:

| Annual salary | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| $40,000 | $172.00 | $172.00 | $0.00 |
| $80,000 | $344.00 | $344.00 | $0.00 |
| $103,000 | $442.90 | $442.90 | $0.00 |
| $106,000 or more | $442.90 | $455.80 | +$12.90 |

## The combined picture for a Quebec worker at the top

Stack QPP and QPIP together, and a Quebec worker earning $106,000 or more pays a maximum of **$5,495.40** toward these two programs alone in 2027. That is **$157.20** more than the combined maximum paid the year before. Quebec workers also pay federal EI, but at a separately reduced rate — confirmed at a $913.32 maximum for 2027 — rather than the regular EI rate everyone else pays; see [EI Premium Rate for 2027](/blog/ei-premium-rate-2027) for that figure and how it's calculated.

## None of this touches a 2026 paycheque

Every figure above takes effect with pay dated January 1, 2027 or later. Your 2026 QPP deduction stays at 6.3% up to $74,600 plus 4% up to $85,000, and your 2026 QPIP premium stays at 0.430% up to $103,000, exactly as it has been all year.

## See it against your own paycheque

For your exact 2026 take-home pay under today's Quebec rules, use the [free take-home pay calculator](/) or the dedicated [Quebec paycheck calculator](/quebec-paycheck-calculator), or break out CPP/QPP and EI on their own with the [CPP & EI calculator](/cpp-ei-calculator).

## Sources & disclaimer

The 2026 Quebec Pension Plan figures (maximum pensionable earnings $74,600, basic exemption $3,500, upper ceiling $85,000, combined base-plus-first-additional rate 6.3%, second-additional rate 4%, and the resulting $4,895 maximum employee contribution) are quoted directly from Retraite Québec's [Québec Pension Plan figures](https://www.retraitequebec.gouv.qc.ca/en/programs/quebec-pension-plan/quebec-pension-plan-figures) page. The confirmed 2027 figures (QPP ceiling $76,700, upper ceiling $87,400, QPIP maximum covered earnings $106,000, and the unchanged QPP and QPIP rates) are from Revenu Québec's ["Principal Changes for 2027"](https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/employers-principal-changes-for-2027/) page. That page states it covers tax changes announced before December 11, 2026. The 2026 QPIP maximum covered earnings ($103,000) and employee premium rate (0.430%) are from Revenu Québec's [QPIP maximum insurable earnings and premium rate](https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/calculating-source-deductions-and-contributions/qpip-premiums/maximum-insurable-earnings-and-premium-rate/) page. The federal CPP comparison figures are from our prior reporting in [CPP's 2027 ceiling confirmed](/blog/cpp-2027-ceiling-confirmed), itself sourced to the CRA. The Quebec EI rate figure is from [EI Premium Rate for 2027](/blog/ei-premium-rate-2027), sourced to the Canada Employment Insurance Commission. All dollar maximums by salary band are CanPay Insights' own arithmetic applying the confirmed rates and ceilings; this is general information, not tax advice.
`,
  },
  {
    id: 'study-53',
    slug: 'cpp-payment-increase-january-2027',
    title: 'CPP Confirmed Up 2.7% for January 2027 — New Maximum Is $1,578.42',
    subtitle:
      "Canada's own pension statistics page confirms the 2027 indexation rate at 2.7% and the new maximum retirement pension at $1,578.42 — $70.77 more than 2026's maximum, because the CPP enhancement is still phasing in on top of the index itself. Flat-rate benefits move by exactly 2.7%; anything tied to career earnings moves faster.",
    excerpt:
      "Canada.ca confirms CPP benefits already in pay rise 2.7% for January 2027. But the new maximum retirement pension at 65 is $1,578.42 — up $70.77 (4.69%) from 2026's $1,507.65, well above the 2.7% headline, because new 2027 retirees carry more years of enhanced contributions than the 2026 cohort did. If you're already receiving CPP, your own payment rises exactly 2.7%, not more.",
    metaTitle: 'CPP Rises 2.7% for January 2027: New Max Is $1,578',
    metaDescription:
      "Confirmed on Canada.ca: CPP rises 2.7% for January 2027. The new maximum retirement pension is $1,578.42, up $70.77 from 2026's $1,507.65.",
    keywords: [
      'cpp payment increase 2027',
      'cpp january 2027',
      'cpp maximum pension 2027',
      'cpp indexation rate 2027',
      'how much will cpp increase in 2027',
      'cpp payment amounts 2027',
    ],
    category: 'news',
    tags: ['CPP', 'Seniors', 'Government Benefits', '2027', 'Payment Dates'],
    publishedAt: '2026-12-31',
    readTime: 7,
    imageUrl: '/blog/covers/cpp-payment-increase-january-2027.png',
    directAnswer:
      "Canada's pension statistics page confirms CPP benefits already in pay rise 2.7% for January 2027, up from a 2.0% adjustment for 2026. But the new maximum monthly retirement pension at age 65 — the figure for someone starting CPP in January 2027 at the top of the scale — is $1,578.42, a $70.77 (4.69%) increase from 2026's $1,507.65, well above the 2.7% headline rate. The gap exists because the maximum keeps climbing from the CPP enhancement phasing in on top of indexation, which only affects new retirees with more years of enhanced contributions; anyone already collecting CPP sees their own payment rise by exactly the confirmed 2.7% in January 2027, no more.",
    faq: [
      {
        question: 'How much is CPP going up in January 2027?',
        answer:
          'CPP benefits already being paid rise 2.7% for January 2027, confirmed on the Government of Canada\'s pension statistics page as the "annual adjustment of benefits in pay in the previous year." That is up from 2.0% for 2026 and 2.6% for 2025 — it tracks a 12-month measure of consumer prices, so it moves with inflation rather than a fixed schedule.',
      },
      {
        question: 'What is the new maximum CPP retirement pension for 2027?',
        answer:
          'The maximum monthly CPP retirement pension for someone starting it at age 65 in January 2027 is $1,578.42, confirmed on Canada.ca. That is $70.77 more than January 2026\'s confirmed maximum of $1,507.65 — a 4.69% increase, almost double the 2.7% indexation rate.',
      },
      {
        question: "Why did the maximum rise more than the 2.7% indexation rate?",
        answer:
          "Because the maximum bakes in the CPP enhancement, a gradual benefit increase that has been phasing in since 2019 and gets bigger for each new retiree cohort, on top of the yearly indexation. Applying 2.7% alone to 2026's $1,507.65 maximum gives $1,548.36 — Canada.ca's actual confirmed 2027 maximum, $1,578.42, is $30.06 higher than that. The same pattern showed up a year earlier: 2.0% indexation alone on 2025's $1,433.00 maximum would give $1,461.66, but the confirmed 2026 maximum came in $45.99 higher, at $1,507.65.",
      },
      {
        question: 'Does my own CPP payment go up by more than 2.7% in 2027, like the maximum does?',
        answer:
          "No. The enhancement only affects the maximum available to someone starting CPP for the first time in 2027, because they've contributed under the enhanced rates for more years than the 2026 cohort did. A pension already in pay is adjusted only by the confirmed 2.7% indexation rate. Canada.ca's own figures prove this: of the CPP amounts that are flat-rate rather than tied to career earnings — the post-retirement disability benefit and the children's benefits — every one rose by exactly 2.7% from 2026 to 2027 (for example, the children's benefit for a full-time student rose from $307.81 to $316.12), while every earnings-related maximum rose faster.",
      },
      {
        question: "What about the average CPP payment, not the maximum?",
        answer:
          'The average new retirement pension at 65, for someone who started CPP in October 2026, is $871.84 a month, per Canada.ca\'s payment-amounts page. Once that payment is in pay, it moves only with indexation: applying the confirmed 2.7% gives roughly $895.38 in January 2027, about $23.54 more a month. Most CPP recipients are far below the maximum — the average, not the maximum, is the realistic figure for most people checking what their own cheque will look like.',
      },
      {
        question: "When does the new amount arrive, and does it touch my paycheque?",
        answer:
          "January 27, 2027, per the Government of Canada benefits payment calendar — the same day as the OAS deposit. CPP retirement income is not payroll income and does not touch an employer's payroll deductions; it is a separate monthly deposit, taxable on its own T4A(P) slip. This is also unrelated to the 2027 CPP contribution rate cut (for workers still paying into CPP) covered in our [CPP 2027 ceiling piece](/blog/cpp-2027-ceiling-confirmed) and [CPP contribution rate cut](/blog/cpp-contribution-rate-cut-2027) articles — those affect what comes off a paycheque; this article is about what CPP pays out.",
      },
    ],
    content: `
## CPP's 2027 indexation rate is confirmed: 2.7%

Every January, the Canada Pension Plan adjusts benefits already being paid using a 12-month measure of the Consumer Price Index — the same kind of mechanism behind the CRA's personal-tax indexation, but run separately, on its own schedule, for CPP alone. Canada's pension statistics page, carrying a "Page details" date of **December 29, 2026**, confirms the number for 2027: **+2.7%**, labelled on the page as the "annual adjustment of benefits in pay in the previous year."

That is higher than the 2.0% adjustment that applied for all of 2026, though still below 2025's 2.6%:

| Year | Annual adjustment (CPP benefits in pay) |
| --- | --- |
| 2025 | +2.6% |
| 2026 | +2.0% |
| **2027** | **+2.7%** |

If you are already collecting a CPP retirement, disability, or survivor's pension, this is the number that applies to your payment starting with the January 27, 2027 deposit — the same confirmed rate regardless of how much you currently receive.

## The confirmed maximum, though, jumped a lot further than 2.7%

A second, separate figure on the same pension statistics page is the **maximum** monthly amount available to someone starting a CPP benefit for the first time in January 2027 — and it rose by far more than the indexation rate alone would suggest:

| Benefit (maximum, new benefit starting that January) | 2026 | 2027 | Change | % change |
| --- | --- | --- | --- | --- |
| Retirement pension (age 65) | $1,507.65 | **$1,578.42** | +$70.77 | +4.69% |
| Disability pension | $1,741.20 | **$1,810.76** | +$69.56 | +4.00% |
| Survivor's pension (65 and older) | $904.59 | **$947.05** | +$42.46 | +4.69% |
| Combined survivor's and retirement pension (at 65) | $1,531.56 | **$1,610.10** | +$78.54 | +5.13% |
| Death benefit (one-time payment) | $2,500.00 | $2,500.00 | $0.00 | 0% (statutory cap) |

Every one of those increases is well above 2.7%. The retirement pension's maximum alone rose **4.69%** — nearly double the confirmed indexation rate.

## Why: the CPP enhancement is still phasing in

The gap isn't an error or a rounding quirk. Since 2019, CPP has been gradually "enhanced" — raising the share of career earnings a retirement pension eventually replaces — and that enhancement keeps building with every birth cohort that retires under it, independent of yearly indexation. Someone starting CPP in January 2027 has contributed under the enhanced formula for one more year than someone who started in January 2026, so their potential maximum is bigger for that reason alone, on top of the ordinary cost-of-living adjustment.

Doing the arithmetic makes the gap concrete. Applying 2027's confirmed 2.7% indexation rate to 2026's $1,507.65 maximum gives **$1,548.36** — that's what the maximum would be if indexation were the only thing moving it. The actual confirmed 2027 maximum, $1,578.42, is **$30.06 higher** than that. The same pattern showed up the year before: 2.6% applied to 2025's $1,433.00 maximum gives $1,461.66, but the confirmed 2026 figure came in **$45.99** higher, at $1,507.65.

| What moved the maximum | 2025 → 2026 | 2026 → 2027 |
| --- | --- | --- |
| Confirmed indexation rate applied alone | $1,433.00 → $1,461.66 | $1,507.65 → $1,548.36 |
| Actual confirmed maximum | $1,433.00 → **$1,507.65** | $1,507.65 → **$1,578.42** |
| Extra, from the enhancement phasing in | **+$45.99** | **+$30.06** |

## The proof it's the enhancement, not something else: flat-rate benefits don't do this

CPP pays some amounts as a flat rate rather than tied to career earnings — the post-retirement disability benefit and the three children's benefits. None of those is touched by the enhancement, and the numbers show it: every one of them rose by **exactly 2.7%** from 2026 to 2027, matching the indexation rate to the cent.

| Flat-rate benefit (not earnings-related) | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| Post-retirement disability benefit | $610.46 | $626.94 | +2.70% |
| Children's benefit, full-time student | $307.81 | $316.12 | +2.70% |
| Children's benefit, part-time student | $153.91 | $158.06 | +2.70% |

That is the clean confirmation: when a CPP amount has nothing to do with career earnings, it moves by exactly the confirmed indexation rate and nothing else. When it does, like the retirement pension's maximum, the enhancement adds more on top.

## So what does this mean for your own payment?

If you are **already receiving CPP**, none of the enhancement applies retroactively to you — your payment rises by the confirmed **2.7%** starting January 27, 2027, whether you're at the average, the maximum, or anywhere between. The average new retirement pension at 65, for someone who started in October 2026, is **$871.84** a month per Canada.ca's payment-amounts page; apply the same 2.7% and that payment would be roughly **$895.38** by January, about $23.54 more.

If you are **starting CPP for the first time in 2027** and qualify for the maximum, you get the full $1,578.42 — the figure that reflects both the indexation and an extra year of enhanced contributions behind you. Most people fall well short of the maximum; it requires having contributed at or above the year's maximum pensionable earnings for essentially your whole working life.

## This is separate from what comes off a paycheque

CPP retirement income is a monthly deposit, not payroll income — it does not touch anyone's employer deductions, and it's reported on its own T4A(P) slip rather than a T4. It is a completely different number from the 2027 **contribution** side — the rate cut and earnings ceiling that change what comes off a *working* person's paycheque, covered separately in [CPP's 2027 ceiling confirmed](/blog/cpp-2027-ceiling-confirmed) and [the CPP contribution rate cut for 2027](/blog/cpp-contribution-rate-cut-2027). OAS, paid alongside CPP on the same date, has its own confirmed 2027 increase too — see [OAS Rises 0.4% for January 2027](/blog/oas-increase-january-2027).

### When it arrives

January 27, 2027 is the first of twelve scheduled 2027 CPP payment dates, per the Government of Canada's benefits payment calendar — deposited the same day as OAS. Direct deposit typically lands that day; mailed cheques can take 5 to 10 business days longer.

### If you're still working alongside CPP

CPP income is taxed together with any employment income on the same return. To see what a paycheque nets out to, after tax, CPP contributions, and EI, under today's confirmed 2026 rules, use the free [CanPay Insights salary calculator](/salary-after-tax-canada) or the dedicated [CPP & EI calculator](/cpp-ei-calculator).

## Sources & disclaimer

The confirmed 2027 CPP indexation rate (+2.7%), the 2027 maximum benefit amounts (retirement pension $1,578.42, disability pension $1,810.76, survivor's pension 65+ $947.05, combined survivor/retirement $1,610.10, death benefit $2,500.00, post-retirement disability benefit $626.94, children's benefits $316.12/$158.06), and the January 27, 2027 CPP contribution figures are from the Government of Canada's ["Maximum Benefit Amounts and Related Figures" statistics page for January to March 2027](https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2027-quarterly-january-march.html). That page carries a "Page details" date of December 29, 2026. The 2026 comparison figures (retirement pension $1,507.65, disability pension $1,741.20, survivor's pension 65+ $904.59, combined survivor/retirement $1,531.56, post-retirement disability benefit $610.46, children's benefits $307.81/$153.91, and the confirmed +2.0% 2026 indexation rate) are from the equivalent [January to March 2026 statistics page](https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2026-quarterly-january-march.html). The 2025 maximum retirement pension ($1,433.00) and confirmed +2.6% 2025 indexation rate are from the equivalent [January to March 2025 statistics page](https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2025-quarterly-january-march.html). The average new retirement pension at 65 ($871.84, October 2026 cohort) is from Canada.ca's [Canada Pension Plan: Pensions and benefits monthly amounts](https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html) page, also page-dated December 29, 2026. The January 27, 2027 payment date is from the [Government of Canada benefits payment calendar](https://www.canada.ca/en/services/benefits/calendar.html). All implied-indexation and percentage-change figures (what each year's rate alone would produce, and the gap versus the actual confirmed maximum) are CanPay Insights' own arithmetic applied to the confirmed government figures above; they are not themselves published by the government. This is general information, not financial or tax advice.
`,
  },
];

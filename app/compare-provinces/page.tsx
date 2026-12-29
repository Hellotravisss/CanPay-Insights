import type { Metadata } from 'next';
import { TAX_YEAR } from '../../constants';
import ProvinceComparisonClient from './ProvinceComparisonClient';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';
import { getSalaryFigures, PROVINCE_SEO_CONFIGS } from '../../lib/salaryFigures';

export const metadata: Metadata = {
  title: 'Compare Canadian Provinces — Tax & Salary 2027',
  description:
    'Compare take-home pay, tax rates, and salary benchmarks across all Canadian provinces side by side for 2027.',
  alternates: {
    canonical: 'https://canpayinsights.ca/compare-provinces',
  },
};

// Take-home on an $80,000 salary, single employee, computed and sorted by the engine
// so the table and the sentences around it cannot fall behind a rate change.
const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-CA');
const RANKED = PROVINCE_SEO_CONFIGS
  .map((c) => ({ slug: c.slug, prov: c.name, f: getSalaryFigures(80000, c.slug) }))
  .sort((a, b) => b.f.netAnnual - a.f.netAnnual);
const COMPARISON = RANKED.map(({ prov, f }) => ({
  prov, net: usd(f.netAnnual), mo: usd(f.netMonthly), ded: usd(f.totalDeductions), rate: `${(f.totalDeductionRate * 100).toFixed(1)}%`,
}));
const [first, second, third] = COMPARISON;
const last = COMPARISON[COMPARISON.length - 1];
const last2 = COMPARISON[COMPARISON.length - 2];
const last3 = COMPARISON[COMPARISON.length - 3];
const SPREAD = RANKED[0].f.netAnnual - RANKED[RANKED.length - 1].f.netAnnual;
const spreadYear = usd(Math.round(SPREAD / 100) * 100);
const spreadMonth = usd(Math.round(SPREAD / 12 / 10) * 10);

const compareFaq = [
  {
    question: 'Which Canadian province has the highest take-home pay in 2027?',
    answer:
      `On an $80,000 salary in ${TAX_YEAR}, ${first.prov} has the highest take-home pay at about ${first.net} a year, followed by ${second.prov} (about ${second.net}) and ${third.prov} (about ${third.net}). The territories and BC keep the most because of lower provincial and territorial tax rates.`,
  },
  {
    question: 'Which province has the lowest take-home pay?',
    answer:
      `On the same $80,000 salary, ${last.prov} has the lowest take-home pay at about ${last.net} a year, below ${last2.prov} (about ${last2.net}) and ${last3.prov} (about ${last3.net}). The gap between the highest and lowest is about ${spreadYear} a year for the same gross salary.`,
  },
  {
    question: 'How much does take-home pay vary between provinces?',
    answer:
      `For an $80,000 salary in ${TAX_YEAR}, take-home pay ranges from about ${last.net} (${last.prov}) to ${first.net} (${first.prov}): a spread of about ${spreadYear} a year, or roughly ${spreadMonth} a month, on identical gross pay. Federal tax rules are the same everywhere except Quebec, which has a 16.5% federal abatement; most of the difference is provincial and territorial tax.`,
  },
];

const compareJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: compareFaq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  },
];

export default function CompareProvincesPage() {
  return (
    <div className="min-h-screen bg-pearl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(compareJsonLd) }}
      />
      <SiteHeader lang="en" current="compare" />
      <main className="mx-auto max-w-6xl px-4" role="main">
        <ProvinceComparisonClient />
        <section className="border-t border-line py-12 md:py-16">
          <div className="max-w-3xl">
            <h2 className="mb-3 font-display text-2xl font-semibold leading-tight text-ink md:text-[2rem]">
              Take-home pay by province in 2027: an $80,000 salary compared
            </h2>
            <p className="mb-6 leading-7 text-ink-2">
              On an $80,000 salary in {TAX_YEAR}, take-home pay ranges from about {last.net} a year in {last.prov} to
              about {first.net} in {first.prov}: a spread of about {spreadYear} a year, or {spreadMonth} a month, on the
              same gross salary. Most of the difference is provincial and territorial income tax. The table ranks all 13
              provinces and territories by annual take-home pay (single employee, after federal and provincial tax,
              CPP/CPP2, and EI).
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full border-collapse text-left text-sm tabular-nums">
              <thead>
                <tr className="border-b border-line bg-pearl-soft text-[11px] uppercase tracking-[0.1em] text-mute">
                  <th scope="col" className="px-4 py-3 font-semibold">Province / territory</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Take-home (year)</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Per month</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Total deductions</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Deduction rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-ink-2">
                {COMPARISON.map((row) => (
                  <tr key={row.prov}>
                    <td className="px-4 py-3 font-medium text-ink">{row.prov}</td>
                    <td className="px-4 py-3 text-right font-semibold text-red-600">{row.net}</td>
                    <td className="px-4 py-3 text-right text-ink">{row.mo}</td>
                    <td className="px-4 py-3 text-right">{row.ded}</td>
                    <td className="px-4 py-3 text-right">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-xs leading-5 text-mute">
            2027 estimates for employment income, single with no additional credits, from the CanPay
            Insights rules engine using CRA and provincial/territorial rates. Use the interactive tool
            above to compare your own salary across provinces.
          </p>

          <h2 className="mb-6 mt-14 font-display text-2xl font-semibold leading-tight text-ink md:text-[2rem]">
            Frequently asked questions
          </h2>
          <div className="max-w-3xl divide-y divide-line border-y border-line">
            {compareFaq.map((item) => (
              <div key={item.question} className="py-6">
                <h3 className="mb-2 text-lg font-semibold text-ink">{item.question}</h3>
                <p className="leading-7 text-ink-2">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}

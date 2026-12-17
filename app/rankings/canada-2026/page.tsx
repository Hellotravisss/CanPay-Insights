import type { Metadata } from 'next';
import RankingsExplorer from '../../../components/ranking/RankingsExplorer';
import SiteHeader from '../../../components/site/SiteHeader';
import SiteFooter from '../../../components/site/SiteFooter';
import { Callout, PageHero } from '../../../components/site/ui';
import { DATA_PATH, usage, formatInt, longDate, type UsageRules } from '../../../lib/usageRanking';

export const dynamic = 'force-static';

const URL = 'https://canpayinsights.ca/rankings/canada-2026';
const description =
  'Year-end leaderboards from how visitors used the CanPay Insights calculator in 2026: provinces, cities, incomes, salary or hourly, overtime, weekends, moves and the hour people check their pay. Calculator visitors, not a sample of Canadians.';

// Not linked from anywhere yet, and kept out of the index until launch.
export const metadata: Metadata = {
  title: 'How Visitors Used a Canadian Pay Calculator in 2026: Year-End Leaderboards',
  description,
  alternates: { canonical: URL },
  robots: { index: false, follow: true },
  openGraph: { title: 'How visitors checked their pay in 2026', description, url: URL, type: 'article' },
};

const RULE_LABELS: { key: keyof UsageRules; label: string }[] = [
  { key: 'visit', label: 'A visit' },
  { key: 'minimums', label: 'Minimums' },
  { key: 'location', label: 'Location' },
  { key: 'income', label: 'Income' },
  { key: 'defaults', label: 'Defaults' },
  { key: 'population', label: 'Population' },
];

export default function CanadaUsageRankingPage() {
  const { visits, calculations, window, updated, sample, rules } = usage;

  return (
    <div className="min-h-screen bg-pearl">
      <SiteHeader lang="en" />
      <main className="mx-auto max-w-4xl px-4" role="main">
        <article>
          <PageHero
            title="How visitors checked their pay in 2026"
            lead={`Year-end leaderboards from ${formatInt(visits)} visits and ${formatInt(calculations)} calculations on the CanPay Insights calculator, ${longDate(window.from)} to ${longDate(window.to)}.`}
          />

          <Callout tone="caution" title="Calculator visitors, not Canadians">
            <p>{sample}</p>
          </Callout>

          <RankingsExplorer usage={usage} />

          <details className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <summary className="cursor-pointer font-display text-2xl font-semibold text-ink">How these were counted</summary>
            <dl className="mt-5 divide-y divide-line text-sm leading-6 text-ink-2">
              {RULE_LABELS.map(({ key, label }) => (
                <div key={key} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-semibold text-ink">{label}</dt>
                  <dd>{rules[key]}</dd>
                </div>
              ))}
            </dl>
          </details>

          <p className="mb-16 mt-8 text-sm text-mute">
            <a href={DATA_PATH} className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">Download every row (JSON)</a>
            {' '}· Free to reuse with credit to CanPay Insights (CC BY 4.0) · Updated {longDate(updated)}
          </p>
        </article>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}

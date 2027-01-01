import RankingsExplorer from './RankingsExplorer';
import SiteHeader from '../site/SiteHeader';
import SiteFooter from '../site/SiteFooter';
import { nationalIncome } from '../../lib/nationalIncome';
import { TAKE_HOME_SALARY, takeHomeTables } from '../../lib/takeHomeRanking';
import {
  BRACKETS, DATA_PATH, buildBoards, usage, formatBracket, formatMoney, longDate,
  type Place, type UsageRules,
} from '../../lib/usageRanking';

/** The rankings page body, shared by the main page and every place page. */

const RULE_LABELS: { key: keyof UsageRules; label: string }[] = [
  { key: 'visit', label: 'A visit' },
  { key: 'minimums', label: 'Minimums' },
  { key: 'location', label: 'Location' },
  { key: 'income', label: 'Income' },
  { key: 'defaults', label: 'Defaults' },
  { key: 'ties', label: 'Shared ranks' },
];

const TAKE_HOME_METHOD = `Pay after federal and provincial income tax, CPP or QPP, EI, and QPIP in Quebec, from our 2026 tax engine for a single employee paid every two weeks, with no other credits or deductions. Each pay range uses one salary: ${BRACKETS.map((b) => `${formatBracket(b)} uses ${formatMoney(TAKE_HOME_SALARY[b])}`).join('; ')}. Provinces with the same rounded amount share a rank. Your own credits and deductions change the result.`;

export default function CanadaRankingPage({ place }: { place?: Place }) {
  const { window: span, updated, sample, rules } = usage;
  const takeHome = takeHomeTables();
  const national = nationalIncome();
  const initialPlace = place ? { code: place.code, cityLabel: place.cityLabel } : undefined;

  return (
    <div className="min-h-screen bg-pearl">
      <SiteHeader lang="en" current="rankings" />
      <main className="mx-auto max-w-5xl px-4" role="main">
        <article>
          <RankingsExplorer national={national} usage={usage} takeHome={takeHome} initialPlace={initialPlace} />

          <div className="mx-auto max-w-4xl">
          <details className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <summary className="cursor-pointer font-display text-2xl font-semibold text-ink">How these were counted</summary>
            <dl id="method" className="mt-5 scroll-mt-24 divide-y divide-line text-sm leading-6 text-ink-2">
              <div className="py-3 first:pt-0 last:pb-0">
                <dt className="font-semibold text-ink">Who is in it</dt>
                <dd>{sample}</dd>
              </div>
              {RULE_LABELS.map(({ key, label }) => (
                <div key={key} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-semibold text-ink">{label}</dt>
                  <dd>{rules[key]}</dd>
                </div>
              ))}
              <div className="py-3 first:pt-0 last:pb-0">
                <dt className="font-semibold text-ink">Your place in Canada</dt>
                <dd>Your pay against the Canada Revenue Agency’s counts of {national.n.toLocaleString('en-CA')} returns for the {national.year} tax year, by total income. The first three characters of your postal code only tell us your metropolitan area, or your province outside one. It counts everyone who filed, including part-time workers and retired people, and income other than wages. We estimate your place inside each income class, and round it so it never looks better than it is. Incomes of $250,000 and over share one class.</dd>
              </div>
              <div className="py-3 first:pt-0 last:pb-0">
                <dt className="font-semibold text-ink">Take-home board</dt>
                <dd>{TAKE_HOME_METHOD}</dd>
              </div>
              {buildBoards(usage).map((b) => (
                <div key={b.id} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-semibold text-ink">{b.kicker}</dt>
                  <dd>{b.measure} {b.note}</dd>
                </div>
              ))}
              <div className="py-3 first:pt-0 last:pb-0">
                <dt className="font-semibold text-ink">Dates and reuse</dt>
                <dd>Visits from {longDate(span.from)} to {longDate(span.to)}. Updated {longDate(updated)}. Free to reuse with credit to CanPay Insights (CC BY 4.0).</dd>
              </div>
            </dl>
          </details>

          <p className="mb-16 mt-8 text-sm text-mute">
            <a href={DATA_PATH} className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">Download every row (JSON)</a>
          </p>
          </div>
        </article>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}

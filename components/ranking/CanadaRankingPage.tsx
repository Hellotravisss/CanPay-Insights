import RankingsExplorer from './RankingsExplorer';
import SiteHeader from '../site/SiteHeader';
import SiteFooter from '../site/SiteFooter';
import { PageHero } from '../site/ui';
import { TAKE_HOME_SALARY, takeHomeTables } from '../../lib/takeHomeRanking';
import {
  BRACKETS, DATA_PATH, usage, formatBracket, formatInt, formatMoney, longDate,
  type Place, type UsageRules,
} from '../../lib/usageRanking';

/** The rankings page body, shared by the main page and every place page. */

const RULE_LABELS: { key: keyof UsageRules; label: string }[] = [
  { key: 'visit', label: 'A visit' },
  { key: 'minimums', label: 'Minimums' },
  { key: 'location', label: 'Location' },
  { key: 'income', label: 'Income' },
  { key: 'defaults', label: 'Defaults' },
  { key: 'population', label: 'Population' },
];

const TAKE_HOME_METHOD = `Pay after federal and provincial income tax, CPP or QPP, EI, and QPIP in Quebec, from our 2026 tax engine for a single employee paid every two weeks, with no other credits or deductions. Each pay range uses one salary: ${BRACKETS.map((b) => `${formatBracket(b)} uses ${formatMoney(TAKE_HOME_SALARY[b])}`).join('; ')}. Provinces with the same rounded amount share a rank.`;

export default function CanadaRankingPage({ place }: { place?: Place }) {
  const { visits, window: span, updated, sample, rules } = usage;
  const takeHome = takeHomeTables();
  const initialPlace = place ? { code: place.code, cityLabel: place.cityLabel } : undefined;

  return (
    <div className="min-h-screen bg-pearl">
      <SiteHeader lang="en" />
      <main className="mx-auto max-w-4xl px-4" role="main">
        <article>
          <PageHero
            title={place ? `${place.name}: how pay stacks up in 2026` : 'How your pay stacks up in 2026'}
            lead={`${formatInt(visits)} visits to our pay calculator, sorted by province and city.`}
          />
          <p className="-mt-5 text-sm text-mute md:-mt-9">
            These are calculator visitors, not all Canadians.{' '}
            <a href="#method" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">How we counted</a>
          </p>

          <RankingsExplorer usage={usage} takeHome={takeHome} initialPlace={initialPlace} />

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
                <dt className="font-semibold text-ink">Take-home board</dt>
                <dd>{TAKE_HOME_METHOD}</dd>
              </div>
            </dl>
          </details>

          <p className="mb-16 mt-8 text-sm text-mute">
            <a href={DATA_PATH} className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">Download every row (JSON)</a>
            {' '}· Visits from {longDate(span.from)} to {longDate(span.to)} · Free to reuse with credit to CanPay Insights (CC BY 4.0) · Updated {longDate(updated)}
          </p>
        </article>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}

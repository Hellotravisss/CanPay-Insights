import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import UsageBoard, { type BoardRow } from '../../../components/ranking/UsageBoard';
import SiteHeader from '../../../components/site/SiteHeader';
import SiteFooter from '../../../components/site/SiteFooter';
import { Callout, PageHero } from '../../../components/site/ui';
import {
  DATA_PATH, usage, formatBracket, formatHour, formatInt, formatPct, formatRate, longDate, sumN,
  type HourRow, type UsageRules,
} from '../../../lib/usageRanking';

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

type Section = {
  id: string;
  nav: string;
  kicker: string;
  headline: string;
  measure: string;
  rows: BoardRow[];
  note: ReactNode;
  extra?: ReactNode;
};

const RULE_LABELS: { key: keyof UsageRules; label: string }[] = [
  { key: 'visit', label: 'A visit' },
  { key: 'minimums', label: 'Minimums' },
  { key: 'location', label: 'Location' },
  { key: 'income', label: 'Income' },
  { key: 'defaults', label: 'Defaults' },
  { key: 'population', label: 'Population' },
];

function HourStrip({ hours, peakHour }: { hours: HourRow[]; peakHour: number }) {
  const max = hours.reduce((m, h) => Math.max(m, h.n), 0);
  const first = hours[0];
  const last = hours[hours.length - 1];
  return (
    <figure className="mt-5">
      <div aria-hidden="true" className="flex h-16 items-end gap-px">
        {hours.map((h) => (
          <div
            key={h.hour}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${max > 0 ? Math.max(3, (h.n / max) * 100) : 0}%`,
              backgroundColor: h.hour === peakHour ? '#C8161A' : '#B9BCC6',
            }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="mt-1 flex justify-between text-[11px] tabular-nums text-mute">
        <span>{first ? formatHour(first.hour) : ''}</span>
        <span>{last ? formatHour(last.hour) : ''}</span>
      </div>
      <figcaption className="mt-1 text-xs text-mute">Visits by start hour, local time.</figcaption>
      <ul className="sr-only">
        {hours.map((h) => (
          <li key={h.hour}>{formatHour(h.hour)}: {formatInt(h.n)} visits</li>
        ))}
      </ul>
    </figure>
  );
}

function buildSections(): Section[] {
  const b = usage.boards;
  const rules = usage.rules;
  const out: Section[] = [];

  const p1 = b.provincesPerMillion[0];
  if (p1) out.push({
    id: 'provinces',
    nav: 'Provinces',
    kicker: "Which province's residents checked their pay most",
    headline: `${p1.name} leads: ${formatRate(p1.perMillion)} visits per million residents`,
    measure: 'Visits located in each province, divided by its population and scaled to one million residents.',
    rows: b.provincesPerMillion.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.perMillion,
      display: `${formatRate(r.perMillion)} per million`, sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.provincesPerMillion))} visits across the ${b.provincesPerMillion.length} listed. Population: ${rules.population}.`,
  });

  const c1 = b.citiesByVisits[0];
  if (c1) out.push({
    id: 'cities',
    nav: 'Cities',
    kicker: 'Most active cities',
    headline: `${c1.label} leads with ${formatInt(c1.n)} visits`,
    measure: 'Visits located in each city, each visit counted once.',
    rows: b.citiesByVisits.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.n, display: `${formatInt(r.n)} visits`,
    })),
    note: `Big cities lead mostly because they are big: this board counts visits, not visits per resident. ${formatInt(sumN(b.citiesByVisits))} visits across the ${b.citiesByVisits.length} listed.`,
  });

  const i1 = b.cityHighIncome[0];
  if (i1) out.push({
    id: 'incomes',
    nav: 'Incomes',
    kicker: 'Where visitors typed the highest incomes',
    headline: `${i1.label}: ${formatPct(i1.share)} of typed incomes at $90,000 or more`,
    measure: 'Share of income entries that came to $90,000 a year or more, with the median bracket under each city.',
    rows: b.cityHighIncome.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.share, display: formatPct(r.share),
      sub: `Median ${formatBracket(r.median)}, ${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.cityHighIncome))} visits with a typed income. ${rules.income}`,
  });

  const s1 = b.citySalaried[0];
  if (s1) out.push({
    id: 'salary',
    nav: 'Salary or hourly',
    kicker: 'Salary or hourly',
    headline: `${s1.label}: ${formatPct(s1.share)} of visits switched to annual salary`,
    measure: 'Share of visits that switched the calculator to annual salary; the rest priced an hourly wage.',
    rows: b.citySalaried.map((r) => ({
      key: r.label, rank: r.rank, label: r.label, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.citySalaried))} visits across the ${b.citySalaried.length} listed cities.`,
  });

  const o1 = b.provinceOvertime[0];
  if (o1) out.push({
    id: 'overtime',
    nav: 'Overtime',
    kicker: 'Who adds overtime',
    headline: `${o1.name}: ${formatPct(o1.share)} of visits added overtime hours`,
    measure: 'Share of visits that entered any overtime hours.',
    rows: b.provinceOvertime.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.provinceOvertime))} visits, each located in the province it calculated. Overtime starts at zero in the form, so any hours here were typed by the visitor.`,
  });

  const w1 = b.provinceWeekend[0];
  if (w1) out.push({
    id: 'weekends',
    nav: 'Weekends',
    kicker: 'Who works weekends',
    headline: `${w1.name}: ${formatPct(w1.share)} of visits scheduled a weekend day`,
    measure: 'Share of visits whose work schedule included Saturday or Sunday.',
    rows: b.provinceWeekend.map((r) => ({
      key: r.code, rank: r.rank, label: r.name, value: r.share, display: formatPct(r.share),
      sub: `${formatInt(r.n)} visits`,
    })),
    note: `${formatInt(sumN(b.provinceWeekend))} visits, each located in the province it calculated.`,
  });

  const m1 = b.moves[0];
  if (m1) out.push({
    id: 'moves',
    nav: 'Moves',
    kicker: 'Where visitors priced a move',
    headline: `${m1.label}: ${formatInt(m1.n)} visits priced this move`,
    measure: 'Visits located in one province that calculated pay for another.',
    rows: b.moves.map((r) => ({
      key: `${r.from}-${r.to}`, rank: r.rank, label: r.label, value: r.n, display: `${formatInt(r.n)} visits`,
    })),
    note: `Ontario is never counted as a destination: the province menu starts on Ontario, so landing on it says nothing about a move. ${formatInt(sumN(b.moves))} visits across the ${b.moves.length} listed moves.`,
  });

  const d1 = b.days[0];
  if (d1) {
    const peak = b.hours.find((h) => h.hour === b.peakHour);
    out.push({
      id: 'when',
      nav: 'When',
      kicker: 'When visitors check their pay',
      headline: `${d1.day} is the busiest day, with ${formatPct(d1.share)} of visits`,
      measure: "Share of visits by day of the week, in local time, from each visit's first calculation.",
      rows: b.days.map((r) => ({
        key: r.day, rank: r.rank, label: r.day, value: r.share, display: formatPct(r.share),
        sub: `${formatInt(r.n)} visits`,
      })),
      extra: (
        <>
          <p className="mt-5 text-sm leading-6 text-ink-2">
            Visits most often started at {formatHour(b.peakHour)} local time
            {peak ? <>, with <span className="tabular-nums">{formatInt(peak.n)}</span> visits in that hour</> : null}.
          </p>
          {b.hours.length > 0 && <HourStrip hours={b.hours} peakHour={b.peakHour} />}
        </>
      ),
      note: `${formatInt(sumN(b.days))} visits.`,
    });
  }

  return out;
}

export default function CanadaUsageRankingPage() {
  const { visits, calculations, window, updated, sample, rules } = usage;
  const sections = buildSections();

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

          <nav aria-label="Boards on this page" className="mt-6">
            <ul className="flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink-2 underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">
                    {s.nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {sections.map((s) => (
            <UsageBoard key={s.id} id={s.id} kicker={s.kicker} headline={s.headline} measure={s.measure} rows={s.rows} note={s.note}>
              {s.extra}
            </UsageBoard>
          ))}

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

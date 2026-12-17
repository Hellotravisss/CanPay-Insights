import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import SiteHeader from '../../../components/site/SiteHeader';
import SiteFooter from '../../../components/site/SiteFooter';
import { PageHero, Callout } from '../../../components/site/ui';
import { loadRounds } from '../../../lib/aiBenchData';
import {
  AGREEMENT_SPREAD,
  RUNS_PER_QUESTION,
  WITHIN_LOOSE,
  WITHIN_TIGHT,
  provinceMedians,
  rankEntries,
  scoreEntry,
  type RankedScore,
  type Round,
} from '../../../lib/aiBench';

/**
 * AI payroll accuracy leaderboard (design: docs/AI-LEADERBOARD.md).
 *
 * Static: rendered at build from data/ai-bench, no D1. Every figure comes from
 * the round file through lib/aiBench.ts; nothing numeric is typed into prose.
 * No red anywhere: in this brand red means money kept. Strong mode is a solid
 * ink bar, default mode an ink outline.
 */
export const dynamic = 'force-static';

const URL = 'https://canpayinsights.ca/research/ai-payroll-accuracy';
const SITE = 'https://canpayinsights.ca';
const LICENCE = 'https://creativecommons.org/licenses/by/4.0/';
const description =
  'If a Canadian asks an AI assistant what they will take home, how close is the answer? Each assistant, in its default and strongest mode, scored against an answer key audited against CRA tables. Questions, key and every answer are free to download.';

const bench = loadRounds();

function last<T>(xs: readonly T[]): T {
  const x = xs[xs.length - 1];
  if (x === undefined) throw new Error('ai-bench: empty list');
  return x;
}
function first<T>(xs: readonly T[]): T {
  const x = xs[0];
  if (x === undefined) throw new Error('ai-bench: empty list');
  return x;
}

const rounds = bench.rounds.map((r) => ({
  file: r.file,
  data: r.round,
  ranked: rankEntries(r.round.entries.map((e) => scoreEntry(e, r.round.questions, r.round.runsPerQuestion ?? RUNS_PER_QUESTION))),
}));
const latest = last(rounds);
const earlier = rounds.slice(0, -1).reverse();

export const metadata: Metadata = {
  title: "How Close Is an AI's Take-Home Pay Answer? CanPay Insights Research",
  description,
  alternates: { canonical: URL },
  openGraph: { title: "How close is an AI's take-home pay answer?", description, url: URL, type: 'article' },
  ...(bench.isSample ? { robots: { index: false, follow: true } } : {}),
};

const ORG = { '@type': 'Organization', name: 'CanPay Insights', url: SITE };
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Report',
      headline: "How close is an AI's take-home pay answer?",
      description,
      url: URL,
      datePublished: first(rounds).data.publishedOn,
      dateModified: latest.data.publishedOn,
      creator: ORG,
      publisher: ORG,
      license: LICENCE,
      isAccessibleForFree: true,
    },
    {
      '@type': 'Dataset',
      name: 'AI payroll accuracy leaderboard: questions, answer key and every answer',
      description: 'Canadian take-home pay questions, the CanPay Insights answer key and every run of every assistant, per round.',
      url: URL,
      creator: ORG,
      license: LICENCE,
      isAccessibleForFree: true,
      distribution: rounds.map((r) => ({
        '@type': 'DataDownload',
        name: `Round ${r.data.round} (${r.data.rulesYear} rules)`,
        encodingFormat: 'application/json',
        contentUrl: `${SITE}/data/ai-bench/${r.file}`,
      })),
    },
  ],
};

/* ---------- formatting ---------- */

const n = (x: number) => x.toLocaleString('en-CA');
const money = (x: number) => `$${n(Math.round(x))}`;
const pct = (share: number) => Math.round(share * 100);
const missText = (m: number) => (Number.isFinite(m) ? money(m) : 'n/a (refusals)');
const longDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const listLabels = (xs: readonly RankedScore[]) => {
  const labels = xs.map((x) => x.label);
  return labels.length <= 1 ? labels.join('') : `${labels.slice(0, -1).join(', ')} and ${last(labels)}`;
};
const LINK = 'font-semibold text-ink underline decoration-ink-4 underline-offset-4 hover:decoration-ink';
const EYEBROW = 'mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute';
const H2 = 'mb-5 font-display text-2xl font-semibold leading-snug text-ink md:text-[2rem]';

function answerSentence(r: Round, ranked: RankedScore[]): string {
  const head = `In round ${r.round} (${r.rulesYear} rules)`;
  if (!ranked.length) return `${head}, no assistant has been scored yet.`;
  const lead = first(ranked);
  const tops = ranked.filter((s) => s.rank === 1);
  const top =
    tops.length === 1
      ? `the closest entry, ${lead.label}, was within $${WITHIN_TIGHT} of the answer key on ${lead.within10.count} of ${lead.total} questions`
      : `${listLabels(tops)} shared first place, each within $${WITHIN_TIGHT} of the answer key on ${lead.within10.count} of ${lead.total} questions`;
  const worst = last(ranked);
  if (worst.rank === 1) return `${head}, ${top}.`;
  const bottoms = ranked.filter((s) => s.rank === worst.rank);
  const tail = Number.isFinite(worst.medianMiss) && bottoms.length === 1 ? `, with a median miss of ${money(worst.medianMiss)}` : '';
  const who = bottoms.length === 1 ? `The furthest, ${worst.label}, was` : `The furthest, ${listLabels(bottoms)}, were each`;
  return `${head}, ${top}. ${who} within $${WITHIN_TIGHT} on ${worst.within10.count} of ${worst.total}${tail}.`;
}

/* ---------- pieces ---------- */

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-12 md:py-16">
      <p className={EYEBROW}>{eyebrow}</p>
      <h2 className={H2}>{title}</h2>
      {children}
    </section>
  );
}

function Swatch({ mode }: { mode: 'strong' | 'default' }) {
  return <span aria-hidden="true" className={`inline-block h-3 w-6 align-middle ${mode === 'strong' ? 'bg-ink' : 'border-2 border-ink bg-white'}`} />;
}

const GRID = 'grid grid-cols-[7.5rem_1fr_3rem] items-center gap-3 sm:grid-cols-[13rem_1fr_6.5rem]';

function Within10Chart({ ranked }: { ranked: RankedScore[] }) {
  return (
    <figure className="mt-8 rounded-2xl border border-line bg-white p-5">
      <figcaption className="mb-3 text-sm leading-6 text-ink-2">
        <strong className="text-ink">Share of questions answered within ${WITHIN_TIGHT} of the key</strong>, one row per assistant and mode, closest first.
      </figcaption>
      <p className="mb-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-mute">
        <span><Swatch mode="strong" /> strongest mode</span>
        <span><Swatch mode="default" /> default mode</span>
      </p>
      <div className="space-y-3">
        {ranked.map((s, i) => (
          <div key={`${s.label}-${s.entry.model}-${i}`} className={`${GRID} text-sm`}>
            <span className="leading-5 text-ink">{s.label}</span>
            <span className="relative h-6 border-l border-ink-4">
              {s.within10.count > 0 ? (
                <span
                  className={`absolute inset-y-0 left-0 ${s.entry.mode === 'strong' ? 'bg-ink' : 'border-2 border-ink bg-white'}`}
                  style={{ width: `${s.within10.share * 100}%` }}
                />
              ) : null}
            </span>
            <span className="text-right tabular-nums text-ink">
              {pct(s.within10.share)}%<span className="hidden text-mute sm:inline"> ({s.within10.count}/{s.total})</span>
            </span>
          </div>
        ))}
      </div>
      <div className={`${GRID} mt-2 text-[11px] text-mute`} aria-hidden="true">
        <span />
        <span className="relative h-4 border-t border-ink-4">
          {[0, 25, 50, 75, 100].map((t) => (
            <span
              key={t}
              className={`absolute top-1 tabular-nums ${t === 0 ? '' : t === 100 ? '-translate-x-full' : '-translate-x-1/2'}`}
              style={{ left: `${t}%` }}
            >
              {t}%
            </span>
          ))}
        </span>
        <span />
      </div>
      <details className="mt-6 text-sm">
        <summary className="cursor-pointer font-semibold text-ink">Table view of this chart</summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-line text-left text-[11px] uppercase tracking-[0.1em] text-mute">
                <th scope="col" className="py-2 pr-4 font-semibold">Rank</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Assistant and mode</th>
                <th scope="col" className="py-2 pr-4 text-right font-semibold">Within ${WITHIN_TIGHT}</th>
                <th scope="col" className="py-2 text-right font-semibold">Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-2">
              {ranked.map((s, i) => (
                <tr key={`${s.label}-${s.entry.model}-${i}`}>
                  <td className="py-2 pr-4">{s.rank}</td>
                  <th scope="row" className="py-2 pr-4 text-left font-normal text-ink">{s.label}</th>
                  <td className="py-2 pr-4 text-right">{s.within10.count} of {s.total}</td>
                  <td className="py-2 text-right">{pct(s.within10.share)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

function ScoresTable({ ranked }: { ranked: RankedScore[] }) {
  const th = 'px-3 py-2.5 font-semibold';
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full border-collapse text-sm tabular-nums">
        <thead>
          <tr className="border-b border-line bg-pearl-soft text-left text-[11px] uppercase tracking-[0.1em] text-mute">
            <th scope="col" className={th}>Rank</th>
            <th scope="col" className={th}>Entry</th>
            <th scope="col" className={`${th} text-right`}>Within ${WITHIN_TIGHT}</th>
            <th scope="col" className={`${th} text-right`}>Within ${WITHIN_LOOSE}</th>
            <th scope="col" className={`${th} text-right`}>Median miss</th>
            <th scope="col" className={`${th} text-right`}>Worst miss</th>
            <th scope="col" className={`${th} text-right`}>Runs agree</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line text-ink-2">
          {ranked.map((s, i) => (
            <tr key={`${s.label}-${s.entry.model}-${i}`} className="align-top">
              <td className="px-3 py-2.5">{s.rank}</td>
              <th scope="row" className="px-3 py-2.5 text-left font-normal">
                <span className="text-ink">{s.label}</span>
                <span className="block text-xs text-mute">{s.entry.model} · {s.entry.access} · {s.entry.testedOn}</span>
              </th>
              <td className="px-3 py-2.5 text-right">{s.within10.count}/{s.total} ({pct(s.within10.share)}%)</td>
              <td className="px-3 py-2.5 text-right">{s.within100.count}/{s.total} ({pct(s.within100.share)}%)</td>
              <td className="px-3 py-2.5 text-right">{missText(s.medianMiss)}</td>
              <td className="px-3 py-2.5 text-right">
                {s.worstMiss ? (
                  <>
                    {money(s.worstMiss.miss)}
                    <span className="block text-xs text-mute">{s.worstMiss.question.province}, {money(s.worstMiss.question.annualSalary)}</span>
                  </>
                ) : 'none'}
              </td>
              <td className="px-3 py-2.5 text-right">{s.agreement.count}/{s.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Refusals({ ranked }: { ranked: RankedScore[] }) {
  const withRefusals = ranked.filter((s) => s.refusals.length > 0);
  if (!withRefusals.length) return null;
  return (
    <div className="mt-6 max-w-2xl text-[15px] leading-7 text-ink-2">
      <h3 className="mb-2 font-display text-xl font-semibold text-ink">No number given</h3>
      <p className="mb-2">These count as a miss of more than ${WITHIN_LOOSE}, are left out of the worst miss, and count as an infinite miss in the median.</p>
      <ul className="list-disc space-y-1 pl-5 marker:text-ink-4">
        {withRefusals.map((s, i) => (
          <li key={`${s.label}-${i}`}>
            <strong className="text-ink">{s.label}</strong>: {s.refusals.map((q) => `question ${q.question.id} (${q.question.province}, ${money(q.question.annualSalary)})`).join('; ')}.
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- page ---------- */

export default function Page() {
  const r = latest.data;
  const ranked = latest.ranked;
  const runs = r.runsPerQuestion ?? RUNS_PER_QUESTION;
  const tested = r.entries.map((e) => e.testedOn).sort();
  const testedFrom = tested[0];
  const testedTo = tested[tested.length - 1];
  const provinces = [...new Set(r.questions.map((q) => q.province))].sort();
  const salaries = r.questions.map((q) => q.annualSalary);
  const rrsp = r.questions.filter((q) => q.kind === 'rrsp5').length;
  const spouse = r.questions.filter((q) => q.kind === 'spouse0').length;
  const perProvince = ranked.map((s) => new Map(provinceMedians(s).map((p) => [p.province, p.medianMiss] as const)));
  const changelog = rounds
    .flatMap((x) => x.data.notes.map((note) => ({ ...note, round: x.data.round })))
    .sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1));

  return (
    <div className="min-h-screen bg-pearl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader lang="en" />
      <main className="mx-auto max-w-4xl px-4" role="main">
        <article>
          <PageHero title="How close is an AI's take-home pay answer?" lead={answerSentence(r, ranked)} />

          {bench.isSample ? (
            <Callout className="mb-4 max-w-2xl px-5 py-4" title="Sample data">
              Every figure on this page is made up, so the layout can be checked before round 1 runs. No assistant has been scored yet.
            </Callout>
          ) : null}

          <p className="max-w-2xl text-[15px] leading-7 text-ink-2">
            <strong className="text-ink">CanPay Insights built the answer key and is not on this leaderboard.</strong>{' '}
            The key passed the engine audit against {n(r.answerKey.engineAudit.rows)} rows of CRA tables on {longDate(r.answerKey.engineAudit.passedOn)}.
          </p>
          <p className="mt-2 text-xs text-mute">
            Round {r.round} · {r.rulesYear} rules · published {longDate(r.publishedOn)}
            {testedFrom && testedTo ? ` · answers collected ${testedFrom === testedTo ? longDate(testedFrom) : `${longDate(testedFrom)} to ${longDate(testedTo)}`}` : ''}
          </p>

          <Within10Chart ranked={ranked} />

          <Section eyebrow="1 · Scores" title={`Round ${r.round} scores`}>
            <p className="mb-5 max-w-2xl text-[15px] leading-7 text-ink-2">
              Median of {runs} runs per question. Runs agree when they are within ${AGREEMENT_SPREAD} of each other.
            </p>
            <ScoresTable ranked={ranked} />
            <Refusals ranked={ranked} />
            {earlier.length ? (
              <details className="mt-8">
                <summary className="cursor-pointer font-semibold text-ink">Earlier rounds</summary>
                {earlier.map((x) => (
                  <div key={x.file} className="mt-5">
                    <h3 className="mb-3 font-display text-xl font-semibold text-ink">Round {x.data.round} ({x.data.rulesYear} rules), published {longDate(x.data.publishedOn)}</h3>
                    <ScoresTable ranked={x.ranked} />
                  </div>
                ))}
              </details>
            ) : null}
          </Section>

          <Section eyebrow="2 · Where they go wrong" title="Systematic misses">
            {r.systematicMisses.length ? (
              <ul className="max-w-2xl space-y-4 text-[15px] leading-7 text-ink-2">
                {r.systematicMisses.map((m) => (
                  <li key={m.title}>
                    <strong className="text-ink">{m.title}.</strong> {m.detail}{' '}
                    <a href={m.source.url} target="_blank" rel="noopener noreferrer" className={LINK}>{m.source.label}</a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="max-w-2xl text-[15px] leading-7 text-ink-2">No systematic miss recorded for this round.</p>
            )}
          </Section>

          <Section eyebrow="3 · By province" title="Median miss by province">
            <div className="overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-line bg-pearl-soft text-left text-[11px] uppercase tracking-[0.1em] text-mute">
                    <th scope="col" className="px-3 py-2.5 font-semibold">Province or territory</th>
                    {ranked.map((s, i) => (
                      <th key={`${s.label}-${i}`} scope="col" className="px-3 py-2.5 text-right font-semibold normal-case tracking-normal">{s.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink-2">
                  {provinces.map((p) => (
                    <tr key={p}>
                      <th scope="row" className="px-3 py-2 text-left font-normal text-ink">{p}</th>
                      {perProvince.map((m, i) => {
                        const v = m.get(p);
                        return <td key={i} className="px-3 py-2 text-right">{v === undefined ? '' : missText(v)}</td>;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section eyebrow="4 · Method" title="How it was run">
            <ul className="max-w-2xl list-disc space-y-2 pl-5 text-[15px] leading-7 text-ink-2 marker:text-ink-4">
              <li><strong className="text-ink">Questions:</strong> {r.questions.length}, across {provinces.length} provinces and territories, salaries {money(Math.min(...salaries))} to {money(Math.max(...salaries))}.</li>
              <li><strong className="text-ink">Variants:</strong> {rrsp} with a 5% payroll RRSP, {spouse} with a spouse who has no income.</li>
              <li><strong className="text-ink">Runs:</strong> {runs} per question per entry; the median is scored.</li>
              <li><strong className="text-ink">Answer key:</strong> {r.answerKey.source}, audited on {longDate(r.answerKey.engineAudit.passedOn)}.</li>
            </ul>
            <details className="mt-6 max-w-2xl text-[15px] leading-7 text-ink-2">
              <summary className="cursor-pointer font-semibold text-ink">The prompt, verbatim</summary>
              <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-line bg-white p-5 font-mono text-sm leading-6 text-ink-2">{r.prompt}</pre>
            </details>
            <details className="mt-4 max-w-2xl text-[15px] leading-7 text-ink-2">
              <summary className="cursor-pointer font-semibold text-ink">Key, modes and scoring</summary>
              <div className="mt-3 space-y-3">
                <p>
                  The key comes from the CanPay Insights engine. Before each round the engine is checked against the CRA payroll deduction
                  tables for that year ({n(r.answerKey.engineAudit.rows)} rows), and the date it passed is shown above. If the key is shown
                  to be wrong, we correct it, re-score every entry and add a dated note below.
                </p>
                <p>
                  Default mode is what the assistant gives with no setting changed. Strongest mode is its top reasoning setting on the
                  test date. Web search is off unless the entry says &ldquo;with web&rdquo;. Each row names the model ID, how it was
                  accessed and the date, because an API or a command line tool is not the same as the consumer app.
                </p>
                <p>
                  The prompt asks for one whole-dollar annual take-home figure and does not allow a refusal. A run with no number counts
                  as a refusal. A question with no number in any run counts as a miss of more than ${WITHIN_LOOSE}. There is no
                  composite score: each figure is shown with its threshold.
                </p>
              </div>
            </details>
          </Section>

          <Section eyebrow="5 · Downloads" title="The questions, the key and every answer">
            <ul className="max-w-2xl space-y-2 text-[15px] leading-7 text-ink-2">
              {rounds.map((x) => (
                <li key={x.file}>
                  <a href={`/data/ai-bench/${x.file}`} download className={LINK}>{x.file}</a>{' '}
                  : round {x.data.round}, {x.data.rulesYear} rules, {x.data.questions.length} questions, {x.data.entries.length} entries.
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-ink-2">
              Free to reuse with credit to CanPay Insights (
              <a href={LICENCE} target="_blank" rel="noopener noreferrer" className={LINK}>CC BY 4.0</a>
              ). Re-score it, or show us the key is wrong.
            </p>
          </Section>

          <Section eyebrow="6 · Changelog" title="Dated notes">
            {changelog.length ? (
              <ul className="max-w-2xl space-y-2 text-[15px] leading-7 text-ink-2">
                {changelog.map((c, i) => (
                  <li key={`${c.date}-${i}`}>
                    <strong className="text-ink tabular-nums">{c.date}</strong> · round {c.round}: {c.text}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="max-w-2xl text-[15px] leading-7 text-ink-2">No notes yet.</p>
            )}
          </Section>
        </article>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}

import type { ReactNode } from 'react';
import { ButtonLink } from '../site/ui';
import type { BoardRow } from '../../lib/usageRanking';

export type { BoardRow };

/**
 * One ranked board: kicker, headline with the top finding, one line on the
 * measure, the rows as a real ordered list, a small note on n and a call to
 * action. Pure component (no hooks). Ranks are shown as given, never recomputed.
 *
 * Highlight: rows whose key is in highlightKeys get the red bar, a pearl
 * background and a "You" tag; row #1 then turns dark grey so red stays the
 * one highlight. With no highlighted row, row #1 is red as before.
 */

const BAR_GREY = '#B9BCC6';
const BAR_DARK = '#535866';
const BAR_RED = '#C8161A';

export default function UsageBoard({
  id, kicker, headline, measure, rows, note, highlightKeys, cta, children,
}: {
  id: string;
  kicker: string;
  headline: string;
  measure: string;
  rows: BoardRow[];
  note: ReactNode;
  highlightKeys?: Set<string>;
  cta: { href: string; label: string };
  children?: ReactNode;
}) {
  const max = rows.reduce((m, r) => Math.max(m, r.value), 0);
  const titleId = `${id}-title`;
  const anyHighlight = highlightKeys ? rows.some((r) => highlightKeys.has(r.key)) : false;

  return (
    <section id={id} aria-labelledby={titleId} className="mt-6 scroll-mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{kicker}</p>
      <h2 id={titleId} className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">{headline}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-2">{measure}</p>

      <ol role="list" aria-labelledby={titleId} className="mt-5 list-none space-y-1 p-0">
        {rows.map((r, i) => {
          const pct = max > 0 ? Math.max(2, (r.value / max) * 100) : 0;
          const you = anyHighlight && !!highlightKeys?.has(r.key);
          const bar = you ? BAR_RED : i === 0 ? (anyHighlight ? BAR_DARK : BAR_RED) : BAR_GREY;
          return (
            <li key={r.key} className={`-mx-2 flex gap-3 rounded-lg px-2 py-1.5 ${you ? 'bg-pearl' : ''}`}>
              <span className="w-6 shrink-0 pt-px text-right text-sm tabular-nums text-mute">{r.rank}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 text-sm text-ink">
                    {r.label}
                    {you && (
                      <span className="ml-2 inline-flex items-center rounded-full border border-line bg-white px-1.5 py-px align-middle text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                        <span aria-hidden="true">You</span>
                        <span className="sr-only">, your selection</span>
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">{r.display}</span>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-[7px] w-full">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: bar }}
                  />
                </div>
                {r.sub && <p className="mt-1 text-xs tabular-nums text-mute">{r.sub}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      {children}

      <p className="mt-5 border-t border-line pt-3 text-xs leading-5 text-mute">{note}</p>

      <div className="mt-4">
        <ButtonLink href={cta.href} variant="secondary" className="w-full sm:w-auto">
          {cta.label}
        </ButtonLink>
      </div>
    </section>
  );
}

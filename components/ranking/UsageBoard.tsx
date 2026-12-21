import type { ReactNode } from 'react';
import { ButtonLink } from '../site/ui';
import CoinColumns, { type Tone } from './CoinColumns';
import type { BoardRow } from '../../lib/usageRanking';

export type { BoardRow };

/**
 * One ranked board: kicker, headline with the top finding, one line on the
 * measure, the rows as a real ordered list, a small note on n and a call to
 * action. Pure component (no hooks). Ranks are shown as given, never recomputed.
 *
 * The top rows are drawn as coin stacks (dot: as dots, one per that many visits)
 * and every row is listed as text below. visual replaces the stacks and sits
 * beside the list; listed drops the list when the visual brings its own.
 *
 * Highlight: a row whose key is in highlightKeys gets the red stack, a pearl
 * background and a "You" tag; row #1 then turns dark grey so red stays the one
 * highlight. With no highlighted row, row #1 is red.
 */

export default function UsageBoard({
  id, kicker, headline, measure, rows, note, highlightKeys, cta, visual, listed = false, dot,
}: {
  id: string;
  kicker: string;
  headline: string;
  measure: string;
  rows: BoardRow[];
  note: ReactNode;
  highlightKeys?: Set<string>;
  cta: { href: string; label: string };
  visual?: ReactNode;
  listed?: boolean;
  dot?: number;
}) {
  const max = rows.reduce((m, r) => Math.max(m, r.value), 0);
  const titleId = `${id}-title`;
  const anyHighlight = highlightKeys ? rows.some((r) => highlightKeys.has(r.key)) : false;

  const isYou = (r: BoardRow) => anyHighlight && !!highlightKeys?.has(r.key);
  const toneOf = (r: BoardRow, i: number): Tone => (isYou(r) ? 'red' : i === 0 ? (anyHighlight ? 'dark' : 'red') : 'grey');
  const youTag = (
    <span className="ml-2 inline-flex items-center rounded-full border border-line bg-white px-1.5 py-px align-middle text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
      <span aria-hidden="true">You</span>
      <span className="sr-only">, your selection</span>
    </span>
  );

  return (
    <section id={id} aria-labelledby={titleId} className="mt-6 scroll-mt-20 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{kicker}</p>
      <h2 id={titleId} className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">{headline}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-2">{measure}</p>

      <div className={visual && !listed ? 'mt-5 grid items-center gap-6 md:grid-cols-[1.15fr_1fr] md:gap-10' : 'mt-5'}>
      {visual}
      {!visual && <CoinColumns id={id} rows={rows} max={max} toneOf={toneOf} dot={dot} />}
      {!listed && (
      <ol role="list" aria-labelledby={titleId} className={`list-none p-0 ${visual ? '' : 'mt-6 border-t border-line pt-4 sm:columns-2 sm:gap-10'}`}>
        {rows.map((r) => {
          const you = isYou(r);
          return (
            <li key={r.key} className={`-mx-2 flex break-inside-avoid items-baseline gap-3 rounded-lg px-2 py-1 text-sm text-ink ${you ? 'bg-pearl font-semibold' : ''}`}>
              <span className="w-5 shrink-0 text-right tabular-nums text-mute">{r.rank}</span>
              <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3">
                <span>
                  {r.label}
                  {you && (!visual ? youTag : <span className="sr-only">, your selection</span>)}
                </span>
                {r.sub && <span className={!visual ? 'text-xs font-normal tabular-nums text-mute' : 'sr-only lg:not-sr-only lg:text-xs lg:font-normal lg:tabular-nums lg:text-mute'}>{r.sub}</span>}
              </div>
              <span className="shrink-0 font-semibold tabular-nums">{r.display}</span>
            </li>
          );
        })}
      </ol>
      )}
      </div>

      <p className="mt-5 border-t border-line pt-3 text-xs leading-5 text-mute">{note}</p>

      <div className="mt-4">
        <ButtonLink href={cta.href} variant="secondary" className="w-full sm:w-auto">
          {cta.label}
        </ButtonLink>
      </div>
    </section>
  );
}

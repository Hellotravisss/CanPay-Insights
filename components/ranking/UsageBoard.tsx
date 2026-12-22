import type { ReactNode } from 'react';
import { ButtonLink } from '../site/ui';
import CoinColumns, { DRAWN, type Tone } from './CoinColumns';
import type { BoardRow } from '../../lib/usageRanking';

export type { BoardRow };

/**
 * One ranked board: headline with the top finding, the picture, the rows as a
 * real ordered list and a call to action. Little text on purpose: the measure
 * and note of every board are under "How these were counted" at the end of the
 * page. Pure component (no hooks). Ranks are shown as given, never recomputed.
 *
 * The top rows are drawn as coin stacks (dot: as dots, one per that many visits)
 * and the rest are listed as text below. visual replaces the stacks and sits
 * beside the list; listed drops the list when the visual brings its own.
 *
 * Highlight: a row whose key is in highlightKeys gets the red stack and a
 * pearl background; row #1 then turns dark grey so red stays the one
 * highlight. With no highlighted row, row #1 is red.
 */

/** The list does not repeat what the stacks already print; screen readers still get every row. */
const drawnAt = (i: number) => (i < DRAWN.phone ? 'sr-only' : i < DRAWN.wide ? 'sm:sr-only' : '');

export default function UsageBoard({
  id, headline, rows, highlightKeys, cta, visual, listed = false, dot,
}: {
  id: string;
  headline: string;
  rows: BoardRow[];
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
  return (
    <section id={id} aria-labelledby={titleId} className="mt-6 scroll-mt-20 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h2 id={titleId} className="font-display text-2xl font-semibold leading-tight text-ink">{headline}</h2>

      <div className={visual && !listed ? 'mt-5 grid items-center gap-6 md:grid-cols-[1.15fr_1fr] md:gap-10' : 'mt-5'}>
      {visual}
      {!visual && <CoinColumns id={id} rows={rows} max={max} toneOf={toneOf} dot={dot} />}
      {!listed && (
      <ol role="list" aria-labelledby={titleId} className={visual ? 'list-none p-0' : rows.length <= DRAWN.phone ? 'sr-only' : `relative mt-6 list-none border-t border-line p-0 pt-4 sm:columns-2 sm:gap-10 ${drawnAt(rows.length - 1)}`}>
        {rows.map((r, i) => {
          const you = isYou(r);
          return (
            <li key={r.key} className={`-mx-2 flex break-inside-avoid items-baseline gap-3 rounded-lg px-2 py-1 text-sm text-ink ${you ? 'bg-pearl font-semibold' : ''} ${visual ? '' : drawnAt(i)}`}>
              <span className="w-5 shrink-0 text-right tabular-nums text-mute">{r.rank}</span>
              <span className="min-w-0 flex-1">
                {r.label}
                {you && <span className="sr-only">, your selection</span>}
              </span>
              {r.sub && <span className="sr-only">{r.sub}</span>}
              <span className="shrink-0 font-semibold tabular-nums">{r.display}</span>
            </li>
          );
        })}
      </ol>
      )}
      </div>

      <div className="mt-6">
        <ButtonLink href={cta.href} variant="secondary" className="w-full sm:w-auto">
          {cta.label}
        </ButtonLink>
      </div>
    </section>
  );
}

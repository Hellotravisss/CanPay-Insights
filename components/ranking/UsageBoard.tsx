import type { ReactNode } from 'react';
import { ButtonLink } from '../site/ui';
import IsoColumns, { type Tone } from './IsoColumns';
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
 *
 * visual replaces the bars: the rows become a plain list beside it, or are
 * left out when the visual brings its own text list (listed).
 *
 * iso draws the top rows as isometric columns, same colour rule as the bars, and
 * lists every row as text below.
 */

const BAR: Record<Tone, string> = { grey: '#B9BCC6', dark: '#535866', red: '#C8161A' };

export default function UsageBoard({
  id, kicker, headline, measure, rows, note, highlightKeys, cta, visual, listed = false, iso = false,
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
  iso?: boolean;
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
      {iso && <IsoColumns id={id} rows={rows} max={max} toneOf={toneOf} />}
      {!listed && (
      <ol role="list" aria-labelledby={titleId} className={`list-none p-0 ${iso ? 'mt-6 border-t border-line pt-4 sm:columns-2 sm:gap-10' : visual ? '' : 'space-y-1'}`}>
        {rows.map((r, i) => {
          const pct = max > 0 ? Math.max(2, (r.value / max) * 100) : 0;
          const you = isYou(r);
          if (visual || iso) {
            return (
              <li key={r.key} className={`-mx-2 flex break-inside-avoid items-baseline gap-3 rounded-lg px-2 py-1 text-sm text-ink ${you ? 'bg-pearl font-semibold' : ''}`}>
                <span className="w-5 shrink-0 text-right tabular-nums text-mute">{r.rank}</span>
                <span className="min-w-0 flex-1">
                  {r.label}
                  {you && (iso ? youTag : <span className="sr-only">, your selection</span>)}
                </span>
                {r.sub && <span className={iso ? 'text-xs font-normal tabular-nums text-mute' : 'sr-only lg:not-sr-only lg:text-xs lg:font-normal lg:tabular-nums lg:text-mute'}>{r.sub}</span>}
                <span className="shrink-0 font-semibold tabular-nums">{r.display}</span>
              </li>
            );
          }
          return (
            <li key={r.key} className={`-mx-2 flex gap-3 rounded-lg px-2 py-1.5 ${you ? 'bg-pearl' : ''}`}>
              <span className="w-6 shrink-0 pt-px text-right text-sm tabular-nums text-mute">{r.rank}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 text-sm text-ink">
                    {r.label}
                    {you && youTag}
                  </span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">{r.display}</span>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-[7px] w-full">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: BAR[toneOf(r, i)] }}
                  />
                </div>
                {r.sub && <p className="mt-1 text-xs tabular-nums text-mute">{r.sub}</p>}
              </div>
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

import type { ReactNode } from 'react';

/**
 * One ranked board: kicker, headline with the top finding, one line on the
 * measure, the rows as a real ordered list, and a small note on n.
 * Server component. Ranks are shown as given, never recomputed.
 */

export type BoardRow = {
  key: string;
  rank: number;
  label: string;
  value: number;
  display: string;
  sub?: string;
};

const BAR_GREY = '#B9BCC6';
const BAR_RED = '#C8161A';

export default function UsageBoard({
  id, kicker, headline, measure, rows, note, children,
}: {
  id: string;
  kicker: string;
  headline: string;
  measure: string;
  rows: BoardRow[];
  note: ReactNode;
  children?: ReactNode;
}) {
  const max = rows.reduce((m, r) => Math.max(m, r.value), 0);
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="mt-6 scroll-mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{kicker}</p>
      <h2 id={titleId} className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">{headline}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-2">{measure}</p>

      <ol role="list" aria-labelledby={titleId} className="mt-5 list-none space-y-4 p-0">
        {rows.map((r, i) => {
          const pct = max > 0 ? Math.max(2, (r.value / max) * 100) : 0;
          return (
            <li key={r.key} className="flex gap-3">
              <span className="w-6 shrink-0 pt-px text-right text-sm tabular-nums text-mute">{r.rank}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 text-sm text-ink">{r.label}</span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">{r.display}</span>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-[7px] w-full">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: i === 0 ? BAR_RED : BAR_GREY }}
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
    </section>
  );
}

import type { CSSProperties } from 'react';
import type { BoardRow } from '../../lib/usageRanking';

/**
 * The top rows of a board as isometric glass columns, drawn live so the red
 * column is the reader's own. Isometric is orthographic: every column stands on
 * one baseline and equal values have equal heights anywhere in the row. Height
 * is value / max from zero, with no minimum.
 *
 * Hidden from screen readers: UsageBoard lists every row as text below. The rise
 * is .pm-lift in globals.css; with reduced motion the columns are simply there.
 */

export type Tone = 'red' | 'dark' | 'grey';

/** each face from its lit edge to its far edge */
const TONES: Record<Tone, Record<'left' | 'right' | 'top', [string, string]>> = {
  red: { left: ['#D8393B', '#C8161A'], right: ['#A90F14', '#8E0A0F'], top: ['#EE8A87', '#DC4E4D'] },
  dark: { left: ['#717684', '#535866'], right: ['#444854', '#343842'], top: ['#A6AAB6', '#858A98'] },
  grey: { left: ['#DADCE4', '#C3C6D0'], right: ['#B1B5C1', '#9FA3B1'], top: ['#F6F6FA', '#E4E6EC'] },
};

const SIZES = [
  { key: 'narrow', count: 5, w: 42, full: 170, show: 'sm:hidden', gap: '-mx-1.5', value: 'text-sm', rank: 'text-lg', name: 'text-[11px] leading-[14px]' },
  { key: 'wide', count: 8, w: 68, full: 260, show: 'hidden sm:block', gap: 'gap-x-1', value: 'text-base lg:text-lg', rank: 'text-2xl', name: 'text-[11px] leading-[14px] lg:text-[13px] lg:leading-[17px]' },
] as const;

const FLOOR = 28; // reflection under the baseline
const r1 = (v: number) => Math.round(v * 10) / 10;
const poly = (...p: [number, number][]) => p.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' ');

/** gradients shared by one chart's columns */
function Paints({ id }: { id: string }) {
  return (
    <svg width="0" height="0" className="absolute">
      <defs>
        {(Object.keys(TONES) as Tone[]).flatMap((t) => (['left', 'right', 'top'] as const).map((face) => (
          <linearGradient key={t + face} id={`${id}-${t}-${face}`} x1="0" y1="0" x2={face === 'top' ? 1 : 0} y2="1">
            <stop offset="0" stopColor={TONES[t][face][0]} /><stop offset="1" stopColor={TONES[t][face][1]} />
          </linearGradient>
        )))}
        {(Object.keys(TONES) as Tone[]).map((t) => (
          <linearGradient key={t} id={`${id}-${t}-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={TONES[t].left[1]} stopOpacity="0.38" /><stop offset="1" stopColor={TONES[t].left[1]} stopOpacity="0" />
          </linearGradient>
        ))}
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0.06" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Column({ h, w, tone, paint, clip }: { h: number; w: number; tone: Tone; paint: string; clip: string }) {
  const m = w / 2, q = m * Math.tan(Math.PI / 6); // q: half the height of the top rhombus
  const base = h + 2 * q; // the front bottom corner
  const fill = (part: string) => `url(#${paint}-${tone}-${part})`;
  const streak = (a: number, b: number) => poly([m * a, q + q * a], [m * b, q + q * b], [m * b, q + q * b + h], [m * a, q + q * a + h]);
  return (
    <svg width={w} height={r1(base + FLOOR)} viewBox={`0 0 ${w} ${r1(base + FLOOR)}`} className="mx-auto block">
      <clipPath id={clip}><polygon points={poly([0, 0], [w, 0], [w, base - q], [m, base], [0, base - q])} /></clipPath>
      <polygon className="pm-fade" points={poly([0, base - q], [m, base], [w, base - q], [w, base - q + FLOOR], [m, base + FLOOR], [0, base - q + FLOOR])} fill={fill('floor')} />
      <g clipPath={`url(#${clip})`}>
        <g className="pm-lift" style={{ '--h': `${r1(base)}px` } as CSSProperties}>
          <polygon points={poly([0, q], [m, 2 * q], [m, base], [0, base - q])} fill={fill('left')} />
          <polygon points={poly([w, q], [m, 2 * q], [m, base], [w, base - q])} fill={fill('right')} />
          <polygon points={streak(0.14, 0.36)} fill={`url(#${paint}-shine)`} />
          <polygon points={streak(0.44, 0.5)} fill={`url(#${paint}-shine)`} />
          <polygon points={poly([m, 0], [w, q], [m, 2 * q], [0, q])} fill={fill('top')} />
          <path d={`M0 ${r1(q)}L${m} ${r1(2 * q)}L${w} ${r1(q)}M${m} ${r1(2 * q)}V${r1(base)}`} fill="none" stroke="#fff" strokeOpacity="0.6" />
        </g>
      </g>
    </svg>
  );
}

export default function IsoColumns({ id, rows, max, toneOf }: { id: string; rows: BoardRow[]; max: number; toneOf: (r: BoardRow, i: number) => Tone }) {
  return (
    <div aria-hidden="true">
      {SIZES.map((s) => {
        const top = rows.slice(0, s.count);
        const paint = `${id}-${s.key}`;
        const w = s.key === 'wide' && top.length <= 5 ? 88 : s.w; // few columns: wider ones
        return (
          <div key={s.key} className={`pc relative ${s.show}`}>
            <Paints id={paint} />
            <div className={`grid items-end ${s.gap}`} style={{ gridTemplateColumns: `repeat(${top.length}, minmax(0, 1fr))` }}>
              {top.map((r, i) => (
                <div key={r.key} className="text-center" style={{ '--i': i * 2 } as CSSProperties}>
                  <p className={`pm-fade mb-1.5 font-semibold tabular-nums text-ink ${s.value}`}>{r.display.replace(/ (per million|visits)$/, '')}</p>
                  <Column h={max > 0 ? (r.value / max) * s.full : 0} w={w} tone={toneOf(r, i)} paint={paint} clip={`${paint}-clip-${i}`} />
                </div>
              ))}
              {top.map((r) => (
                <p key={r.key} className={`self-start whitespace-pre-line text-center text-ink-2 ${s.name}`}>
                  <span className={`block font-display font-semibold leading-tight text-ink ${s.rank}`}>{r.rank}</span>
                  {r.label.replace(/, (?=[A-Z]{2}$)/, '\n')}
                </p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { formatHour, formatInt, formatPct, type DayRow, type HourRow, type ProvinceCode, type TakeHomeTable } from '../../lib/usageRanking';

/**
 * The two boards that are pictures: take-home pay as a tile map of Canada and
 * visit times as a 24-hour dial. Every drawing is aria-hidden; the numbers sit
 * next to it as a real list. One red mark per drawing, the rest grey.
 */

const RED = '#C8161A';

/** Column and row of each province on a 7 by 3 grid. */
const TILES: Record<ProvinceCode, [number, number]> = {
  YT: [1, 1], NT: [2, 1], NU: [3, 1], NL: [7, 1],
  BC: [1, 2], AB: [2, 2], SK: [3, 2], MB: [4, 2], ON: [5, 2], QC: [6, 2], PE: [7, 2],
  NB: [6, 3], NS: [7, 3],
};

const LIGHT = [232, 233, 239];
const DARK = [108, 113, 126];
/** 0 to 1 on a light to dark grey ramp. */
const grey = (k: number): string => `rgb(${LIGHT.map((c, i) => Math.round(c + (DARK[i] - c) * k)).join(' ')})`;

/** Rank of every province at its place on the map; darker keeps more. */
export function TakeHomeMap({ table, selected }: { table: TakeHomeTable; selected?: ProvinceCode }) {
  const nets = table.rows.map((r) => r.net);
  const lo = Math.min(...nets);
  const hi = Math.max(...nets);
  const red = selected ?? table.rows[0]?.code;
  return (
    <div aria-hidden="true" className="grid grid-cols-7 gap-1 sm:gap-1.5">
      {table.rows.map((r) => {
        const k = hi > lo ? (r.net - lo) / (hi - lo) : 0;
        const on = r.code === red;
        const [col, row] = TILES[r.code];
        return (
          <div
            key={r.code}
            className={`flex aspect-[3/4] flex-col items-center justify-center rounded-lg ${on || k > 0.9 ? 'text-white' : 'text-ink'}`}
            style={{ gridColumn: col, gridRow: row, backgroundColor: on ? RED : grey(k) }}
          >
            <span className="text-xs font-semibold leading-none">{r.code}</span>
            <span className="mt-1.5 font-display text-xl font-semibold leading-none sm:text-2xl">{r.rank}</span>
          </div>
        );
      })}
    </div>
  );
}

const C = 160;
const R0 = 60;
const R1 = 126;
const point = (r: number, turn: number): string => {
  const a = turn * 2 * Math.PI;
  return `${(C + r * Math.sin(a)).toFixed(2)} ${(C - r * Math.cos(a)).toFixed(2)}`;
};
/** One hour as a wedge from the inner ring out to r. */
const wedge = (hour: number, r: number): string => {
  const a = (hour + 0.07) / 24;
  const b = (hour + 0.93) / 24;
  return `M${point(R0, a)}L${point(r, a)}A${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${point(r, b)}L${point(R0, b)}A${R0} ${R0} 0 0 0 ${point(R0, a)}Z`;
};

/** Visits by start hour around a day, midnight at the top. Bar length is proportional to visits. */
export function HourDial({ hours, peakHour }: { hours: HourRow[]; peakHour: number }) {
  const max = hours.reduce((m, h) => Math.max(m, h.n), 0);
  const peak = hours.find((h) => h.hour === peakHour);
  if (!max || !peak) return null;
  const label = 'fill-mute text-[12.5px]';
  return (
    <div>
      <svg viewBox="0 0 320 320" aria-hidden="true" className="mx-auto block h-auto w-full max-w-[20rem]">
        <circle cx={C} cy={C} r={R1} fill="none" stroke="#E3E3EA" />
        {hours.map((h) => (
          <path
            key={h.hour}
            d={wedge(h.hour, R0 + (R1 - R0) * (h.n / max))}
            fill={h.hour === peakHour ? RED : '#A2A6B0'}
          />
        ))}
        <text x={C} y={22} textAnchor="middle" className={label}>{formatHour(0)}</text>
        <text x={C} y={307} textAnchor="middle" className={label}>{formatHour(12)}</text>
        <text transform={`translate(298 ${C}) rotate(90)`} textAnchor="middle" className={label}>{formatHour(6)}</text>
        <text transform={`translate(22 ${C}) rotate(-90)`} textAnchor="middle" className={label}>{formatHour(18)}</text>
        <text x={C} y={C + 4} textAnchor="middle" className="fill-ink font-display text-[27px] font-semibold">{formatHour(peakHour)}</text>
        <text x={C} y={C + 24} textAnchor="middle" className={label}>busiest hour</text>
      </svg>
      <ul className="sr-only">
        {hours.map((h) => (
          <li key={h.hour}>{formatHour(h.hour)}: {formatInt(h.n)} visits</li>
        ))}
      </ul>
    </div>
  );
}

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** Share of visits by day, Monday to Sunday, weekdays dark: single days are too close to call. The list is ranked for screen readers. */
export function WeekColumns({ days, labelledBy }: { days: DayRow[]; labelledBy: string }) {
  const max = days.reduce((m, d) => Math.max(m, d.share), 0);
  const byDay = WEEK.map((w) => days.find((d) => d.day === w)).filter((d): d is DayRow => !!d);
  return (
    <>
      <div aria-hidden="true" className="flex items-end gap-1.5 [--full:5.5rem] sm:gap-2.5 md:[--full:10rem]">
        {byDay.map((d) => {
          const top = d.day !== 'Saturday' && d.day !== 'Sunday';
          return (
            <div key={d.day} className={`flex-1 text-center text-xs tabular-nums ${top ? 'font-semibold text-ink' : 'text-mute'}`}>
              {formatPct(d.share)}
              <div className="my-1 rounded-t-md" style={{ height: `calc(var(--full) * ${max > 0 ? (d.share / max).toFixed(4) : 0})`, backgroundColor: top ? '#15171C' : '#C9CBD4' }} />
              {d.day.slice(0, 3)}
            </div>
          );
        })}
      </div>
      <ol aria-labelledby={labelledBy} className="sr-only">
        {days.map((d) => (
          <li key={d.day}>{d.day}: {formatPct(d.share)}, {formatInt(d.n)} visits</li>
        ))}
      </ol>
    </>
  );
}

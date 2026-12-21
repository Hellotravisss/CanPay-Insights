import type { CSSProperties, ReactNode } from 'react';
import type { BoardRow } from '../../lib/usageRanking';

/**
 * The top rows of a board as isometric stacks of 11-sided glass coins, drawn live
 * so the red stack is the reader's own. Isometric is orthographic: every stack
 * stands on one baseline and equal values have equal heights anywhere in the row.
 * Height is value / max from zero; one coin is a fixed amount (written under the
 * chart) and the top coin is thinner by the fraction left over.
 *
 * With `dot`, each stack is a clear tube holding one dot per `dot` visits, rounded.
 *
 * Hidden from screen readers: UsageBoard lists every row as text below. Motion is
 * .pm-lift and .pm-gather in globals.css; with reduced motion all is simply there.
 */

export type Tone = 'red' | 'dark' | 'grey';
type Ink = { light: string; mid: string; deep: string; tint: string };

const INKS: Record<Tone, Ink> = {
  red: { light: '#EE5A5B', mid: '#C8161A', deep: '#8E0A0F', tint: '#F8BDBA' },
  dark: { light: '#8A90A0', mid: '#535866', deep: '#2A2E38', tint: '#C6CAD4' },
  grey: { light: '#CBD0DC', mid: '#9EA6B8', deep: '#737B90', tint: '#E6E9F0' },
};

const SIZES = [
  { key: 'narrow', count: 5, w: 50, wFew: 50, full: 170, show: 'sm:hidden', gap: '', value: 'text-sm', rank: 'text-lg', name: 'text-[11px] leading-[14px]' },
  { key: 'wide', count: 8, w: 66, wFew: 96, full: 260, show: 'hidden sm:block', gap: 'gap-x-1', value: 'text-base lg:text-lg', rank: 'text-2xl', name: 'text-[11px] leading-[14px] lg:text-[13px] lg:leading-[17px]' },
] as const;

const SQUASH = Math.tan(Math.PI / 6); // a circle lying flat, seen isometrically
const SPACE = 0.4; // share of each coin's height that is air under it
const r1 = (v: number) => Math.round(v * 10) / 10;
type Pt = [number, number];
const pts = (p: Pt[]) => p.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' ');

/** the 11 corners on a unit circle, one flat side facing the reader; y grows down */
const CORNERS: Pt[] = Array.from({ length: 11 }, (_, i) => {
  const a = Math.PI / 2 + Math.PI / 11 + (2 * Math.PI * i) / 11;
  return [Math.cos(a), Math.sin(a)];
});
/** the visible sides, left to right: corner pairs whose outside faces the reader */
const SIDES = CORNERS.map((c, i) => [c, CORNERS[(i + 1) % 11]] as const)
  .filter(([a, b]) => a[1] + b[1] > 0.05)
  .sort((p, q) => p[0][0] + p[1][0] - q[0][0] - q[1][0]);
/** the footprint's front outline, left to right */
const FRONT: Pt[] = [[...SIDES[0]].sort((a, b) => a[0] - b[0])[0], ...SIDES.map((s) => [...s].sort((a, b) => a[0] - b[0])[1])];

const HALF: Pt[] = [[0, -1], [0.17, -0.66], [0.37, -0.77], [0.29, -0.3], [0.52, -0.53], [0.59, -0.39], [0.89, -0.46], [0.79, -0.14], [0.93, -0.03], [0.5, 0.33], [0.55, 0.5], [0.06, 0.42], [0.06, 0.92]];
const LEAF = [...HALF, ...HALF.slice(1).reverse().map(([x, y]): Pt => [-x, y])].map((p) => p.join(',')).join(' ');

/** side colours, left to right: dark rim, pale glint, clear front, body, dark rim */
const facets = (c: Ink): [string, number][] => [[c.deep, 0.75], [c.tint, 0.95], [c.light, 0.75], [c.mid, 0.8], [c.deep, 0.9]];

const flat = (m: number, y: number, k = 1): Pt[] => CORNERS.map(([x, yy]) => [m + m * x * k, y + m * SQUASH * yy * k]);

/** one coin: bottom face centred on y = 0, top face at y = -t */
function Coin({ m, t, c, face, fill }: { m: number; t: number; c: Ink; face?: boolean; fill: string }) {
  const tones = facets(c);
  const at = ([x, y]: Pt, up: number): Pt => [m + m * x, m * SQUASH * y - up];
  return (
    <>
      <polygon points={pts(flat(m, 0))} fill={c.light} fillOpacity="0.4" />
      {SIDES.map(([a, b], i) => {
        const [color, alpha] = tones[Math.min(tones.length - 1, Math.floor((i / SIDES.length) * tones.length))];
        return (
          <g key={i}>
            <polygon points={pts([at(a, t), at(b, t), at(b, 0), at(a, 0)])} fill={c.light} fillOpacity="0.55" />
            <polygon points={pts([at(a, t), at(b, t), at(b, 0), at(a, 0)])} fill={color} fillOpacity={alpha} />
          </g>
        );
      })}
      <polygon points={pts(flat(m, -t))} fill={fill} stroke={c.mid} strokeOpacity="0.7" strokeWidth="0.7" />
      <polyline points={pts(FRONT.map((p) => at([p[0] * 0.97, p[1] * 0.97], t)))} fill="none" stroke="#fff" strokeWidth="1.1" />
      {face && (
        <g transform={`translate(${r1(m)} ${r1(-t)}) scale(1 ${r1(SQUASH * 100) / 100})`}>
          <polygon points={pts(CORNERS.map(([x, y]): Pt => [x * m * 0.82, y * m * 0.82]))} fill={c.mid} fillOpacity="0.12" stroke={c.mid} strokeOpacity="0.65" />
          <polygon points={LEAF} transform={`scale(${r1(m * 0.58)})`} fill={c.mid} stroke="#fff" strokeWidth="0.04" />
        </g>
      )}
    </>
  );
}

type StackProps = { h: number; w: number; tone: Tone; paint: string; clip: string };

/** the frame both kinds share: soft shadow, then the stack */
function Frame({ h, w, paint, clip, children }: { h: number; w: number; paint: string; clip?: string; children: (m: number, base: number) => ReactNode }) {
  const m = w / 2, ry = m * SQUASH, base = h + ry + 2, H = base + ry + 12;
  return (
    <svg width={w} height={r1(H)} viewBox={`0 0 ${w} ${r1(H)}`} className="mx-auto block overflow-visible">
      {clip && <clipPath id={clip}><polygon points={pts([[-1, -2], [w + 1, -2], ...[...FRONT].reverse().map(([x, y]): Pt => [m + (m + 1) * x, base + ry * y + 1])])} /></clipPath>}
      <ellipse className="pm-fade" cx={m} cy={r1(base + 4)} rx={r1(m * 1.18)} ry={r1(ry * 1.2)} fill={`url(#${paint}-shadow)`} />
      {children(m, base)}
    </svg>
  );
}

function CoinStack({ h, w, tone, paint, clip, step }: StackProps & { step: number }) {
  const whole = Math.ceil(h / step - 1e-6) - 1; // full coins under the top one
  const rest = h - whole * step;
  return (
    <Frame h={h} w={w} paint={paint} clip={clip}>
      {(m, base) => (
        <g clipPath={`url(#${clip})`}>
          <g className="pm-lift" data-tone={tone} style={{ '--h': `${r1(base + m)}px` } as CSSProperties}>
            {Array.from({ length: whole }, (_, k) => (
              <use key={k} href={`#${paint}-${tone}`} y={r1(base - (k + SPACE) * step)} />
            ))}
            <g transform={`translate(0 ${r1(base - whole * step - rest * SPACE)})`}>
              <Coin m={m} t={rest * (1 - SPACE)} c={INKS[tone]} face fill={`url(#${paint}-${tone}-top)`} />
            </g>
          </g>
        </g>
      )}
    </Frame>
  );
}

/** four dots a row on the front half of the tube, middle ones first */
const SEATS = [-0.21, 0.21, -0.63, 0.63].map((x): Pt => [x, Math.sqrt(0.55 - x * x)]);
/** a fixed scatter per dot: the server and the browser must draw the same */
const spread = (k: number) => { const s = Math.sin(k * 12.9898) * 43758.5453; return s - Math.floor(s); };

function DotStack({ h, w, tone, paint, dots, row }: Omit<StackProps, 'clip'> & { dots: number; row: number }) {
  const c = INKS[tone];
  return (
    <Frame h={h} w={w} paint={paint}>
      {(m, base) => {
        const ry = m * SQUASH;
        const edge = (up: number) => pts(FRONT.map(([x, y]): Pt => [m + m * x, base + ry * y - up]));
        const radius = Math.min(row * 0.48, m * 0.2);
        return (
          <>
            <g className="pm-fade">
              <polygon points={pts([...FRONT.map(([x, y]): Pt => [m + m * x, base + ry * y]), ...[...FRONT].reverse().map(([x, y]): Pt => [m + m * x, base + ry * y - h])])} fill={c.tint} fillOpacity="0.32" />
              <polyline points={edge(0)} fill="none" stroke={c.mid} strokeOpacity="0.55" />
            </g>
            <g data-tone={tone} data-dots={dots}>
              {Array.from({ length: dots }, (_, k) => {
                const [x, y] = SEATS[k % 4], level = Math.floor(k / 4);
                return (
                  <circle key={k} className="pm-gather" cx={r1(m + m * x)} cy={r1(base + ry * y - (level + 0.5) * row)} r={r1(radius)} fill={`url(#${paint}-${tone}-dot)`}
                    style={{ '--dx': `${Math.round((spread(k + 1) - 0.5) * w * 2.4)}px`, '--dy': `${Math.round((spread(k + 101) - 0.7) * 130)}px`, '--lv': level } as CSSProperties} />
                );
              })}
            </g>
            <g className="pm-fade">
              {FRONT.map(([x, y], i) => <path key={i} d={`M${r1(m + m * x)} ${r1(base + ry * y)}v${r1(-h)}`} stroke={c.mid} strokeOpacity={i === 0 || i === FRONT.length - 1 ? 0.6 : 0.16} />)}
              <polygon points={pts(flat(m, base - h))} fill={c.tint} fillOpacity="0.55" stroke={c.mid} strokeOpacity="0.75" />
            </g>
          </>
        );
      }}
    </Frame>
  );
}

function Paints({ paint, m, step, tones }: { paint: string; m: number; step: number; tones: Tone[] }) {
  return (
    <svg width="0" height="0" className="absolute">
      <defs>
        <radialGradient id={`${paint}-shadow`}><stop offset="0" stopColor="#2D3242" stopOpacity="0.3" /><stop offset="1" stopColor="#2D3242" stopOpacity="0" /></radialGradient>
        {tones.map((t) => {
          const c = INKS[t];
          return (
            <g key={t}>
              <linearGradient id={`${paint}-${t}-top`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.4" stopColor={c.tint} stopOpacity="0.8" />
                <stop offset="0.62" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor={c.light} stopOpacity="0.75" />
              </linearGradient>
              <radialGradient id={`${paint}-${t}-dot`} cx="0.35" cy="0.3" r="0.8">
                <stop offset="0" stopColor="#fff" /><stop offset="0.35" stopColor={c.light} /><stop offset="1" stopColor={c.mid} />
              </radialGradient>
              <g id={`${paint}-${t}`}><Coin m={m} t={step * (1 - SPACE)} c={c} fill={c.tint} /></g>
            </g>
          );
        })}
      </defs>
    </svg>
  );
}

/** the smallest round amount that keeps the tallest stack at 26 coins or fewer */
export const coinUnit = (max: number) => [1, 2, 5, 10, 20, 50, 100].find((u) => max / u <= 26) ?? max / 26;

export default function CoinColumns({ id, rows, max, toneOf, dot }: {
  id: string; rows: BoardRow[]; max: number; toneOf: (r: BoardRow, i: number) => Tone; dot?: number;
}) {
  const unit = coinUnit(max);
  const measure = rows[0]?.display.endsWith('%') ? `percentage point${unit === 1 ? '' : 's'}` : 'visits per million';
  return (
    <div aria-hidden="true">
      {SIZES.map((s) => {
        const top = rows.slice(0, s.count);
        const paint = `${id}-${s.key}`;
        const w = top.length <= 5 ? s.wFew : s.w;
        const px = max > 0 ? s.full / max : 0; // height of 1
        return (
          <div key={s.key} className={`pc relative -mx-5 overflow-x-clip px-3.5 sm:-mx-6 sm:px-6 ${s.show}`}>
            <Paints paint={paint} m={w / 2} step={unit * px} tones={[...new Set(top.map(toneOf))]} />
            <div className={`grid items-end ${s.gap}`} style={{ gridTemplateColumns: `repeat(${top.length}, minmax(0, 1fr))` }}>
              {top.map((r, i) => {
                const stack = { h: r.value * px, w, tone: toneOf(r, i), paint };
                return (
                  <div key={r.key} className="text-center" style={{ '--i': i * 2 } as CSSProperties}>
                    <p className={`pm-fade mb-1.5 font-semibold tabular-nums text-ink ${s.value}`}>{r.display.replace(/ (per million|visits)$/, '')}</p>
                    {dot ? <DotStack {...stack} dots={Math.round(r.value / dot)} row={4 * dot * px} /> : <CoinStack {...stack} clip={`${paint}-clip-${i}`} step={unit * px} />}
                  </div>
                );
              })}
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
      <p className="mt-4 text-center text-xs text-mute">{dot ? `1 dot = ${dot} visits` : `1 coin = ${unit} ${measure}`}</p>
    </div>
  );
}

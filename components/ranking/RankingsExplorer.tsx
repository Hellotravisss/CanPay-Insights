'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import UsageBoard from './UsageBoard';
import {
  BRACKETS, CALCULATOR_SLUG, DEFAULT_BRACKET, PROVINCES,
  buildBoards, cityOptions, findCity, findingSentence, leadFinding, formatBracket, formatHour, formatInt, formatMoney, formatPct,
  isBracket, isProvinceCode, placeFindings, placeFor, provinceName, takeHomeBoard, takeHomeSentence,
  type BoardDef, type Bracket, type HourRow, type ProvinceCode, type TakeHomeTables, type Usage,
} from '../../lib/usageRanking';

/**
 * First card (picks, the answer, money line, other findings, share), in-page
 * nav and all boards. The first render uses only initialPlace so it matches
 * the server HTML; the URL query or the approximate location is applied after
 * mount. Place picks go in the address; the pay range never does, and it is
 * never sent, stored or shared.
 */

const MAIN_PATH = '/rankings/canada-2026';
const SITE = 'https://canpayinsights.ca';

const SELECT_CLASS =
  'mt-1 block w-full min-w-0 truncate rounded-xl border border-line bg-white px-1.5 py-2 text-base text-ink sm:text-sm';
const LABEL_CLASS = 'block text-xs font-semibold text-ink';
const BUTTON_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink-5';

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

function WhenExtra({ usage }: { usage: Usage }) {
  const b = usage.boards;
  const peak = b.hours.find((h) => h.hour === b.peakHour);
  return (
    <>
      <p className="mt-5 text-sm leading-6 text-ink-2">
        Visits most often started at {formatHour(b.peakHour)} local time
        {peak ? <>, with <span className="tabular-nums">{formatInt(peak.n)}</span> visits in that hour</> : null}.
      </p>
      {b.hours.length > 0 && <HourStrip hours={b.hours} peakHour={b.peakHour} />}
    </>
  );
}

export default function RankingsExplorer({
  usage, takeHome, initialPlace,
}: {
  usage: Usage;
  takeHome: TakeHomeTables;
  initialPlace?: { code: ProvinceCode; cityLabel?: string };
}) {
  const baseBoards = useMemo(() => buildBoards(usage), [usage]);
  const cities = useMemo(() => cityOptions(usage), [usage]);

  const [province, setProvince] = useState<ProvinceCode | ''>(initialPlace?.code ?? '');
  const [cityLabel, setCityLabel] = useState(initialPlace?.cityLabel ?? '');
  const [pay, setPay] = useState<Bracket | ''>('');
  const [fromGeo, setFromGeo] = useState(false);
  const [copied, setCopied] = useState(false);
  const touched = useRef(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasInitial = !!initialPlace;

  const bracket: Bracket = pay || DEFAULT_BRACKET;
  const table = takeHome[bracket];
  const boards = useMemo(() => [takeHomeBoard(table), ...baseBoards], [table, baseBoards]);

  const city = cities.find((c) => c.label === cityLabel);
  const visibleCities = province ? cities.filter((c) => c.code === province) : cities;
  const pName = province ? provinceName(province) : '';
  const place = province ? placeFor(province, city?.label) : undefined;
  const findings = useMemo(() => (place ? placeFindings(baseBoards, place) : []), [baseBoards, place]);
  const top = leadFinding(findings);
  const headline = place
    ? top ? findingSentence(top) : takeHomeSentence(table, place.code)
    : '';

  // Initial state: URL query first, else (main page only) approximate location, else nothing.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const qp = (sp.get('p') ?? '').toUpperCase();
    if (isProvinceCode(qp)) {
      setProvince(qp);
      const c = findCity(cities, qp, sp.get('c'));
      setCityLabel(c ? c.label : '');
      return;
    }
    if (hasInitial) return;

    const ctrl = new AbortController();
    fetch('/api/geo', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((g: unknown) => {
        if (touched.current || !g || typeof g !== 'object') return;
        const { country, region, city: geoCity } = g as Record<string, unknown>;
        if (country !== 'CA' || typeof region !== 'string') return;
        const code = region.toUpperCase();
        if (!isProvinceCode(code)) return;
        let tz = '';
        try {
          tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
        } catch {
          tz = '';
        }
        // Some providers place Albertans in Vancouver: trust the Alberta clock.
        if (code === 'BC' && tz === 'America/Edmonton') {
          setProvince('AB');
          setCityLabel('');
          setFromGeo(true);
          return;
        }
        setProvince(code);
        const c = typeof geoCity === 'string' ? findCity(cities, code, geoCity) : undefined;
        setCityLabel(c ? c.label : '');
        setFromGeo(true);
      })
      .catch(() => {
        /* no location: leave nothing selected */
      });
    return () => ctrl.abort();
  }, [cities, hasInitial]);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  function writeQuery(p: ProvinceCode | '', cLabel: string) {
    const url = new URL(window.location.href);
    const sp = url.searchParams;
    sp.delete('p');
    sp.delete('c');
    if (p) sp.set('p', p);
    const c = cities.find((o) => o.label === cLabel);
    if (c) sp.set('c', c.city);
    const qs = sp.toString();
    window.history.replaceState(window.history.state, '', `${MAIN_PATH}${qs ? `?${qs}` : ''}${url.hash}`);
  }

  function onProvince(v: string) {
    touched.current = true;
    setFromGeo(false);
    const p: ProvinceCode | '' = isProvinceCode(v) ? v : '';
    const keepCity = city && city.code === p ? city.label : '';
    setProvince(p);
    setCityLabel(keepCity);
    writeQuery(p, keepCity);
  }

  function onCity(v: string) {
    touched.current = true;
    setFromGeo(false);
    const c = cities.find((o) => o.label === v);
    if (c && isProvinceCode(c.code)) {
      setProvince(c.code);
      setCityLabel(c.label);
      writeQuery(c.code, c.label);
    } else {
      setCityLabel('');
      writeQuery(province, '');
    }
  }

  function onPay(v: string) {
    setPay(isBracket(v) ? v : '');
  }

  async function onShare() {
    if (!place) return;
    // Always the default salary, so a chosen pay range never ends up in a share.
    const title = top ? findingSentence(top) : takeHomeSentence(takeHome[DEFAULT_BRACKET], place.code);
    const url = `${SITE}${MAIN_PATH}/${place.slug}`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        return;
      } catch (e) {
        if ((e as { name?: string } | null)?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard refused: nothing to do */
    }
  }

  function highlightFor(def: BoardDef): Set<string> | undefined {
    if (def.scope === 'province') return province ? new Set([province]) : undefined;
    if (def.scope === 'city') return city ? new Set([city.label]) : undefined;
    return undefined;
  }

  const cta = province
    ? { href: `/${CALCULATOR_SLUG[province]}`, label: `Calculate your take-home pay in ${pName}` }
    : { href: '/', label: 'Calculate your take-home pay' };

  const salary = formatMoney(table.salary);
  const firstTake = table.rows[0];
  const myTake = province ? table.rows.find((r) => r.code === province) : undefined;
  const diff = myTake && firstTake ? firstTake.net - myTake.net : 0;

  const compare = (() => {
    if (!pay) return null;
    const local = province ? usage.incomeCompare.provinces.find((p) => p.code === province) : undefined;
    const group = local ?? usage.incomeCompare.all;
    const entry = group.above.find((a) => a.bracket === pay);
    if (!entry) return null;
    return { local, n: group.n, abovePct: entry.abovePct, top: pay === BRACKETS[BRACKETS.length - 1] };
  })();

  const shortFor = (id: string) => boards.find((d) => d.id === id)?.short ?? id;
  const rest = findings.filter((f) => f !== top);

  return (
    <>
      <section aria-labelledby="you-title" className="mt-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
        <h2 id="you-title" className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Where you rank</h2>

        <div className="mt-3 grid grid-cols-[1.2fr_1fr] gap-3">
          <div className="min-w-0">
            <label htmlFor="pick-province" className={LABEL_CLASS}>Province</label>
            <select id="pick-province" className={SELECT_CLASS} value={province} onChange={(e) => onProvince(e.target.value)}>
              <option value="">Choose</option>
              {PROVINCES.map((p) => (
                <option key={p.code} value={p.code}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="min-w-0">
            <label htmlFor="pick-city" className={LABEL_CLASS}>City</label>
            <select id="pick-city" className={SELECT_CLASS} value={cityLabel} onChange={(e) => onCity(e.target.value)}>
              <option value="">Any city</option>
              {visibleCities.map((c) => (
                <option key={c.label} value={c.label}>{province ? c.city : c.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 min-h-[7rem]">
          {place ? (
            <>
              <p className="font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">{headline}.</p>
              <p className="mt-2 text-sm tabular-nums text-mute">
                {top ? `${top.display} · ${top.note}` : 'Take-home pay after income tax, CPP or QPP, and EI.'}
              </p>
            </>
          ) : (
            <p className="font-display text-2xl font-semibold leading-tight text-ink-2 sm:text-3xl">Pick your province to see where it ranks.</p>
          )}
        </div>

        <div className="mt-4 border-t border-line pt-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <label htmlFor="pick-pay" className="text-sm font-semibold text-ink">Your yearly pay</label>
            <select
              id="pick-pay"
              className="rounded-xl border border-line bg-white px-2.5 py-1.5 text-base text-ink sm:text-sm"
              value={pay}
              onChange={(e) => onPay(e.target.value)}
            >
              <option value="">Choose a range</option>
              {BRACKETS.map((b) => (
                <option key={b} value={b}>{formatBracket(b)}</option>
              ))}
            </select>
          </div>
          <p className="mt-2 text-sm leading-6 text-ink-2">
            {myTake ? (
              <>
                {top && (
                  <>On {salary} in {pName} you keep <span className="font-semibold tabular-nums text-ink">{formatMoney(myTake.net)}</span> a year, #{myTake.rank} of {table.rows.length}.{' '}</>
                )}
                {myTake.rank === 1
                  ? 'No province or territory keeps more.'
                  : diff >= 1 && firstTake
                    ? `That is ${formatMoney(diff)} less than in ${firstTake.name}.`
                    : null}
              </>
            ) : firstTake ? (
              <>On {salary}, {firstTake.name} keeps the most: <span className="font-semibold tabular-nums text-ink">{formatMoney(firstTake.net)}</span> a year.</>
            ) : null}
          </p>
          {compare && (
            <p className="mt-2 text-sm leading-6 text-ink-2">
              {compare.top
                ? 'You are in the top range.'
                : compare.local
                  ? `Among visitors in ${compare.local.name} who typed their pay, ${formatPct(compare.abovePct)} typed more than you.`
                  : `Among all visitors who typed their pay, ${formatPct(compare.abovePct)} typed more than you.`}
              {' '}
              <span className="text-xs tabular-nums text-mute">
                {!compare.local && province ? `${pName} has fewer than 100 typed incomes, so this uses every province. ` : ''}
                Based on {formatInt(compare.n)} typed incomes.
              </span>
            </p>
          )}
        </div>

        {rest.length > 0 && (
          <ul role="list" className="mt-4 list-none divide-y divide-line border-t border-line p-0">
            {rest.map((f) => (
              <li key={f.id}>
                <a
                  href={`#${f.id}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2 text-sm no-underline"
                >
                  <span className="text-ink underline decoration-line underline-offset-4">{shortFor(f.id)}{place && f.who !== place.name ? `, ${place.code}` : ''}</span>
                  <span className="min-w-0 text-right font-semibold tabular-nums text-ink">#{f.rank} of {f.of} · {f.display}</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {place && (
          <div className="mt-4">
            <button type="button" onClick={onShare} className={`${BUTTON_CLASS} w-full sm:w-auto`}>
              {copied ? 'Link copied' : `Share ${place.name}`}
            </button>
            <span aria-live="polite" className="sr-only">{copied ? 'Link copied' : ''}</span>
          </div>
        )}

        <p className="mt-4 text-xs text-mute">
          Your pay range is not saved, sent or shared.
          {fromGeo ? ' Place picked from your approximate location.' : ''}
        </p>
      </section>

      <nav aria-label="Boards on this page" className="mt-6">
        <ul className="flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-sm">
          {boards.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-ink-2 underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">
                {s.nav}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {boards.map((s) => (
        <UsageBoard
          key={s.id}
          id={s.id}
          kicker={s.kicker}
          headline={s.headline}
          measure={s.measure}
          rows={s.rows}
          note={s.note}
          highlightKeys={highlightFor(s)}
          cta={cta}
        >
          {s.scope === 'days' ? <WhenExtra usage={usage} /> : null}
        </UsageBoard>
      ))}
    </>
  );
}

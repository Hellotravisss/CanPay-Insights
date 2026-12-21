'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { HourDial, TakeHomeMap, WeekColumns } from './RankingVisuals';
import UsageBoard from './UsageBoard';
import {
  BRACKETS, CALCULATOR_SLUG, DEFAULT_BRACKET, PROVINCES,
  buildBoards, cityOptions, findCity, findingParts, findingSentence, leadFinding, formatBracket, formatHour, formatInt, formatMoney, formatPct,
  isBracket, isProvinceCode, placeFindings, placeFor, provinceName, takeHomeBoard, takeHomeParts, takeHomeSentence,
  type BoardDef, type Bracket, type ProvinceCode, type TakeHomeTables, type Usage,
} from '../../lib/usageRanking';

/** boards drawn as isometric columns; the other ranked boards keep the bars */
const ISO_BOARDS = new Set(['overtime']);

/**
 * First screen (title, picks, the rank as one very large red figure, money
 * line), the other ranks, in-page nav and all boards. The first render uses only initialPlace so it matches
 * the server HTML; the URL query or the approximate location is applied after
 * mount. Place picks go in the address; the pay range never does, and it is
 * never sent, stored or shared.
 */

const MAIN_PATH = '/rankings/canada-2026';
const SITE = 'https://canpayinsights.ca';

const SELECT_CLASS =
  'mt-1 block h-11 w-full min-w-0 truncate rounded-xl border border-ink-5 bg-white px-2 text-base text-ink';
const LABEL_CLASS = 'block text-xs font-semibold text-ink';
const BUTTON_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink-5';

function WhenVisual({ usage }: { usage: Usage }) {
  const b = usage.boards;
  const peak = b.hours.find((h) => h.hour === b.peakHour);
  return (
    <>
      <p className="-mt-2 text-sm leading-6 text-ink-2">
        Visits most often started at {formatHour(b.peakHour)} local time
        {peak ? <>, with <span className="tabular-nums">{formatInt(peak.n)}</span> visits in that hour</> : null}.
      </p>
      <div className="mt-4 grid items-center gap-7 md:grid-cols-2 md:gap-10">
        <HourDial hours={b.hours} peakHour={b.peakHour} />
        <div><WeekColumns days={b.days} labelledBy="when-title" /></div>
      </div>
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
  // Nothing picked yet: the province that keeps the most stands in.
  const shown = top ? findingParts(top) : takeHomeParts(table, place?.code ?? table.rows[0].code);
  // A place page keeps its own title until another place is picked.
  const own = initialPlace && place && place.code === initialPlace.code && place.cityLabel === initialPlace.cityLabel;
  const title = own ? `${place.name}: how pay stacks up in 2026` : 'How your pay stacks up in 2026';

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
      <div className="grid gap-x-12 pt-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:grid-rows-[auto_auto_auto_1fr] md:pt-12">
        <h1 className="font-display text-[1.75rem] font-semibold leading-[1.06] tracking-[-0.01em] text-ink [text-wrap:balance] md:text-[2.5rem] lg:text-[3.25rem]">{title}</h1>

        <div className="mt-3 grid grid-cols-[1.25fr_1fr] gap-3 md:mt-7">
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

        <section
          aria-labelledby="you-title"
          className="mt-3.5 flex flex-col justify-center rounded-2xl border border-line bg-white px-4 pb-4 pt-3 text-center md:col-start-2 md:row-span-4 md:row-start-1 md:mt-0 md:self-start md:px-8 md:py-8"
        >
          <h2 id="you-title" className="sr-only">Where you rank</h2>
          {shown && (
            <div aria-live="polite" aria-atomic="true">
              <div key={`${shown.who} ${shown.rank} ${shown.caption}`} className="pay-figure pm-swap">
                <p className="text-[15px] font-semibold text-ink md:text-xl">{shown.who} ranks</p>
                <p className="font-display text-[12rem] font-semibold leading-[10.25rem] tracking-[-0.05em] text-[#C8161A] md:text-[17rem] md:leading-[14.5rem] lg:text-[22rem] lg:leading-[19rem]">{shown.rank}</p>
                <p className="text-[15px] font-semibold text-ink md:text-xl">{shown.caption}</p>
              </div>
              <p className="mt-2.5 border-t border-line pt-2.5 text-base leading-6 text-ink-2 [text-wrap:balance] md:mt-6 md:pt-5 md:text-lg">
                {top ? '' : place ? 'You keep ' : 'You would keep '}
                <span className="font-semibold tabular-nums text-ink">{shown.figure}</span> {shown.rest}.
              </p>
            </div>
          )}
          {place ? (
            <div className="mt-3 md:mt-5">
              <button type="button" onClick={onShare} className={`${BUTTON_CLASS} w-full sm:w-auto`}>
                {copied ? 'Link copied' : `Share ${place.name}`}
              </button>
              <span aria-live="polite" className="sr-only">{copied ? 'Link copied' : ''}</span>
            </div>
          ) : (
            <p className="mt-3 text-sm text-mute">Pick your province to see where it ranks.</p>
          )}
        </section>

        <div className="mt-4">
          <div className="flex items-center gap-3">
            <label htmlFor="pick-pay" className="shrink-0 text-sm font-semibold text-ink">Your yearly pay</label>
            <select
              id="pick-pay"
              className="h-11 min-w-0 flex-1 rounded-xl border border-ink-5 bg-white px-2 text-base text-ink"
              value={pay}
              onChange={(e) => onPay(e.target.value)}
            >
              <option value="">Choose a range</option>
              {BRACKETS.map((b) => (
                <option key={b} value={b}>{formatBracket(b)}</option>
              ))}
            </select>
          </div>
          {myTake && (
            <p className="mt-2 text-sm leading-6 text-ink-2">
              {top && (
                <>On {salary} in {pName} you keep <span className="font-semibold tabular-nums text-ink">{formatMoney(myTake.net)}</span> a year, #{myTake.rank} of {table.rows.length}.{' '}</>
              )}
              {myTake.rank === 1
                ? 'No province or territory keeps more.'
                : diff >= 1 && firstTake
                  ? top
                    ? `That is ${formatMoney(diff)} less than in ${firstTake.name}.`
                    : `On ${salary}, ${pName} keeps ${formatMoney(diff)} less than ${firstTake.name}.`
                  : null}
            </p>
          )}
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
          <p className="mt-2 text-xs text-mute">
            Your pay range is not saved, sent or shared.
            {fromGeo ? ' Place picked from your approximate location.' : ''}
          </p>
        </div>

        <p className="mt-4 text-sm leading-6 text-mute">
          {formatInt(usage.visits)} visits to our pay calculator, sorted by province and city. These are calculator visitors, not all Canadians.{' '}
          <a href="#method" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">How we counted</a>
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
      {rest.length > 0 && (
        <ul role="list" aria-label="Other ranks" className="mt-8 list-none divide-y divide-line border-y border-line p-0">
          {rest.map((f) => (
            <li key={f.id}>
              <a
                href={`#${f.id}`}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2.5 text-sm no-underline"
              >
                <span className="text-ink underline decoration-line underline-offset-4">{shortFor(f.id)}{place && f.who !== place.name ? `, ${place.code}` : ''}</span>
                <span className="min-w-0 text-right font-semibold tabular-nums text-ink">#{f.rank} of {f.of} · {f.display}</span>
              </a>
            </li>
          ))}
        </ul>
      )}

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
          listed={s.scope === 'days'}
          iso={ISO_BOARDS.has(s.id)}
          visual={
            s.scope === 'days' ? <WhenVisual usage={usage} />
              : s.id === 'take-home' ? <TakeHomeMap table={table} selected={province || undefined} />
                : undefined
          }
        />
      ))}
      </div>
    </>
  );
}

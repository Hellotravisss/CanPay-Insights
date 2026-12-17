'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import UsageBoard from './UsageBoard';
import {
  BRACKETS, CALCULATOR_SLUG, PROVINCES,
  buildBoards, cityOptions, findCity, formatBracket, formatHour, formatInt, formatPct,
  isBracket, isProvinceCode, moveTouches, provinceName,
  type BoardDef, type Bracket, type HourRow, type ProvinceCode, type Usage,
} from '../../lib/usageRanking';

/**
 * Picker, "where your place ranks", pay comparison, in-page nav and all boards.
 * The first render has no selection so it matches the server HTML; the URL
 * query or the approximate location is applied after mount. The selection is
 * only written to this page's address, never sent anywhere.
 */

const SELECT_CLASS =
  'mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2.5 text-base text-ink sm:text-sm';
const LABEL_CLASS = 'block text-sm font-semibold text-ink';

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

type SummaryLine = { id: string; short: string; results: string[]; muted: boolean };

export default function RankingsExplorer({ usage }: { usage: Usage }) {
  const boards = useMemo(() => buildBoards(usage), [usage]);
  const cities = useMemo(() => cityOptions(usage), [usage]);

  const [province, setProvince] = useState<ProvinceCode | ''>('');
  const [cityLabel, setCityLabel] = useState('');
  const [pay, setPay] = useState<Bracket | ''>('');
  const [fromGeo, setFromGeo] = useState(false);
  const touched = useRef(false);

  const city = cities.find((c) => c.label === cityLabel);
  const visibleCities = province ? cities.filter((c) => c.code === province) : cities;
  const pName = province ? provinceName(province) : '';

  // Initial state: URL query first, else approximate location, else nothing.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const qp = (sp.get('p') ?? '').toUpperCase();
    const qPay = sp.get('pay') ?? '';
    if (isBracket(qPay)) setPay(qPay);
    if (isProvinceCode(qp)) {
      setProvince(qp);
      const c = findCity(cities, qp, sp.get('c'));
      if (c) setCityLabel(c.label);
      return;
    }

    const ctrl = new AbortController();
    fetch('/api/geo', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((g: unknown) => {
        if (touched.current || !g || typeof g !== 'object') return;
        const { country, region, city: geoCity } = g as Record<string, unknown>;
        if (country !== 'CA' || typeof region !== 'string') return;
        const code = region.toUpperCase();
        if (!isProvinceCode(code)) return;
        setProvince(code);
        const c = typeof geoCity === 'string' ? findCity(cities, code, geoCity) : undefined;
        setCityLabel(c ? c.label : '');
        setFromGeo(true);
      })
      .catch(() => {
        /* no location: leave nothing selected */
      });
    return () => ctrl.abort();
  }, [cities]);

  function writeQuery(p: ProvinceCode | '', cLabel: string, b: Bracket | '') {
    const url = new URL(window.location.href);
    const sp = url.searchParams;
    sp.delete('p');
    sp.delete('c');
    sp.delete('pay');
    if (p) sp.set('p', p);
    const c = cities.find((o) => o.label === cLabel);
    if (c) sp.set('c', c.city);
    if (b) sp.set('pay', b);
    const qs = sp.toString();
    window.history.replaceState(window.history.state, '', `${url.pathname}${qs ? `?${qs}` : ''}${url.hash}`);
  }

  function onProvince(v: string) {
    touched.current = true;
    setFromGeo(false);
    const p: ProvinceCode | '' = isProvinceCode(v) ? v : '';
    const keepCity = city && city.code === p ? city.label : '';
    setProvince(p);
    setCityLabel(keepCity);
    writeQuery(p, keepCity, pay);
  }

  function onCity(v: string) {
    touched.current = true;
    setFromGeo(false);
    const c = cities.find((o) => o.label === v);
    if (c && isProvinceCode(c.code)) {
      setProvince(c.code);
      setCityLabel(c.label);
      writeQuery(c.code, c.label, pay);
    } else {
      setCityLabel('');
      writeQuery(province, '', pay);
    }
  }

  function onPay(v: string) {
    touched.current = true;
    const b: Bracket | '' = isBracket(v) ? v : '';
    setPay(b);
    writeQuery(province, cityLabel, b);
  }

  function highlightFor(def: BoardDef): Set<string> | undefined {
    if (def.scope === 'province') return province ? new Set([province]) : undefined;
    if (def.scope === 'city') return city ? new Set([city.label]) : undefined;
    if (def.scope === 'moves') {
      if (!province) return undefined;
      return new Set(def.rows.filter((r) => moveTouches(r.key, province)).map((r) => r.key));
    }
    return undefined;
  }

  const cta = province
    ? { href: `/${CALCULATOR_SLUG[province]}`, label: `Calculate your take-home pay in ${pName}` }
    : { href: '/', label: 'Calculate your take-home pay' };

  const summary: SummaryLine[] = province
    ? boards
        .filter((d) => d.scope !== 'days')
        .map((d) => {
          const of = d.rows.length;
          if (d.scope === 'moves') {
            const hits = d.rows.filter((r) => moveTouches(r.key, province));
            return hits.length
              ? { id: d.id, short: d.short, muted: false, results: hits.map((r) => `#${r.rank} of ${of} · ${r.label}, ${r.display}`) }
              : { id: d.id, short: d.short, muted: true, results: ['Not enough visits yet'] };
          }
          if (d.scope === 'city' && !city) {
            return { id: d.id, short: d.short, muted: true, results: ['Pick a city'] };
          }
          const key = d.scope === 'city' && city ? city.label : province;
          const row = d.rows.find((r) => r.key === key);
          return row
            ? { id: d.id, short: d.short, muted: false, results: [`#${row.rank} of ${of} · ${row.display}`] }
            : { id: d.id, short: d.short, muted: true, results: ['Not enough visits yet'] };
        })
    : [];

  const compare = (() => {
    if (!pay) return null;
    const local = province ? usage.incomeCompare.provinces.find((p) => p.code === province) : undefined;
    const group = local ?? usage.incomeCompare.all;
    const entry = group.above.find((a) => a.bracket === pay);
    if (!entry) return null;
    return { local, n: group.n, abovePct: entry.abovePct, top: pay === BRACKETS[BRACKETS.length - 1] };
  })();

  return (
    <>
      <section aria-labelledby="place-title" className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 id="place-title" className="font-display text-xl font-semibold leading-tight text-ink">Find yourself on the boards</h2>
        <p className="mt-1 text-sm leading-6 text-ink-2">Your picks stay in this page&apos;s address. They are not sent anywhere.</p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="pick-province" className={LABEL_CLASS}>Province</label>
            <select id="pick-province" className={SELECT_CLASS} value={province} onChange={(e) => onProvince(e.target.value)}>
              <option value="">Choose a province</option>
              {PROVINCES.map((p) => (
                <option key={p.code} value={p.code}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pick-city" className={LABEL_CLASS}>City</label>
            <select id="pick-city" className={SELECT_CLASS} value={cityLabel} onChange={(e) => onCity(e.target.value)}>
              <option value="">Any city</option>
              {visibleCities.map((c) => (
                <option key={c.label} value={c.label}>{province ? c.city : c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pick-pay" className={LABEL_CLASS}>Your yearly pay</label>
            <select id="pick-pay" className={SELECT_CLASS} value={pay} onChange={(e) => onPay(e.target.value)}>
              <option value="">Prefer not to say</option>
              {BRACKETS.map((b) => (
                <option key={b} value={b}>{formatBracket(b)}</option>
              ))}
            </select>
          </div>
        </div>
        {fromGeo && <p className="mt-3 text-xs text-mute">Picked from your approximate location. Change it any time.</p>}
      </section>

      {province && (
        <section aria-labelledby="where-title" className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 id="where-title" className="font-display text-2xl font-semibold leading-tight text-ink">Where your place ranks</h2>
          <p className="mt-1 text-sm text-ink-2">{city ? city.label : pName}, among visitors.</p>
          <ul role="list" className="mt-4 list-none divide-y divide-line p-0">
            {summary.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2.5 text-sm no-underline"
                >
                  <span className="text-ink underline decoration-line underline-offset-4">{l.short}</span>
                  <span className={`min-w-0 text-right tabular-nums ${l.muted ? 'text-mute' : 'font-semibold text-ink'}`}>
                    {l.results.map((t) => (
                      <span key={t} className="block">{t}</span>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {compare && (
        <section aria-labelledby="pay-title" className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 id="pay-title" className="font-display text-2xl font-semibold leading-tight text-ink">How your pay compares</h2>
          <p className="mt-1 text-sm text-ink-2">You picked {formatBracket(pay)} a year.</p>
          {compare.top ? (
            <>
              <p className="mt-4 font-display text-[2.5rem] font-semibold leading-none text-ink">Top bracket</p>
              <p className="mt-3 text-sm leading-6 text-ink-2">No visitor typed a higher bracket.</p>
            </>
          ) : (
            <>
              <p className="mt-4 font-display text-[2.5rem] font-semibold leading-none tabular-nums text-ink">{formatPct(compare.abovePct)}</p>
              <p className="mt-3 text-sm leading-6 text-ink-2">
                {compare.local
                  ? `Among visitors in ${compare.local.name} who typed their pay, ${formatPct(compare.abovePct)} typed more than you.`
                  : `Among all visitors who typed their pay, ${formatPct(compare.abovePct)} typed more than you.`}
              </p>
            </>
          )}
          {!compare.local && province && (
            <p className="mt-2 text-xs leading-5 text-mute">{pName} has fewer than 100 typed incomes, so this uses every province.</p>
          )}
          <p className="mt-2 text-xs tabular-nums text-mute">Based on {formatInt(compare.n)} typed incomes.</p>
        </section>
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
        >
          {s.scope === 'days' ? <WhenExtra usage={usage} /> : null}
        </UsageBoard>
      ))}
    </>
  );
}

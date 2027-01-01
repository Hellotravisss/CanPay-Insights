'use client';
import React from 'react';
import type { CalculationResult } from '../types';
import { buildChequeYear, groupCheques, type Cheque } from '../lib/chequeYear';
import { formatMoney } from '../lib/money';

type Kind = 'cpp' | 'cpp2' | 'ei' | 'qpip';
type Ytd = Record<Kind | 'cheques', string>;
const EMPTY: Ytd = { cheques: '', cpp: '', cpp2: '', ei: '', qpip: '' };
const FR: Record<Kind, string> = { cpp: 'RPC', cpp2: 'RPC2', ei: 'AE', qpip: 'RQAP' };

/**
 * Every cheque of the year, closed until asked for. Cheques that pay the same share a
 * row. The year-to-date fields live in this component only: never stored, never sent.
 */
export default function ChequeList({ basis, isQuebec, lang, t, hasOneOff }: {
  basis: NonNullable<CalculationResult['chequeBasis']>; isQuebec: boolean; lang: string; t: Record<string, string>; hasOneOff: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [ytd, setYtd] = React.useState<Ytd>(EMPTY);
  // "2,400.50" and "2400,50" are both how people write it: a comma before exactly three digits groups thousands.
  const num = (s: string) => Math.max(0, parseFloat(s.replace(/,(?=\d{3}(\D|$))/g, '').replace(',', '.')) || 0);
  const label = (k: Kind) => {
    const pension = isQuebec && (k === 'cpp' || k === 'cpp2');
    if (lang === 'fr') return pension ? FR[k].replace('RPC', 'RRQ') : FR[k];
    return pension ? k.toUpperCase().replace('CPP', 'QPP') : k.toUpperCase();
  };
  const money = (v: number) => formatMoney(v, lang, 2);
  const used = num(ytd.cheques) > 0 && ytd.cpp !== '' && ytd.ei !== ''; // half-filled would read as "nothing deducted yet"
  const kinds: Kind[] = isQuebec ? ['cpp', 'cpp2', 'ei', 'qpip'] : ['cpp', 'cpp2', 'ei'];

  const cheques = React.useMemo(() => (open ? buildChequeYear(basis, isQuebec, used
    ? { cheques: Math.min(basis.periods - 1, num(ytd.cheques)), cpp: num(ytd.cpp), cpp2: num(ytd.cpp2), ei: num(ytd.ei), qpip: num(ytd.qpip) }
    : undefined) : []), [open, basis, isQuebec, used, ytd]);
  const rows = groupCheques(cheques);
  const top = Math.max(1, ...cheques.map((c) => c.net));

  // What changes on this row against the cheque before it.
  const marks = (first: number) => {
    const i = cheques.findIndex((c) => c.n === first);
    const now = cheques[i], before = cheques[i - 1] as Cheque | undefined;
    if (!before) return [];
    return kinds.flatMap((k) => {
      if (before[k] < 0.005 && now[k] >= 0.005) return [`${label(k)} ${t.starts}`];
      if (before[k] >= 0.005 && now[k] < 0.005) return [`${label(k)} ${t.done}`];
      return [];
    });
  };
  const field = (k: keyof Ytd, text: string) => (
    <label key={k} className="block text-xs text-ink-3">
      {text}
      <input
        type="text" inputMode={k === 'cheques' ? 'numeric' : 'decimal'} value={ytd[k]}
        onChange={(e) => setYtd({ ...ytd, [k]: e.target.value.replace(/[^\d.,]/g, '') })}
        className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-base text-ink tabular-nums focus:border-red-500 focus:outline-none"
      />
    </label>
  );

  return (
    <details className="mt-4 border-t border-line pt-3" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="cursor-pointer text-sm font-semibold text-ink">{t.each}</summary>
      {open && (
        <div className="mt-4">
          {cheques.length <= 52 && (
            <div className="mb-4 flex h-24 items-end gap-[2px]" aria-hidden="true">
              {cheques.map((c) => (
                <div key={c.n} title={`${c.n}: ${money(c.net)}`} className="flex-1 rounded-t-[3px] bg-[#C8161A]" style={{ height: `${Math.max(2, (c.net / top) * 100)}%` }} />
              ))}
            </div>
          )}
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t.each}>
            <table className="w-full text-right text-sm tabular-nums">
              <thead>
                <tr className="border-b border-ink/80 text-xs text-mute">
                  <th scope="col" className="py-2 pr-3 text-left font-medium">{t.ch}</th>
                  <th scope="col" className="px-2 py-2 font-medium">{t.take}</th>
                  <th scope="col" className="px-2 py-2 font-medium">{t.tax}</th>
                  {kinds.map((k) => <th key={k} scope="col" className="px-2 py-2 font-medium">{label(k)}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.n} className="border-b border-line align-top text-ink-3">
                    <th scope="row" className="whitespace-nowrap py-2 pr-3 text-left font-medium text-ink">
                      {r.last > r.n ? <>{r.n}<span aria-hidden="true"> → </span><span className="sr-only"> to </span>{r.last}</> : r.n}
                      {marks(r.n).map((m) => <span key={m} className="block text-xs font-normal text-mute">{m}</span>)}
                    </th>
                    <td className="whitespace-nowrap px-2 py-2 font-semibold text-red-600">{money(r.net)}</td>
                    <td className="whitespace-nowrap px-2 py-2">{money(r.tax)}</td>
                    {kinds.map((k) => <td key={k} className="whitespace-nowrap px-2 py-2">{r[k] < 0.005 ? '0' : money(r[k])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-mute">{t.note}{hasOneOff ? ` ${t.oneoff}` : ''}</p>

          <details className="mt-4 rounded-xl border border-line bg-pearl p-4">
            <summary className="cursor-pointer text-sm font-semibold text-ink">{t.ytd}</summary>
            <p className="mt-2 text-xs text-ink-3">{t.ytdHint}</p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {field('cheques', t.sofar)}
              {kinds.map((k) => field(k, label(k)))}
            </div>
            {Object.values(ytd).some(Boolean) && <button type="button" onClick={() => setYtd(EMPTY)} className="mt-3 text-sm font-semibold text-red-600">{t.clear}</button>}
          </details>
        </div>
      )}
    </details>
  );
}

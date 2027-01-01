'use client';

import { useEffect, useMemo, useState } from 'react';
import { parseIncome, rankIncome, type AreaIncome, type NationalIncome } from '../../lib/incomePlace';
import { parseFsa, rememberedFsa } from '../../lib/telemetry';

type Table = { areas: Record<string, Omit<AreaIncome, 'key'>>; fsa: Record<string, string> };
let table: Promise<Table> | null = null;
/** The whole table is fetched, so the request does not say which area was typed. */
function loadAreas() {
  table ??= fetch('/data/income-rank.json')
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .catch((e) => { table = null; throw e; });
  return table;
}

/** Yearly pay and postal prefix, kept in React state only: never sent, stored or put in the address. */
export function useMyRank(national: NationalIncome) {
  const [amount, setAmount] = useState('');
  const [area, setArea] = useState('');
  const [found, setFound] = useState<{ fsa: string; rec: AreaIncome | null } | null>(null);
  const income = parseIncome(amount);
  const fsa = parseFsa(area);

  // An area this device already gave the calculator is filled in, not asked for twice.
  useEffect(() => { const r = rememberedFsa(); if (r) setArea((v) => v || r); }, []);

  useEffect(() => {
    if (!fsa || !income) return;
    let live = true;
    loadAreas().then((t) => { if (live) { const key = t.fsa[fsa]; setFound({ fsa, rec: key ? { key, ...t.areas[key] } : null }); } }, () => { if (live) setFound(null); });
    return () => { live = false; };
  }, [fsa, income]);

  const rank = useMemo(() => {
    if (!income) return null;
    const hit = found && found.fsa === fsa ? found : null;
    return rankIncome(national, income, hit ? fsa : null, hit?.rec ?? null);
  }, [national, income, fsa, found]);

  return { amount, setAmount, area, setArea, income, rank, badArea: area.length === 3 && !fsa, looking: !!fsa && found?.fsa !== fsa };
}
export type MyRankState = ReturnType<typeof useMyRank>;

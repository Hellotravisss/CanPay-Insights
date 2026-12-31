'use client';

import { useEffect, useMemo, useState } from 'react';
import { parseIncome, rankIncome, type IncomeCounts, type NationalIncome } from '../../lib/incomePlace';
import { parseFsa, rememberedFsa } from '../../lib/telemetry';

let table: Promise<Record<string, IncomeCounts>> | null = null;
/** The whole table is fetched, so the request does not say which area was typed. */
function loadAreas() {
  table ??= fetch('/data/fsa-income.json')
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then((j) => j.fsa)
    .catch((e) => { table = null; throw e; });
  return table;
}

/** Yearly pay and postal prefix, kept in React state only: never sent, stored or put in the address. */
export function useMyRank(national: NationalIncome) {
  const [amount, setAmount] = useState('');
  const [area, setArea] = useState('');
  const [found, setFound] = useState<{ fsa: string; rec: IncomeCounts | null } | null>(null);
  const income = parseIncome(amount);
  const fsa = parseFsa(area);

  // An area this device already gave the calculator is filled in, not asked for twice.
  useEffect(() => { const r = rememberedFsa(); if (r) setArea((v) => v || r); }, []);

  useEffect(() => {
    if (!fsa || !income) return;
    let live = true;
    loadAreas().then((t) => { if (live) setFound({ fsa, rec: t[fsa] ?? null }); }, () => { if (live) setFound(null); });
    return () => { live = false; };
  }, [fsa, income]);

  const rank = useMemo(() => {
    if (!income) return null;
    const hit = found && found.fsa === fsa ? found : null;
    return rankIncome(national, income, hit ? fsa : null, hit?.rec ?? null);
  }, [national, income, fsa, found]);

  return { amount, setAmount, area, setArea, income, rank, badArea: area.length === 3 && !fsa };
}
export type MyRankState = ReturnType<typeof useMyRank>;

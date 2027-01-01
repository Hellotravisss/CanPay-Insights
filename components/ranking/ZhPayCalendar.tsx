'use client';

import { useEffect, useRef, useState } from 'react';
import PayCards from './PayCards';
import { useMyRank } from './useMyRank';
import { bracketIncome } from '../../lib/brackets';
import type { NationalIncome } from '../../lib/incomePlace';
import { geoPlace } from '../../lib/geoPlace';
import { isBracket, isProvinceCode, type Bracket, type ProvinceCode, type TakeHomeTables } from '../../lib/usageRanking';

/** The Chinese page's card: starts on the visitor's approximate province, keeps both picks in memory only. */
export default function ZhPayCalendar({ takeHome, national }: { takeHome: TakeHomeTables; national: NationalIncome }) {
  const [province, setProvince] = useState<ProvinceCode | ''>('');
  const my = useMyRank(national);
  const [picked, setPicked] = useState<Bracket | ''>('');
  const pay = my.income ? (bracketIncome(my.income) as Bracket) : picked;
  const touched = useRef(false);

  useEffect(() => {
    const ctrl = new AbortController();
    geoPlace(ctrl.signal).then((g) => { if (g && !touched.current) setProvince(g.code); }).catch(() => { /* no location: Ontario stays */ });
    return () => ctrl.abort();
  }, []);

  return (
    <PayCards
      lang="zh" my={my} national={national} takeHome={takeHome} province={province} pay={pay}
      onProvince={(v) => { touched.current = true; if (isProvinceCode(v)) setProvince(v); }}
      onPay={(v) => { my.setAmount(''); setPicked(isBracket(v) ? v : ''); }}
    />
  );
}

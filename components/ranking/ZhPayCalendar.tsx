'use client';

import { useEffect, useRef, useState } from 'react';
import PayCards from './PayCards';
import { geoPlace } from '../../lib/geoPlace';
import { isBracket, isProvinceCode, type Bracket, type ProvinceCode, type TakeHomeTables } from '../../lib/usageRanking';

/** The Chinese page's card: starts on the visitor's approximate province, keeps both picks in memory only. */
export default function ZhPayCalendar({ takeHome }: { takeHome: TakeHomeTables }) {
  const [province, setProvince] = useState<ProvinceCode | ''>('');
  const [pay, setPay] = useState<Bracket | ''>('');
  const touched = useRef(false);

  useEffect(() => {
    const ctrl = new AbortController();
    geoPlace(ctrl.signal).then((g) => { if (g && !touched.current) setProvince(g.code); }).catch(() => { /* no location: Ontario stays */ });
    return () => ctrl.abort();
  }, []);

  return (
    <PayCards
      lang="zh" takeHome={takeHome} province={province} pay={pay}
      onProvince={(v) => { touched.current = true; if (isProvinceCode(v)) setProvince(v); }}
      onPay={(v) => setPay(isBracket(v) ? v : '')}
    />
  );
}

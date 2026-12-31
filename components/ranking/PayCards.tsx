'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BRACKETS, DEFAULT_BRACKET, PLACES, PROVINCES, formatBracket, formatMoney, isBracket, isProvinceCode,
  type Bracket, type Place, type ProvinceCode, type TakeHomeTables,
} from '../../lib/usageRanking';
import { rankIncome, type NationalIncome } from '../../lib/incomePlace';
import RankInputs from './RankInputs';
import type { MyRankState } from './useMyRank';
import { rankCard, calendarCard, placeLabelFor, placeOf, provinceLabelFor, versusCard, type CardLang, type PayCard } from '../../lib/payCalendar';

/**
 * The picture a reader can keep: where their income ranks in Canada, their
 * province's 2026 pay calendar, or two places side by side. Drawn in the browser (lib/payCardCanvas.ts), so the pay
 * range stays in React state and is never sent, stored or put in an address.
 * Shown as a real image because in-app browsers such as WeChat cannot download:
 * there the reader presses and holds it.
 */

const T = {
  en: {
    title: 'Save your pay card',
    tabs: ['My rank', 'Pay calendar', 'Two places'],
    ownRank: 'Your pay is not on the picture, but the rank hints at it.', rankNote: 'Your pay and postal code are not saved or sent.',
    province: 'Province', pay: 'Your yearly pay', payNone: (s: string) => `${s} example`, first: 'First place', second: 'Second place',
    provinces: 'Provinces and territories', cities: 'Cities',
    own: 'Your pay is not on the picture, but the date hints at it.',
    save: 'Save picture', saved: 'Saved', hold: 'Press and hold the picture to save it.', failed: 'The picture did not load. Reload the page to try again.',
    copy: 'Copy caption', copyPlain: '', copied: 'Copied', drawing: 'Drawing your card',
    note: 'CPP and EI are deductions too, but they come back to you as a pension and insurance.',
    url: 'https://canpayinsights.ca/rankings/canada-2026',
  },
  zh: {
    title: '存一张你的图',
    tabs: ['全国排名', '工资日历', '两地对比'],
    ownRank: '图上不写你的收入，不过别人可能从排名猜出大概。', rankNote: '收入和邮编不会保存，也不会发送。',
    province: '省份', pay: '你的年薪', payNone: (s: string) => `以 ${s} 为例`, first: '第一个地方', second: '第二个地方',
    provinces: '省和地区', cities: '城市',
    own: '收入段不会保存或发送，图上也不写。不过别人可能从日期猜出大概。',
    save: '保存图片', saved: '已保存', hold: '长按图片就能保存。', failed: '图片没有加载出来，请刷新页面再试。',
    copy: '复制朋友圈文案', copyPlain: '复制小红书文案', copied: '已复制', drawing: '正在画图',
    note: 'CPP 和 EI 也算在扣款里，不过以后会变成你的养老金和保险。',
    url: 'https://canpayinsights.ca/zh/rankings/canada-2026',
  },
} as const;

const BRACKET_ZH: Record<Bracket, string> = {
  'under-30k': '3 万以下', '30-50k': '3 万到 5 万', '50-70k': '5 万到 7 万', '70-90k': '7 万到 9 万',
  '90-120k': '9 万到 12 万', '120-160k': '12 万到 16 万', '160k-plus': '16 万以上',
};

const SELECT = 'mt-1 block h-11 w-full min-w-0 truncate rounded-xl border border-ink-5 bg-white px-2 text-base text-ink';
const LABEL = 'block text-xs font-semibold text-ink';
/** Browsers inside other apps: a download or share sheet does nothing there. */
const IN_APP = /MicroMessenger|xhsdiscover|XiaoHongShu|Weibo|Instagram|FBAN|FBAV/i;

type Shot = { key: string; src: string; file: File | null };

export default function PayCards({ lang, my, national, takeHome, province, onProvince, pay, onPay, place }: {
  lang: CardLang;
  my: MyRankState;
  national: NationalIncome;
  takeHome: TakeHomeTables;
  province: ProvinceCode | '';
  onProvince: (v: string) => void;
  pay: Bracket | '';
  onPay: (v: string) => void;
  /** the city picked on the page, so the card carries its name */
  place?: Place;
}) {
  const t = T[lang];
  const [tab, setTab] = useState(0);
  const [one, setOne] = useState('');
  const [two, setTwo] = useState('');
  const [shot, setShot] = useState<Shot | null>(null);
  const [state, setState] = useState<'' | 'saved' | 'copied' | 'copiedPlain' | 'hold' | 'failed'>('');
  const imgRef = useRef<HTMLDivElement>(null);

  const mine = place ?? placeOf(PLACES.find((p) => !p.cityLabel && p.code === (province || 'ON'))!.slug)!;
  const example = takeHome[DEFAULT_BRACKET];
  const a = placeOf(one) ?? (province ? mine : placeOf('vancouver') ?? mine);
  // The default opponent is the biggest city with a different result; a refresh may drop a city, so fall back to a province.
  const b = placeOf(two) ?? (a.code === 'QC' ? placeOf('vancouver') ?? placeOf('british-columbia')! : placeOf('montreal') ?? placeOf('quebec')!);

  const card: PayCard = useMemo(
    () => (tab === 0 ? (my.rank ? rankCard(my.rank, lang) : rankCard(rankIncome(national, example.salary, null, null)!, lang, example.salary))
      : tab === 1 ? calendarCard(takeHome[pay || DEFAULT_BRACKET], mine, lang, !!pay) : versusCard(example, a, b, lang)),
    [tab, my.rank, national, takeHome, pay, mine, lang, example, a, b],
  );
  const key = `${card.file} ${card.alt} ${card.fine}`;
  const ready = shot?.key === key;

  // Fonts and code load only once the section is near the screen.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = imgRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setNear(true); return; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let live = true;
    setState('');
    (async () => {
      try {
        const { renderPayCard } = await import('../../lib/payCardCanvas');
        const canvas = await renderPayCard(card);
        const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/png'));
        // A data address, not blob:, because WeChat cannot save a blob: picture.
        if (live) setShot({ key, src: canvas.toDataURL('image/png'), file: blob ? new File([blob], card.file, { type: 'image/png' }) : null });
      } catch {
        if (live) setState('failed');
      }
    })();
    return () => { live = false; };
  }, [near, key]); // eslint-disable-line react-hooks/exhaustive-deps -- key covers every word on the card

  useEffect(() => {
    if (state !== 'saved' && state !== 'copied' && state !== 'copiedPlain') return;
    const id = setTimeout(() => setState(''), 2500);
    return () => clearTimeout(id);
  }, [state]);

  async function onSave() {
    if (!ready || !shot) return;
    if (IN_APP.test(navigator.userAgent)) { setState('hold'); return; }
    // On a phone the share sheet is where "Save Image" lives; on a computer, download.
    if (shot.file && window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [shot.file] })) {
      try {
        await navigator.share({ files: [shot.file] });
        return;
      } catch (e) {
        if ((e as { name?: string } | null)?.name === 'AbortError') return;
      }
    }
    const link = document.createElement('a');
    link.href = shot.src;
    link.download = card.file;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setState('saved');
  }

  /** Xiaohongshu does not allow web addresses in a post, so that caption has none. */
  async function onCopy(plain: boolean) {
    try {
      await navigator.clipboard.writeText(plain ? card.caption : `${card.caption}\n${t.url}`);
      setState(plain ? 'copiedPlain' : 'copied');
    } catch {
      /* clipboard refused: nothing to do */
    }
  }

  const placePicker = (id: string, label: string, value: Place, other: Place, set: (v: string) => void, setOther: (v: string) => void) => (
    <div className="min-w-0">
      <label htmlFor={id} className={LABEL}>{label}</label>
      <select id={id} className={SELECT} value={value.slug} onChange={(e) => {
        // Two places in one province always tie: picking the other side's province swaps the two.
        if (placeOf(e.target.value)?.code === other.code) setOther(value.slug);
        else setOther(other.slug);
        set(e.target.value);
      }}>
        {[true, false].map((city) => (
          <optgroup key={String(city)} label={city ? t.cities : t.provinces}>
            {PLACES.filter((p) => !!p.cityLabel === city).map((p) => (
              <option key={p.slug} value={p.slug}>{placeLabelFor(p, lang)}</option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );

  const button = 'inline-flex min-h-[2.75rem] items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold';
  const hint = state === 'hold' ? t.hold : state === 'failed' ? t.failed : tab === 0 && my.rank ? t.ownRank : tab === 1 && pay ? t.own : '';

  return (
    <section id="my-card" aria-labelledby="my-card-title" className="scroll-mt-20 grid gap-6 rounded-2xl border border-line bg-white p-4 sm:p-6 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-6 md:p-8">
      <div className="contents md:col-start-2 md:row-start-1 md:block md:pt-6">
        <div>
          <h2 id="my-card-title" className="font-display text-2xl font-semibold leading-tight text-ink md:text-[2rem]">{t.title}</h2>
          <div role="group" aria-label={t.title} className="mt-4 inline-flex rounded-xl border border-line bg-pearl p-1">
            {t.tabs.map((label, i) => (
              <button
                key={label} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}
                className={`min-h-[2.5rem] whitespace-nowrap rounded-lg px-3 text-sm sm:px-4 font-semibold ${tab === i ? 'bg-white text-ink shadow-[inset_0_0_0_1px_#E3E3EA]' : 'text-mute hover:text-ink'}`}
              >{label}</button>
            ))}
          </div>
          {tab === 0 && <div className="mt-4"><RankInputs lang={lang} id="card" state={my} /></div>}
          <div className={tab === 0 ? 'hidden' : 'mt-4 grid grid-cols-2 gap-3'}>
            {tab === 0 ? null : tab === 1 ? (
              <>
                <div className="min-w-0">
                  <label htmlFor="card-province" className={LABEL}>{t.province}</label>
                  <select id="card-province" className={SELECT} value={province || mine.code} onChange={(e) => { if (isProvinceCode(e.target.value)) onProvince(e.target.value); }}>
                    {PROVINCES.map((p) => <option key={p.code} value={p.code}>{provinceLabelFor(p.code, lang)}</option>)}
                  </select>
                </div>
                <div className="min-w-0">
                  <label htmlFor="card-pay" className={LABEL}>{t.pay}</label>
                  <select id="card-pay" className={SELECT} value={pay} onChange={(e) => onPay(isBracket(e.target.value) ? e.target.value : '')}>
                    <option value="">{t.payNone(formatMoney(example.salary))}</option>
                    {BRACKETS.map((k) => <option key={k} value={k}>{lang === 'zh' ? BRACKET_ZH[k] : formatBracket(k)}</option>)}
                  </select>
                </div>
              </>
            ) : (
              <>
                {placePicker('card-one', t.first, a, b, setOne, setTwo)}
                {placePicker('card-two', t.second, b, a, setTwo, setOne)}
              </>
            )}
          </div>
        </div>
      </div>

      <div ref={imgRef} className="md:col-start-1 md:row-span-2 md:row-start-1">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-line bg-pearl">
          {shot
            ? <img src={shot.src} alt={ready ? card.alt : ''} width={1080} height={1440} className={`block h-full w-full transition-opacity duration-200 ${ready ? '' : 'opacity-50'}`} />
            : <p className="flex h-full items-center justify-center px-6 text-center text-sm text-mute">{state === 'failed' ? t.failed : t.drawing}</p>}
        </div>
      </div>

      <div className="md:col-start-2 md:row-start-2">
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onSave} disabled={!ready} className={`${button} btn-brand-3d flex-1 text-white disabled:bg-ink-4 ${lang === 'zh' ? 'basis-full md:basis-auto' : ''} md:flex-none`}>
            {state === 'saved' ? t.saved : t.save}
          </button>
          {[t.copy, t.copyPlain].map((label, i) => label && (
            <button key={label} type="button" onClick={() => onCopy(i === 1)} className={`${button} flex-1 whitespace-nowrap border border-line bg-white text-ink transition-colors hover:border-ink-5 md:flex-none`}>
              {state === (i ? 'copiedPlain' : 'copied') ? t.copied : label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className={hint ? 'mt-3 text-sm leading-6 text-ink-2' : 'sr-only'}>{hint || (state === 'saved' ? t.saved : state === 'copied' || state === 'copiedPlain' ? t.copied : '')}</p>
        <p className="mt-3 text-sm leading-6 text-mute">{tab === 0 ? t.rankNote : t.note}</p>
      </div>
    </section>
  );
}

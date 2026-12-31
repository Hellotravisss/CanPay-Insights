import type { CardLang } from '../../lib/payCalendar';
import type { MyRankState } from './useMyRank';

const T = {
  en: { pay: 'Your yearly pay, before tax', area: 'Postal code, first 3', bad: 'Use three characters, like V6X or M5V.' },
  zh: { pay: '你的税前年薪', area: '邮编前三位', bad: '请填三位，例如 V6X 或 M5V。' },
} as const;

const INPUT = 'block h-12 w-full min-w-0 rounded-xl border border-ink-5 bg-white text-lg font-semibold tabular-nums text-ink placeholder:font-normal placeholder:text-mute';

export default function RankInputs({ lang, id, state }: { lang: CardLang; id: string; state: MyRankState }) {
  const t = T[lang];
  return (
    <div>
      <div className="grid grid-cols-[1.5fr_1fr] items-end gap-3">
        <div className="min-w-0">
          <label htmlFor={`${id}-pay`} className="mb-1 block text-xs font-semibold text-ink">{t.pay}</label>
          <div className="relative">
            <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-mute">$</span>
            <input
              id={`${id}-pay`} type="text" inputMode="numeric" autoComplete="off" placeholder="60,000"
              className={`${INPUT} pl-7 pr-2`} value={state.amount}
              onChange={(e) => {
                const d = e.target.value.replace(/\..*$/, '').replace(/\D/g, '').slice(0, 7);
                state.setAmount(d ? Number(d).toLocaleString('en-CA') : '');
              }}
            />
          </div>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-area`} className="mb-1 block text-xs font-semibold text-ink">{t.area}</label>
          <input
            id={`${id}-area`} type="text" autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="V6X"
            aria-invalid={state.badArea} aria-describedby={state.badArea ? `${id}-area-bad` : undefined}
            className={`${INPUT} px-3 uppercase`} value={state.area}
            onChange={(e) => state.setArea(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase().slice(0, 3))}
          />
        </div>
      </div>
      {state.badArea && <p id={`${id}-area-bad`} role="status" className="mt-1.5 text-sm text-ink-2">{t.bad}</p>}
    </div>
  );
}

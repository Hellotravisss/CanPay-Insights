'use client';
import React, { useState } from 'react';
import { AnnualSalaryInputs, Province, PayFrequency, AdditionalIncome, Deductions } from '../types';
import { PROVINCIAL_DATA } from '../constants';
import { useT } from '../lib/i18n';
import { calculateFromAnnualSalary } from '../utils/taxEngine';
import ReverseSalary from './ReverseSalary';
import SpouseClaim from './SpouseClaim';
import Under18 from './Under18';
import Icon from './Icon';
import { formatMoney, formatPercent } from '../lib/money';

interface Props {
  inputs: AnnualSalaryInputs;
  setInputs: React.Dispatch<React.SetStateAction<AnnualSalaryInputs>>;
}

/**
 * What the equity is actually worth after tax.
 *
 * This is the whole point of the feature. A grant is quoted as a headline
 * number — "$60,000 in RSUs" — and the reader treats it like $60,000. It is
 * not: RSUs are taxed as salary at the marginal rate, on top of a salary that
 * has already used up the low brackets, so the last dollar of equity is taxed
 * hardest. Computed by running the engine twice, with and without the equity,
 * and taking the difference — the same technique the offer report uses for a
 * bonus, so the two products can never disagree.
 */
function EquityPayoff({ inputs }: { inputs: AnnualSalaryInputs }) {
  const { t, lang } = useT();
  const equity = inputs.equityVestingAnnual ?? 0;
  if (!equity || !inputs.annualSalary) return null;

  const withOut = calculateFromAnnualSalary({ ...inputs, equityVestingAnnual: 0 }).netPayAnnual;
  const withIt = calculateFromAnnualSalary(inputs).netPayAnnual;
  const kept = Math.max(0, withIt - withOut);
  const lost = Math.max(0, equity - kept);
  const pct = equity > 0 ? Math.round((lost / equity) * 1000) / 10 : 0;
  const money = (n: number) => formatMoney(Math.round(n), lang);

  return (
    <div className="rounded-lg bg-white border border-red-100 px-4 py-3">
      <p className="text-[11px] font-bold uppercase tracking-wide text-mute">{t('annual.equityKeepLabel')}</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl font-extrabold tabular-nums text-ink">{money(kept)}</span>
        <span className="text-sm text-mute">{t('annual.equityOf').replace('{v}', money(equity))}</span>
      </p>
      <p className="mt-1 text-xs text-red-700">
        {t('annual.equityLost').replace('{v}', money(lost)).replace('{p}', formatPercent(pct, lang))}
      </p>
    </div>
  );
}

const AnnualSalaryInput: React.FC<Props> = ({ inputs, setInputs }) => {
  // The switch, not the amount, opens the block: clearing the field to type another number must not close it.
  const [equityOn, setEquityOn] = useState(false);
  const equityOpen = equityOn || (inputs.equityVestingAnnual ?? 0) > 0;
  const { t, lang } = useT();
  const [showAdditional, setShowAdditional] = useState(false);
  const [showDeductions, setShowDeductions] = useState(false);

  const updateAdditional = (field: keyof AdditionalIncome, value: number) => {
    setInputs({ ...inputs, additionalIncome: { ...inputs.additionalIncome!, [field]: value } });
  };
  const updateDeductions = (field: keyof Deductions, value: number) => {
    setInputs({ ...inputs, deductions: { ...inputs.deductions!, [field]: value } });
  };
  const parseAmt = (v: string) => Math.max(0, parseFloat(v) || 0);

  const formatCurrency = (value: number) => {
    return formatMoney(value, lang);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-line p-6 space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">{t('annual.title')}</h2>
          <p className="text-xs text-mute">{t('annual.subtitle')}</p>
        </div>
      </div>

      {/* Annual Salary Input */}
      <div>
        <label className="block text-sm font-bold text-ink-2 mb-2">
          {t('annual.salaryLabel')} <span className="text-red-600">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-mute font-bold">$</span>
          <input
            type="number"
            /* `|| ''` and select-on-focus are BOTH needed, and every sibling
               field in this app already has them — this one was the exception.
               React compares a number input's DOM value LOOSELY
               (`node.value != props.value`), so "065000" != 65000 is false and
               React never writes the clean value back. The leading zero the
               user typed after the placeholder 0 then sticks in the box while
               the calculation quietly uses the right number. */
            value={inputs.annualSalary || ''}
            onFocus={(e) => e.target.select()}
            onChange={(e) => setInputs({ ...inputs, annualSalary: Math.max(0, parseFloat(e.target.value) || 0) })}
            className="w-full pl-8 pr-4 py-3 border-2 border-line rounded-lg focus:border-red-500 focus:outline-none text-lg font-bold"
            placeholder="100,000"
            step="1000"
            min="0"
          />
        </div>
        <p className="text-xs text-mute mt-1">
          <Icon name="chart" size={18} /> {t('annual.salaryLabel')}: {formatCurrency(inputs.annualSalary)}
        </p>
        <ReverseSalary inputs={inputs} setInputs={setInputs} />
      </div>

      {/* Province Selection */}
      <div>
        <label className="block text-sm font-bold text-ink-2 mb-2">
          {t('common.province')} <span className="text-red-600">*</span>
        </label>
        <select aria-label={t('common.province')}
          value={inputs.province}
          onChange={(e) => setInputs({ ...inputs, province: e.target.value })}
          className="w-full px-4 py-3 border-2 border-line rounded-lg focus:border-red-500 focus:outline-none font-medium"
        >
          {Object.entries(PROVINCIAL_DATA).map(([key, data]) => (
            <option key={key} value={key}>
              {data.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-mute mt-1">
          <Icon name="briefcase" size={18} /> {t('annual.provinceHint')}
        </p>
        <SpouseClaim value={inputs.spouseNetIncome} onChange={(v) => setInputs({ ...inputs, spouseNetIncome: v })} />
        <Under18 value={inputs.under18} onChange={(v) => setInputs({ ...inputs, under18: v })} />
      </div>

      <hr className="border-line" />

      {/* Additional Income */}
      <div>
        <button type="button" onClick={() => setShowAdditional(v => !v)} className="w-full flex items-center justify-between text-left">
          <div>
            <p className="text-sm font-bold text-ink-2">{t('annual.addIncome')}</p>
            <p className="text-xs text-mute">{t('annual.addIncomeHint')}</p>
          </div>
          <div className="flex items-center gap-2">
            {(inputs.additionalIncome && Object.values(inputs.additionalIncome).some(v => v > 0)) && (
              <span className="text-xs bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded-full">{t('common.active')}</span>
            )}
            <svg className={`w-5 h-5 text-mute transition-transform ${showAdditional ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </button>
        {showAdditional && (
          <div className="mt-3 bg-red-50 p-4 rounded-xl border border-red-100 space-y-3">
            {([
              { key: 'statHolidayPay', label: t('annual.statHoliday'), hint: t('annual.perPeriod') },
              { key: 'sickPay',        label: t('annual.sickPay'),  hint: t('annual.perPeriod') },
              { key: 'bonus',          label: t('annual.bonus'), hint: t('annual.bonusHint') },
              { key: 'otherIncome',   label: t('annual.otherIncome'),            hint: t('annual.otherIncomeHint') },
              { key: 'taxableBenefits', label: t('annual.taxBenefits'), hint: t('annual.taxBenefitsHint') },
            ] as { key: keyof AdditionalIncome; label: string; hint: string }[]).map(({ key, label, hint }) => (
              <div key={key}>
                <label htmlFor={`annual-add-${key}`} className="block text-xs font-bold text-red-800 mb-1">{label} <span className="font-normal text-red-600">({hint})</span></label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-red-400 font-bold">$</span>
                  <input id={`annual-add-${key}`} type="number" min="0" step="1" placeholder="0"
                    className="w-full pl-8 pr-4 py-2.5 border border-red-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    value={inputs.additionalIncome?.[key] || ''}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => updateAdditional(key, parseAmt(e.target.value))}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <hr className="border-line" />

      {/* Other Deductions */}
      <div>
        <button type="button" onClick={() => setShowDeductions(v => !v)} className="w-full flex items-center justify-between text-left">
          <div>
            <p className="text-sm font-bold text-ink-2">{t('annual.otherDed')}</p>
            <p className="text-xs text-mute">{t('annual.otherDedHint')}</p>
          </div>
          <div className="flex items-center gap-2">
            {(inputs.deductions && Object.values(inputs.deductions).some(v => v > 0)) && (
              <span className="text-xs bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded-full">{t('common.active')}</span>
            )}
            <svg className={`w-5 h-5 text-mute transition-transform ${showDeductions ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </button>
        {showDeductions && (
          <div className="mt-3 bg-pearl p-4 rounded-xl border border-line space-y-3">
            {([
              { key: 'pension',         label: t('ded.pension') },
              { key: 'ltdPremium',      label: t('annual.ltd') },
              { key: 'unionDues',       label: t('annual.unionDues') },
              { key: 'otherDeductions', label: t('annual.otherDedItem') },
            ] as { key: keyof Deductions; label: string }[]).map(({ key, label }) => (
              <div key={key}>
                <label htmlFor={`annual-ded-${key}`} className="block text-xs font-bold text-ink-2 mb-1">{label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-mute font-bold">$</span>
                  <input id={`annual-ded-${key}`} type="number" min="0" step="1" placeholder="0"
                    className="w-full pl-8 pr-4 py-2.5 border border-ink-5 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    value={inputs.deductions?.[key] || ''}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => updateDeductions(key, parseAmt(e.target.value))}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <hr className="border-line" />

      {/* Equity (RSUs) — its own block, because it is not "additional income":
          it is taxed in full, it is pensionable but not insurable, and the
          person is paid in shares rather than cash. */}
      <div className="bg-white rounded-xl shadow-sm border border-line p-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <label className="block text-sm font-bold text-ink-2">{t('annual.equity')}</label>
            <p className="text-xs text-mute">{t('annual.equityHint')}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              aria-label={t('annual.equity')}
              checked={equityOpen}
              onChange={(e) => { setEquityOn(e.target.checked); setInputs({ ...inputs, equityVestingAnnual: e.target.checked ? (inputs.equityVestingAnnual || 20000) : 0 }); }}
            />
            <div className="w-11 h-6 bg-pearl-shade peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-ink-5 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
          </label>
        </div>

        {equityOpen && (
          <div className="bg-red-50/50 p-4 rounded-xl border border-red-100/70 animate-fadeIn space-y-3">
            <div>
              <label className="block text-xs font-bold text-ink-3 mb-1.5">{t('annual.equityLabel')}</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-mute font-bold">$</span>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={inputs.equityVestingAnnual || ''}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => setInputs({ ...inputs, equityVestingAnnual: Math.max(0, parseFloat(e.target.value) || 0) })}
                  className="w-full pl-8 pr-4 py-2.5 border border-line rounded-lg focus:border-red-500 focus:outline-none font-bold"
                  placeholder="20,000"
                />
              </div>
            </div>
            <EquityPayoff inputs={inputs} />
            <p className="text-[11px] leading-4 text-mute">{t('annual.equityNote')}</p>
          </div>
        )}
      </div>

      {/* RRSP Contribution */}
      <div className="bg-white rounded-xl shadow-sm border border-line p-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <label className="block text-sm font-bold text-ink-2">{t('annual.rrsp')}</label>
            <p className="text-xs text-mute">{t('annual.rrspHint')}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              aria-label={t('annual.rrsp')}
              checked={!!(inputs.rrspType === 'percent' ? (inputs.rrspPercentage && inputs.rrspPercentage > 0) : (inputs.rrspContributionPerPeriod && inputs.rrspContributionPerPeriod > 0))}
              onChange={(e) => setInputs({
                ...inputs,
                rrspType: e.target.checked ? (inputs.rrspType || 'amount') : undefined,
                rrspContributionPerPeriod: e.target.checked ? (inputs.rrspContributionPerPeriod || 200) : 0,
                rrspPercentage: e.target.checked ? (inputs.rrspPercentage || 5) : 0,
                rrspMatchPolicy: e.target.checked ? ((inputs as any).rrspMatchPolicy || 'equal') : undefined,
                rrspEmployerMatch: e.target.checked ? (inputs.rrspEmployerMatch || 5) : 0
              })}
            />
            <div className="w-11 h-6 bg-pearl-shade peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-ink-5 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
          </label>
        </div>

        {!!((inputs.rrspType === 'percent' ? inputs.rrspPercentage : inputs.rrspContributionPerPeriod) && ((inputs.rrspPercentage || 0) > 0 || (inputs.rrspContributionPerPeriod || 0) > 0)) && (
          <div className="bg-red-50/50 p-4 rounded-xl border border-red-100/70 animate-fadeIn space-y-4">
            {/* Toggle between Amount and Percent */}
            <div className="flex rounded-lg bg-pearl p-0.5" role="group">
              <button
                type="button"
                className={`flex-1 py-1 text-xs font-semibold rounded-md transition-all ${
                  (inputs.rrspType || 'amount') === 'amount'
                    ? 'bg-white text-ink shadow-sm'
                    : 'text-mute hover:text-ink'
                }`}
                onClick={() => setInputs({ ...inputs, rrspType: 'amount' })}
              >
                {t('annual.fixedAmount')}
              </button>
              <button
                type="button"
                className={`flex-1 py-1 text-xs font-semibold rounded-md transition-all ${
                  inputs.rrspType === 'percent'
                    ? 'bg-white text-ink shadow-sm'
                    : 'text-mute hover:text-ink'
                }`}
                onClick={() => setInputs({ ...inputs, rrspType: 'percent' })}
              >
                {t('annual.percentage')}
              </button>
            </div>

            {/* Conditionally Render Inputs */}
            {(inputs.rrspType || 'amount') === 'amount' ? (
              <div>
                <label className="block text-xs font-bold text-red-800 mb-1.5 ml-1">{t('annual.perPaycheque')}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-red-400 font-bold">$</span>
                  <input
                    type="number"
                    min="0"
                    step="50"
                    className="w-full py-2 pl-7 pr-3 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none text-sm font-semibold"
                    value={inputs.rrspContributionPerPeriod || ''}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => setInputs({ ...inputs, rrspContributionPerPeriod: Math.max(0, parseFloat(e.target.value) || 0) })}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-red-800 mb-1.5 ml-1">{t('annual.myContribution')}</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.5"
                        className="w-full py-2 pl-3 pr-8 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none text-sm font-semibold"
                        value={inputs.rrspPercentage || ''}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => {
                          const val = Math.max(0, parseFloat(e.target.value) || 0);
                          setInputs({
                            ...inputs,
                            rrspPercentage: val,
                            rrspEmployerMatch: ((inputs as any).rrspMatchPolicy || 'equal') === 'equal' ? val : (((inputs as any).rrspMatchPolicy === 'half') ? (val / 2) : (inputs.rrspEmployerMatch || 0))
                          });
                        }}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400 font-bold text-xs">%</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-red-800 mb-1.5 ml-1">{t('annual.employerMatch')}</label>
                    <select aria-label={t('annual.employerMatch')}
                      className="w-full py-2 pl-2 pr-7 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none text-xs sm:text-sm font-semibold truncate"
                      value={(inputs as any).rrspMatchPolicy || 'equal'}
                      onChange={(e) => {
                        const policy = e.target.value;
                        let matchVal = 0;
                        if (policy === 'equal') {
                          matchVal = inputs.rrspPercentage || 5;
                        } else if (policy === 'half') {
                          matchVal = (inputs.rrspPercentage || 5) / 2;
                        } else if (policy === 'none') {
                          matchVal = 0;
                        } else if (policy === 'custom') {
                          matchVal = inputs.rrspEmployerMatch || 0;
                        }
                        setInputs({
                          ...inputs,
                          rrspMatchPolicy: policy as any,
                          rrspEmployerMatch: matchVal
                        } as any);
                      }}
                    >
                      <option value="equal">{t('annual.match100')}</option>
                      <option value="half">{t('annual.match50')}</option>
                      <option value="none">{t('annual.matchNone')}</option>
                      <option value="custom">{t('annual.matchCustom')}</option>
                    </select>
                  </div>
                </div>

                {/* Show Custom Match Input only if 'custom' is selected */}
                {((inputs as any).rrspMatchPolicy === 'custom') && (
                  <div className="animate-fadeIn">
                    <label className="block text-xs font-bold text-red-800 mb-1.5 ml-1">{t('annual.customMatch')}</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.5"
                        className="w-full py-2 pl-3 pr-8 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none text-sm"
                        value={inputs.rrspEmployerMatch || ''}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => setInputs({ ...inputs, rrspEmployerMatch: Math.max(0, parseFloat(e.target.value) || 0) })}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400 font-bold text-xs">%</span>
                    </div>
                  </div>
                )}
              </div>
            )}
            <p className="text-[10px] text-red-700 leading-tight">
              {(inputs.rrspType === 'percent')
                ? t('annual.rrspNotePercent')
                : t('annual.rrspNoteAmount')
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnnualSalaryInput;

'use client';

import React, { useState } from 'react';
import { SalaryInputs, Province, AdditionalIncome, Deductions } from '../types';
import SpouseClaim from './SpouseClaim';
import Under18 from './Under18';
import { PROVINCIAL_DATA, DAYS_OF_WEEK } from '../constants';
import { useT } from '../lib/i18n';

interface Props {
  inputs: SalaryInputs;
  setInputs: React.Dispatch<React.SetStateAction<SalaryInputs>>;
}

const InputSection: React.FC<Props> = ({ inputs, setInputs }) => {
  const { t } = useT();
  const [showAdditional, setShowAdditional] = useState(false);
  const [showDeductions, setShowDeductions] = useState(false);

  const updateAdditional = (field: keyof AdditionalIncome, value: number) => {
    setInputs({ ...inputs, additionalIncome: { ...inputs.additionalIncome!, [field]: value } });
  };

  const updateDeductions = (field: keyof Deductions, value: number) => {
    setInputs({ ...inputs, deductions: { ...inputs.deductions!, [field]: value } });
  };

  const parseAmount = (v: string) => Math.max(0, parseFloat(v) || 0);

  const handleDayToggle = (index: number) => {
    const newDays = [...inputs.shift.daysActive];
    newDays[index] = !newDays[index];
    setInputs({ ...inputs, shift: { ...inputs.shift, daysActive: newDays } });
  };

  const updatePremium = (field: string, value: any) => {
    setInputs({ ...inputs, premium: { ...inputs.premium, [field]: value } });
  };

  // 优化数字输入：处理空值，防止“0”一直留在输入框前面
  const handleWageChange = (value: string) => {
    if (value === '') {
      // 允许临时为空，方便用户输入
      setInputs({ ...inputs, hourlyWage: '' as unknown as number });
    } else {
      const num = parseFloat(value);
      if (!isNaN(num)) {
        setInputs({ ...inputs, hourlyWage: Math.max(0, num) });
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-line p-6 space-y-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-600"></div>

      {/* Province & Wage */}
      <div className="grid grid-cols-1 gap-6">
        <div>
          <label className="block text-sm font-bold text-ink-2 mb-2">{t('hourly.provinceTerritory')}</label>
          <select aria-label={t('hourly.provinceTerritory')} 
            className="w-full p-3 bg-white text-ink border border-ink-5 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none transition-all cursor-pointer hover:border-red-300 shadow-sm"
            value={inputs.province}
            onChange={(e) => setInputs({...inputs, province: e.target.value})}
          >
            {Object.entries(PROVINCIAL_DATA).map(([key, data]) => (
              <option key={key} value={key} className="text-ink">{data.name}</option>
            ))}
          </select>
          <SpouseClaim value={inputs.spouseNetIncome} onChange={(v) => setInputs({ ...inputs, spouseNetIncome: v })} />
          <Under18 value={inputs.under18} onChange={(v) => setInputs({ ...inputs, under18: v })} />
        </div>
        <div>
          <label className="block text-sm font-bold text-ink-2 mb-2">{t('hourly.wage')}</label>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-mute font-bold">$</span>
            <input 
              type="number" 
              inputMode="decimal"
              step="0.01"
              min="0"
              className="w-full p-3.5 pl-10 bg-white text-ink border border-ink-5 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none font-bold text-lg shadow-sm"
              value={inputs.hourlyWage || ''}
              onFocus={(e) => e.target.select()} // 点击自动全选，方便覆盖
              onChange={(e) => handleWageChange(e.target.value)}
              placeholder="0.00"
            />
          </div>
        </div>
      </div>

      <hr className="border-line" />

      {/* Schedule */}
      <div>
        <h3 className="text-lg font-bold text-ink mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          {t('hourly.schedule')}
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {DAYS_OF_WEEK.map((day, idx) => (
            <button
              key={day}
              onClick={() => handleDayToggle(idx)}
              className={`flex-1 min-w-[55px] py-2.5 rounded-lg text-xs font-bold transition-all transform active:scale-95 border ${
                inputs.shift.daysActive[idx] 
                ? 'btn-brand-3d text-white border-red-700' 
                : 'bg-white text-mute border-line hover:bg-pearl-soft'
              }`}
            >
              {t(`day.${idx}`)}
            </button>
          ))}
        </div>

        {/* 改进的时间输入布局：增加间距和宽度 */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="min-w-0">
              <label className="block text-xs font-bold text-mute uppercase mb-1.5 ml-1">{t('hourly.startTime')}</label>
              <input 
                type="time" 
                className="w-full p-3 bg-white text-ink border border-ink-5 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none shadow-sm min-h-[48px]"
                value={inputs.shift.startTime}
                onChange={(e) => setInputs({...inputs, shift: { ...inputs.shift, startTime: e.target.value }})}
              />
            </div>
            <div className="min-w-0">
              <label className="block text-xs font-bold text-mute uppercase mb-1.5 ml-1">{t('hourly.endTime')}</label>
              <input 
                type="time" 
                className="w-full p-3 bg-white text-ink border border-ink-5 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none shadow-sm min-h-[48px]"
                value={inputs.shift.endTime}
                onChange={(e) => setInputs({...inputs, shift: { ...inputs.shift, endTime: e.target.value }})}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-mute uppercase mb-1.5 ml-1">{t('hourly.unpaidBreak')}</label>
            <div className="relative">
              <input 
                type="number" 
                className="w-full p-3 bg-white text-ink border border-ink-5 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none shadow-sm"
                value={inputs.shift.unpaidBreakMinutes}
                onFocus={(e) => e.target.select()}
                onChange={(e) => setInputs({...inputs, shift: { ...inputs.shift, unpaidBreakMinutes: Math.max(0, parseInt(e.target.value) || 0) }})}
              />
              <span className="absolute right-4 top-3 text-mute text-sm">min</span>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-line" />

      {/* Shift Premium */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-ink flex items-center">
            <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            {t('hourly.shiftPremium')}
          </h3>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer"
              aria-label={t('hourly.shiftPremium')}
              checked={inputs.premium.enabled}
              onChange={(e) => updatePremium('enabled', e.target.checked)}
            />
            <div className="w-11 h-6 bg-pearl-shade peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-ink-5 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
          </label>
        </div>

        {inputs.premium.enabled && (
          <div className="bg-red-50 p-4 rounded-xl border border-red-100 space-y-4 animate-fadeIn">
             <div>
                <label className="block text-xs font-bold text-red-800 mb-1.5 ml-1">{t('hourly.premiumRate')}</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-red-400">$</span>
                  <input 
                    type="number" 
                    className="w-full p-2 pl-7 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={inputs.premium.ratePerHour}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => updatePremium('ratePerHour', Math.max(0, parseFloat(e.target.value) || 0))}
                  />
                </div>
             </div>
             <div className="grid grid-cols-2 gap-3">
               <div>
                  <label className="block text-xs font-bold text-red-800 mb-1.5 ml-1">{t('hourly.from')}</label>
                  <input 
                    type="time" 
                    className="w-full p-2.5 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={inputs.premium.startTime}
                    onChange={(e) => updatePremium('startTime', e.target.value)}
                  />
               </div>
               <div>
                  <label className="block text-xs font-bold text-red-800 mb-1.5 ml-1">{t('hourly.to')}</label>
                  <input 
                    type="time" 
                    className="w-full p-2.5 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={inputs.premium.endTime}
                    onChange={(e) => updatePremium('endTime', e.target.value)}
                  />
               </div>
             </div>
             <label className="flex items-start gap-2.5 cursor-pointer">
               <input
                 type="checkbox"
                 className="mt-0.5 h-4 w-4 accent-red-600"
                 checked={!!inputs.premium.overtimeAt15}
                 onChange={(e) => updatePremium('overtimeAt15', e.target.checked)}
               />
               <span className="text-sm text-ink">
                 {t('hourly.premiumOt')}
                 <span className="block text-xs text-ink-3">{t('hourly.premiumOtHint')}</span>
               </span>
             </label>
          </div>
        )}
      </div>

      <hr className="border-line" />

      {/* Additional Income */}
      <div>
        <button
          type="button"
          onClick={() => setShowAdditional(v => !v)}
          className="w-full flex items-center justify-between text-left"
        >
          <h3 className="text-lg font-bold text-ink flex items-center">
            <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
            {t('annual.addIncome')}
          </h3>
          <div className="flex items-center gap-2">
            {(inputs.additionalIncome && Object.values(inputs.additionalIncome).some(v => v > 0)) && (
              <span className="text-xs bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded-full">{t('common.active')}</span>
            )}
            <svg className={`w-5 h-5 text-mute transition-transform ${showAdditional ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </button>
        <p className="text-xs text-mute mt-1 mb-3">{t('hourly.addIncomeHint')}</p>

        {showAdditional && (
          <div className="bg-red-50 p-4 rounded-xl border border-red-100 space-y-3 animate-fadeIn">
            {([
              { key: 'statHolidayPay', label: t('annual.statHoliday'), hint: t('hourly.statHolidayHint') },
              { key: 'sickPay',        label: t('annual.sickPay'),  hint: t('hourly.sickPayHint') },
              { key: 'bonus',          label: t('annual.bonus'), hint: t('hourly.bonusHint') },
              { key: 'otherIncome',   label: t('annual.otherIncome'),            hint: t('hourly.otherIncomeHint') },
              { key: 'taxableBenefits', label: t('annual.taxBenefits'), hint: t('hourly.taxBenefitsHint') },
            ] as { key: keyof AdditionalIncome; label: string; hint: string }[]).map(({ key, label, hint }) => (
              <div key={key}>
                <label htmlFor={`hourly-add-${key}`} className="block text-xs font-bold text-red-800 mb-1">{label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-red-400 text-sm">$</span>
                  <input id={`hourly-add-${key}`}
                    type="number"
                    min="0"
                    step="1"
                    className="w-full p-2.5 pl-7 bg-white text-ink border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={inputs.additionalIncome?.[key] || ''}
                    placeholder="0"
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => updateAdditional(key, parseAmount(e.target.value))}
                  />
                </div>
                <p className="text-xs text-red-600 mt-0.5 ml-1">{hint}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <hr className="border-line" />

      {/* Deductions */}
      <div>
        <button
          type="button"
          onClick={() => setShowDeductions(v => !v)}
          className="w-full flex items-center justify-between text-left"
        >
          <h3 className="text-lg font-bold text-ink flex items-center">
            <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
            {t('annual.otherDed')}
          </h3>
          <div className="flex items-center gap-2">
            {(inputs.deductions && Object.values(inputs.deductions).some(v => v > 0)) && (
              <span className="text-xs bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded-full">{t('common.active')}</span>
            )}
            <svg className={`w-5 h-5 text-mute transition-transform ${showDeductions ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </button>
        <p className="text-xs text-mute mt-1 mb-3">{t('hourly.dedHint')}</p>

        {showDeductions && (
          <div className="bg-pearl p-4 rounded-xl border border-line space-y-3 animate-fadeIn">
            {([
              { key: 'pension',          label: t('ded.pension'),                       hint: t('ded.pensionHint') },
              { key: 'ltdPremium',       label: t('annual.ltd'), hint: t('hourly.ltdHint') },
              { key: 'unionDues',        label: t('annual.unionDues'),                  hint: t('hourly.unionDuesHint') },
              { key: 'otherDeductions',  label: t('annual.otherDed'),            hint: t('hourly.otherDedHint') },
            ] as { key: keyof Deductions; label: string; hint: string }[]).map(({ key, label, hint }) => (
              <div key={key}>
                <label htmlFor={`hourly-ded-${key}`} className="block text-xs font-bold text-ink-2 mb-1">{label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-mute text-sm">$</span>
                  <input id={`hourly-ded-${key}`}
                    type="number"
                    min="0"
                    step="1"
                    className="w-full p-2.5 pl-7 bg-white text-ink border border-ink-5 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={inputs.deductions?.[key] || ''}
                    placeholder="0"
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => updateDeductions(key, parseAmount(e.target.value))}
                  />
                </div>
                <p className="text-xs text-mute mt-0.5 ml-1">{hint}</p>
              </div>
            ))}
            <p className="text-xs text-mute bg-white border border-line rounded-md px-3 py-2">
              {t('hourly.dedNote')}
            </p>
          </div>
        )}
      </div>

      <hr className="border-line" />

      {/* RRSP Contribution */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-ink flex items-center">
            <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            {t('annual.rrsp')}
          </h3>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              aria-label={t('annual.rrsp')}
              checked={!!(inputs.rrspType === 'percent' ? (inputs.rrspPercentage && inputs.rrspPercentage > 0) : (inputs.rrspContributionPerPeriod && inputs.rrspContributionPerPeriod > 0))}
              onChange={(e) => setInputs({
                ...inputs,
                rrspType: e.target.checked ? (inputs.rrspType || 'amount') : undefined,
                rrspContributionPerPeriod: e.target.checked ? (inputs.rrspContributionPerPeriod || 100) : 0,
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
                    step="25"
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

export default InputSection;

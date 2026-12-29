import Icon from './Icon';

/**
 * Topics, two figure tables and the FAQ, moved off the home page onto /about (Travis, 2026-11-24: the home page
 * keeps only the title and the three choices). Text unchanged; the FAQ JSON-LD moved with the FAQ it describes.
 * Figures here are checked by audit:numbers (SURFACE_SOURCES).
 */
export const homeFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much tax do I pay in Canada?',
      acceptedAnswer: { '@type': 'Answer', text: 'In Canada, income tax is calculated at both federal and provincial levels. On a $65,000 salary in Ontario in 2027, you keep about $50,874 in take-home pay (roughly $4,240 a month) after federal tax, provincial tax, CPP, and EI. Use our free calculator to get exact numbers for your province and income.' },
    },
    {
      '@type': 'Question',
      name: 'How is CPP calculated in 2027?',
      acceptedAnswer: { '@type': 'Answer', text: 'CPP is 5.75% of your earnings between $3,500 and the first ceiling (YMPE, about $76,700 in 2027). Higher earners also pay CPP2 — an extra 4% between the first ceiling and a second ceiling (YAMPE, about $87,400). You and your employer contribute equally.' },
    },
    {
      '@type': 'Question',
      name: 'What is the EI deduction in Canada?',
      acceptedAnswer: { '@type': 'Answer', text: 'Employment Insurance (EI) is deducted at 1.64% of insurable earnings in 2027, up to a yearly maximum of about $1,161. Quebec workers pay a lower EI rate because the province runs its own parental insurance plan (QPIP).' },
    },
    {
      '@type': 'Question',
      name: 'Which Canadian province has the lowest income tax?',
      acceptedAnswer: { '@type': 'Answer', text: 'Alberta has the highest basic personal amount and no provincial sales tax, making it very tax-friendly for higher earners. Quebec has the highest provincial income tax rates but offers more public services. Use the calculator to compare your take-home pay by province.' },
    },
    {
      '@type': 'Question',
      name: 'How do I calculate my take-home pay in Canada?',
      acceptedAnswer: { '@type': 'Answer', text: 'Start with gross income, then subtract federal tax (14% on the first bracket in 2027, up to 33%), provincial tax, CPP/CPP2 contributions, and EI premiums. CanPay Insights gives an instant, accurate result for your province and pay frequency.' },
    },
    {
      '@type': 'Question',
      name: 'What is the RRSP contribution limit for 2027?',
      acceptedAnswer: { '@type': 'Answer', text: 'The RRSP contribution limit for 2027 is 18% of your earned income, up to a maximum of $35,390. Unused room carries forward. RRSP contributions reduce your taxable income dollar-for-dollar, lowering your federal and provincial tax.' },
    },
  ],
};

export default function AboutTopics() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }} />
      <div className="mt-6 rounded-2xl border border-line bg-white px-5 md:px-8">
          {/* The answer to "what is this" stays in the HTML for search and AI
              engines, collapsed like the topics below: on a phone it was a
              13-line wall of text (Travis, 2026-11-03). */}
          <details className="group border-t border-line">
            <summary className="cursor-pointer list-none py-4 marker:content-none [&::-webkit-details-marker]:hidden flex items-center gap-3">
              <img src="/logo.png" alt="" aria-hidden="true" className="h-[22px] w-[22px] rounded-md" />
              <h2 className="m-0 text-[15px] font-semibold text-ink">What is CanPay Insights?</h2>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pearl text-mute transition-transform group-open:rotate-90" aria-hidden="true">›</span>
            </summary>
            <p className="pb-5 leading-7 text-ink-2">
              CanPay Insights is a free take-home pay calculator for people who work in Canada. Enter
            your salary or hourly wage and your province, and it shows exactly how much you keep after
            federal and provincial income tax, CPP/CPP2, and EI for the 2027 tax year. It is a
            paycheck calculator for employees and hourly workers — not a payroll service, a payment
            processor, or a merchant-services provider. No signup and no spreadsheet, in ten
            languages: English, French, Chinese, Punjabi, Hindi, Tagalog, Spanish, Ukrainian,
            Korean, and Vietnamese.
            </p>
          </details>

          {/* Collapsed on all viewports: full text stays in the HTML for
              crawlers/AI engines (details content is fully indexed), while
              mobile users see one tappable line per topic instead of screens
              of text. */}
          <details className="group border-t border-line">
            <summary className="cursor-pointer list-none py-4 text-[15px] font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden flex items-center gap-3">
              <Icon name="bank" size={22} />
              <span>How CPP deductions work in 2027</span>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pearl text-mute transition-transform group-open:rotate-90" aria-hidden="true">›</span>
            </summary>
            <p className="pb-5 leading-7 text-ink-2">
              The Canada Pension Plan (CPP) takes 5.75% of your earnings between the $3,500 basic
              exemption and the yearly maximum ($76,700 in 2027), for a maximum employee contribution
              of about $4,209. Higher earners also pay CPP2 — an extra 4% on income between $76,700 and
              $87,400. You and your employer contribute the same amount. Our calculator applies
              these brackets automatically for every province and territory.
            </p>
          </details>

          <details className="group border-t border-line">
            <summary className="cursor-pointer list-none py-4 text-[15px] font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden flex items-center gap-3">
              <Icon name="briefcase" size={22} />
              <span>EI premiums and rates across Canada</span>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pearl text-mute transition-transform group-open:rotate-90" aria-hidden="true">›</span>
            </summary>
            <p className="pb-5 leading-7 text-ink-2">
              Employment Insurance (EI) is deducted at 1.64% of insurable earnings in 2027, up to a
              maximum of about $1,161 per year. Quebec uses a lower EI rate because it runs its own
              parental insurance plan (QPIP) separately. CanPay Insights applies the correct EI and
              QPIP rates based on the province you select.
            </p>
          </details>

          <details className="group border-t border-b border-line">
            <summary className="cursor-pointer list-none py-4 text-[15px] font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden flex items-center gap-3">
              <Icon name="map" size={22} />
              <span>How provincial tax changes your take-home pay</span>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pearl text-mute transition-transform group-open:rotate-90" aria-hidden="true">›</span>
            </summary>
            <p className="pb-5 leading-7 text-ink-2">
              Your net pay depends heavily on where you live. The same $65,000 salary keeps a different
              amount in Alberta, Ontario, BC, or Quebec, because each province sets its own tax
              brackets and basic personal amount. Alberta has the highest basic personal amount and no
              provincial sales tax, while Quebec runs its own system with QPP and QPIP. Use the
              calculator above to compare your real take-home pay by province in 2027.
            </p>
          </details>
        </div>

      <div className="mt-6 rounded-2xl border border-line bg-white px-5 md:px-8">
          <details className="group border-t border-line">
            <summary className="cursor-pointer list-none py-4 text-[15px] font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden flex items-center gap-3">
              <Icon name="chart" size={22} />
              <span>2027 take-home pay by province: an $80,000 salary compared</span>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pearl text-mute transition-transform group-open:rotate-90" aria-hidden="true">›</span>
            </summary>
            <div className="pb-5">
          <p className="mb-6 leading-7 text-ink-2">
            On an $80,000 salary in 2027, your take-home pay ranges from about $56,787 in Nova
            Scotia to about $61,370 in British Columbia — a gap of nearly $4,600 a year on the exact
            same gross salary, simply because of where you live. The table below shows the annual take-home,
            monthly pay, and total deductions (federal tax, provincial tax, CPP/CPP2, and EI) for a
            single employee in six provinces.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink-5 text-ink">
                  <th scope="col" className="py-2 pr-4 font-bold">Province</th>
                  <th scope="col" className="py-2 pr-4 font-bold">Take-home (year)</th>
                  <th scope="col" className="py-2 pr-4 font-bold">Per month</th>
                  <th scope="col" className="py-2 font-bold">Total deductions</th>
                </tr>
              </thead>
              <tbody className="text-ink-2">
                <tr className="border-b border-line"><td className="py-2 pr-4 font-medium text-ink">British Columbia</td><td className="py-2 pr-4">$61,370</td><td className="py-2 pr-4">$5,114</td><td className="py-2">$18,630</td></tr>
                <tr className="border-b border-line"><td className="py-2 pr-4 font-medium text-ink">Alberta</td><td className="py-2 pr-4">$60,970</td><td className="py-2 pr-4">$5,081</td><td className="py-2">$19,030</td></tr>
                <tr className="border-b border-line"><td className="py-2 pr-4 font-medium text-ink">Ontario</td><td className="py-2 pr-4">$60,575</td><td className="py-2 pr-4">$5,048</td><td className="py-2">$19,425</td></tr>
                <tr className="border-b border-line"><td className="py-2 pr-4 font-medium text-ink">Manitoba</td><td className="py-2 pr-4">$58,438</td><td className="py-2 pr-4">$4,870</td><td className="py-2">$21,562</td></tr>
                <tr className="border-b border-line"><td className="py-2 pr-4 font-medium text-ink">Quebec</td><td className="py-2 pr-4">$57,253</td><td className="py-2 pr-4">$4,771</td><td className="py-2">$22,747</td></tr>
                <tr><td className="py-2 pr-4 font-medium text-ink">Nova Scotia</td><td className="py-2 pr-4">$56,787</td><td className="py-2 pr-4">$4,732</td><td className="py-2">$23,213</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-mute">
            2027 estimates for employment income, single with no additional credits, from the CanPay
            Insights rules engine using CRA and provincial rates. Your own result will vary with RRSP
            contributions, dependants, and other credits.
          </p>
            </div>
          </details>

          <details className="group border-t border-line">
            <summary className="cursor-pointer list-none py-4 text-[15px] font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden flex items-center gap-3">
              <Icon name="raise" size={22} />
              <span>How take-home pay changes as your salary rises</span>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pearl text-mute transition-transform group-open:rotate-90" aria-hidden="true">›</span>
            </summary>
            <div className="pb-5">
          <p className="mb-6 leading-7 text-ink-2">
            Canada uses progressive tax brackets, so each extra dollar is taxed at a higher rate and a
            larger salary keeps a smaller share. Here is the 2027 annual take-home pay at three income
            levels in the four largest provinces.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink-5 text-ink">
                  <th scope="col" className="py-2 pr-4 font-bold">Gross salary</th>
                  <th scope="col" className="py-2 pr-4 font-bold">BC</th>
                  <th scope="col" className="py-2 pr-4 font-bold">Ontario</th>
                  <th scope="col" className="py-2 pr-4 font-bold">Alberta</th>
                  <th scope="col" className="py-2 font-bold">Quebec</th>
                </tr>
              </thead>
              <tbody className="text-ink-2">
                <tr className="border-b border-line"><td className="py-2 pr-4 font-medium text-ink">$50,000</td><td className="py-2 pr-4">$40,710</td><td className="py-2 pr-4">$40,295</td><td className="py-2 pr-4">$40,712</td><td className="py-2">$38,973</td></tr>
                <tr className="border-b border-line"><td className="py-2 pr-4 font-medium text-ink">$75,000</td><td className="py-2 pr-4">$57,952</td><td className="py-2 pr-4">$57,227</td><td className="py-2 pr-4">$57,661</td><td className="py-2">$54,253</td></tr>
                <tr><td className="py-2 pr-4 font-medium text-ink">$100,000</td><td className="py-2 pr-4">$75,517</td><td className="py-2 pr-4">$74,437</td><td className="py-2 pr-4">$74,664</td><td className="py-2">$69,765</td></tr>
              </tbody>
            </table>
          </div>
            </div>
          </details>

          <h2 className="mb-2 mt-10 font-display text-2xl font-semibold text-ink">
            Frequently asked questions
          </h2>
          <div>
            {homeFaqJsonLd.mainEntity.map((item, i) => (
              <details key={item.name} className={`group border-t border-line ${i === homeFaqJsonLd.mainEntity.length - 1 ? 'border-b' : ''}`}>
                <summary className="cursor-pointer list-none py-4 text-[15px] font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden flex items-center gap-3">
                  {item.name}
                  <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pearl text-mute transition-transform group-open:rotate-90" aria-hidden="true">›</span>
                </summary>
                <p className="pb-5 leading-7 text-ink-2">{item.acceptedAnswer.text}</p>
              </details>
            ))}
          </div>
        </div>
    </>
  );
}

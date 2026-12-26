/** The invitation under the picture card: this year's boards are closed, a calculation made now counts for next year's. */
const TEXT = {
  en: { title: 'The 2026 rankings are closed', body: 'Work out your pay now and it counts, anonymously, toward the 2027 rankings.', cta: 'Calculate my pay' },
  zh: { title: '2026 榜已截止', body: '现在算一次你的工资，就会匿名计入 2027 榜。', cta: '算我的工资' },
} as const;

export default function NextYear({ lang, href }: { lang: 'en' | 'zh'; href: string }) {
  const t = TEXT[lang];
  return (
    <section
      aria-labelledby="next-year-title"
      className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:px-8 md:py-6"
    >
      <div>
        <h2 id="next-year-title" className="font-display text-xl font-semibold text-ink md:text-2xl">{t.title}</h2>
        <p className="mt-1 text-[15px] leading-6 text-ink-2">{t.body}</p>
      </div>
      <a href={href} className="btn-brand-3d inline-flex shrink-0 items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-white no-underline">{t.cta}</a>
    </section>
  );
}

import type { Metadata } from 'next';
import NextYear from '../../../../components/ranking/NextYear';
import ZhPayCalendar from '../../../../components/ranking/ZhPayCalendar';
import SiteHeader from '../../../../components/site/SiteHeader';
import SiteFooter from '../../../../components/site/SiteFooter';
import { nationalIncome } from '../../../../lib/nationalIncome';
import { takeHomeTables } from '../../../../lib/takeHomeRanking';
import { DEFAULT_BRACKET, formatMoney } from '../../../../lib/usageRanking';
import { formatDay, payDays, provinceLabelFor } from '../../../../lib/payCalendar';

export const dynamic = 'force-static';

const PAGE_URL = 'https://canpayinsights.ca/zh/rankings/canada-2026';
const IMAGE = 'https://canpayinsights.ca/og-image.png';
const title = '你的收入在加拿大排第几？全国排名和 2026 工资日历';
const description = '填年薪和邮编前三位，看你的收入在全国和本区报税人里排前百分之几。再把一年的所得税、CPP 和 EI 摊到 365 天，看看你的省从哪天起才开始给自己挣钱。13 个省和地区都有，可以存成图片，也可以两地对比。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { title, description, url: PAGE_URL, type: 'article', locale: 'zh_CN', images: [{ url: IMAGE, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title, description, images: [IMAGE] },
};

export default function ZhPayCalendarPage() {
  const takeHome = takeHomeTables();
  const national = nationalIncome();
  const table = takeHome[DEFAULT_BRACKET];
  const salary = formatMoney(table.salary);

  return (
    <div lang="zh-CN" className="min-h-screen bg-pearl">
      <SiteHeader lang="zh" current="rankings" />
      <main className="mx-auto max-w-5xl px-4 pb-16" role="main">
        <h1 className="pb-5 pt-6 font-display text-[1.9rem] font-semibold leading-[1.2] text-ink [text-wrap:balance] md:pb-8 md:pt-12 md:text-[3rem]">你的收入在全国排第几？</h1>
        <ZhPayCalendar takeHome={takeHome} national={national} />
        <NextYear lang="zh" href="/?lang=zh" />

        <section aria-labelledby="table-title" className="mx-auto mt-12 max-w-3xl md:mt-16">
          <h2 id="table-title" className="font-display text-2xl font-semibold text-ink">年薪 {salary}，各省是哪一天</h2>
          <table className="mt-4 w-full border-y border-line text-left text-[15px]">
            <thead>
              <tr className="border-b border-line text-sm text-mute">
                <th scope="col" className="py-2.5 pr-3 font-semibold">省和地区</th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">给自己挣钱</th>
                <th scope="col" className="py-2.5 text-right font-semibold">一年到手</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {table.rows.map((r) => (
                <tr key={r.code}>
                  <th scope="row" className="py-2.5 pr-3 font-semibold text-ink">{provinceLabelFor(r.code, 'zh')}</th>
                  <td className="whitespace-nowrap py-2.5 pr-3 tabular-nums text-ink-2">{formatDay(payDays(table, r.code), 'zh')}起</td>
                  <td className="py-2.5 text-right font-semibold tabular-nums text-ink">{formatMoney(r.net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm leading-7 text-mute">
            按 2026 年税率计算：单身、每两周发一次工资、没有其他抵扣。扣款包括联邦和省所得税、CPP 和 EI，魁北克是 QPP、EI 和 QPIP。日期按全年 365 天平摊，不是工作日。
          </p>
          <p className="mt-3 text-sm leading-7 text-mute">
            全国排名用的是加拿大税务局 {national.year} 税务年度的报税数据，共 {national.n.toLocaleString('en-CA')} 份，按总收入算，包括兼职和退休的人。这几年工资涨了，你今天的排名大概比这里低。
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href="/zh" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">算你自己的税后工资</a>
            <a href="/rankings/canada-2026" hrefLang="en" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">更多 2026 排行榜（英文）</a>
          </p>
        </section>
      </main>
      <SiteFooter lang="zh" />
    </div>
  );
}
